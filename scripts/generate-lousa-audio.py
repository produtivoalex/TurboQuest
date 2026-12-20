#!/usr/bin/env python3
"""Gera os áudios neurais pt-BR da Explicação na Lousa (Edge TTS gratuito).

Lê dist/data/lousa-gcm.json, sintetiza um MP3 por parte de explicação e um
por item do resumo esquematizado, e grava o manifesto dist/data/lousa-audio.json
com caminho e duração de cada clipe (usado pela sincronização lápis/voz).

Uso: python3 scripts/generate-lousa-audio.py
Requer: pip install edge-tts websockets
Clipes já existentes são reaproveitados (execução retomável).
"""
import asyncio
import datetime
import json
import os
import re
import ssl
import subprocess
import sys
import uuid

import websockets
from edge_tts.drm import DRM
from edge_tts.constants import SEC_MS_GEC_VERSION, TRUSTED_CLIENT_TOKEN

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, "dist", "data", "lousa-gcm.json")
AUDIO_DIR = os.path.join(ROOT, "dist", "audio", "lousa")
MANIFEST = os.path.join(ROOT, "dist", "data", "lousa-audio.json")
VOICE = "pt-BR-FranciscaNeural"
RATE = "-4%"
FORMAT = "audio-24khz-48kbitrate-mono-mp3"
CONCURRENCY = 4


def plain(html: str) -> str:
    text = re.sub(r"<[^>]+>", " ", html or "")
    text = text.replace("&nbsp;", " ")
    text = text.replace("→", " leva a ").replace("➔", " leva a ")
    text = text.replace("·", ",")
    text = re.sub(r"\barts\.", "artigos", text)
    text = re.sub(r"\bart\.", "artigo", text)
    text = text.replace("nº", "número").replace("Nº", "Número")
    text = re.sub(r"\s+", " ", text).strip()
    return text


def xml_escape(text: str) -> str:
    return (text.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")
            .replace('"', "&quot;").replace("'", "&apos;"))


def duration_of(path: str, fallback_text: str) -> float:
    try:
        out = subprocess.run(
            ["ffprobe", "-v", "error", "-show_entries", "format=duration",
             "-of", "default=noprint_wrappers=1:nokey=1", path],
            capture_output=True, text=True, timeout=20)
        return round(float(out.stdout.strip()), 2)
    except Exception:
        return round(max(1.2, len(fallback_text) / 14.5), 2)


async def synth(text: str, dest: str, sem: asyncio.Semaphore) -> bool:
    if os.path.exists(dest) and os.path.getsize(dest) > 2000:
        return True
    async with sem:
        for attempt in range(3):
            try:
                ca = os.environ.get("SSL_CERT_FILE")
                ctx = ssl.create_default_context(cafile=ca) if ca and os.path.exists(ca) else ssl.create_default_context()
                cid = uuid.uuid4().hex
                url = (f"wss://speech.platform.bing.com/consumer/speech/synthesize/readaloud/edge/v1"
                       f"?TrustedClientToken={TRUSTED_CLIENT_TOKEN}&ConnectionId={cid}"
                       f"&Sec-MS-GEC={DRM.generate_sec_ms_gec()}&Sec-MS-GEC-Version={SEC_MS_GEC_VERSION}")
                headers = DRM.headers_with_muid({
                    "Origin": "chrome-extension://jdiccldimpdaibmpdkjnbmckianbfold",
                    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36 Edg/143.0.0.0",
                })
                audio = bytearray()
                async with websockets.connect(url, ssl=ctx, proxy=os.environ.get("https_proxy"),
                                              additional_headers=headers, max_size=None) as ws:
                    ts = datetime.datetime.now(datetime.timezone.utc).strftime(
                        "%a %b %d %Y %H:%M:%S GMT+0000 (Coordinated Universal Time)")
                    await ws.send(
                        f"X-Timestamp:{ts}\r\nContent-Type:application/json; charset=utf-8\r\nPath:speech.config\r\n\r\n"
                        + json.dumps({"context": {"synthesis": {"audio": {
                            "metadataoptions": {"sentenceBoundaryEnabled": "false", "wordBoundaryEnabled": "true"},
                            "outputFormat": FORMAT}}}}))
                    ssml = (f"<speak version='1.0' xmlns='http://www.w3.org/2001/10/synthesis' xml:lang='pt-BR'>"
                            f"<voice name='{VOICE}'><prosody pitch='+0Hz' rate='{RATE}' volume='+0%'>"
                            f"{xml_escape(text)}</prosody></voice></speak>")
                    await ws.send(f"X-RequestId:{cid}\r\nContent-Type:application/ssml+xml\r\nX-Timestamp:{ts}Z\r\nPath:ssml\r\n\r\n{ssml}")
                    while True:
                        msg = await asyncio.wait_for(ws.recv(), timeout=60)
                        if isinstance(msg, bytes):
                            hlen = int.from_bytes(msg[:2], "big")
                            if b"Path:audio" in msg[2:2 + hlen]:
                                audio += msg[2 + hlen:]
                        elif "Path:turn.end" in msg:
                            break
                if len(audio) < 2000:
                    raise RuntimeError(f"áudio curto demais: {len(audio)} bytes")
                os.makedirs(os.path.dirname(dest), exist_ok=True)
                with open(dest, "wb") as fh:
                    fh.write(audio)
                # Compacta para 32 kbps mono (voz continua nítida, repo leve).
                tmp = dest + ".tmp.mp3"
                conv = subprocess.run(
                    ["ffmpeg", "-y", "-v", "error", "-i", dest, "-codec:a", "libmp3lame",
                     "-b:a", "32k", "-ac", "1", "-ar", "22050", tmp],
                    capture_output=True, timeout=60)
                if conv.returncode == 0 and os.path.exists(tmp) and os.path.getsize(tmp) > 2000:
                    os.replace(tmp, dest)
                elif os.path.exists(tmp):
                    os.remove(tmp)
                return True
            except Exception as err:  # noqa: BLE001
                print(f"  tentativa {attempt + 1} falhou ({os.path.basename(dest)}): {err}", flush=True)
                await asyncio.sleep(2 * (attempt + 1))
        return False


async def main() -> int:
    packs = json.load(open(DATA, encoding="utf-8"))
    jobs = []  # (pack_id, kind, key, text, dest, rel)
    for pack in packs:
        pid = pack["id"]
        for i, expl in enumerate(pack["explanations"]):
            for j, part in enumerate(expl["parts"]):
                text = plain(" ".join([
                    (expl["title"] + ". ") if j == 0 else "",
                    part.get("speech", ""), part.get("text", ""),
                    ". ".join(part.get("bullets") or []), part.get("calloutText", ""),
                ]))
                rel = f"audio/lousa/{pid}/e{i}-p{j}.mp3"
                jobs.append((pid, "parts", f"{i}-{j}", text, os.path.join(ROOT, "dist", rel), rel))
        for k, item in enumerate(pack["schema"]["items"]):
            text = plain(" ".join([
                (pack["schema"]["title"] + ". ") if k == 0 else "",
                item.get("head", ""), ". ", item.get("body", ""),
            ]))
            rel = f"audio/lousa/{pid}/s{k}.mp3"
            jobs.append((pid, "schema", k, text, os.path.join(ROOT, "dist", rel), rel))

    print(f"{len(jobs)} clipes para gerar/verificar…", flush=True)
    sem = asyncio.Semaphore(CONCURRENCY)
    results = await asyncio.gather(*(synth(t, d, sem) for _, _, _, t, d, _ in jobs))

    manifest: dict = {}
    failures = []
    for (pid, kind, key, text, dest, rel), ok in zip(jobs, results):
        if not ok:
            failures.append(rel)
            continue
        entry = manifest.setdefault(pid, {"parts": {}, "schema": []})
        info = {"src": rel, "dur": duration_of(dest, text)}
        if kind == "parts":
            entry["parts"][key] = info
        else:
            while len(entry["schema"]) <= key:
                entry["schema"].append(None)
            entry["schema"][key] = info

    with open(MANIFEST, "w", encoding="utf-8") as fh:
        json.dump(manifest, fh, ensure_ascii=False, indent=1)
    print(f"Manifesto gravado: {MANIFEST}")
    if failures:
        print(f"FALHAS ({len(failures)}): " + ", ".join(failures))
        return 1
    total_mb = sum(os.path.getsize(d) for _, _, _, _, d, _ in jobs) / 1e6
    print(f"OK: {len(jobs)} clipes, {total_mb:.1f} MB no total.")
    return 0


if __name__ == "__main__":
    sys.exit(asyncio.run(main()))
