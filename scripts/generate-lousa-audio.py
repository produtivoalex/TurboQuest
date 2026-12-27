#!/usr/bin/env python3
"""Gera os áudios pt-BR da Explicação na Lousa com a voz escolhida pelo Alex.

Voz: avocado_v2:MAI_01 (Meta AI Warm — a mesma dos briefings de notícias),
via /opt/hatch/bin/tts, velocidade 125 (1.25x). Lê dist/data/lousa-gcm.json,
sintetiza um MP3 por parte de explicação e um por item do resumo
esquematizado, e grava o manifesto dist/data/lousa-audio.json com caminho
e duração de cada clipe (usado pela sincronização lápis/voz).

Uso: python3 scripts/generate-lousa-audio.py
Clipes já existentes são reaproveitados (execução retomável).
"""
import asyncio
import json
import os
import re
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA_FILES = [os.path.join(ROOT, "dist", "data", f) for f in ("lousa-gcm.json", "lousa-bancarias.json", "lousa-prf.json", "lousa-piracuruca.json", "lousa-bnb.json")]
AUDIO_DIR = os.path.join(ROOT, "dist", "audio", "lousa")
MANIFEST = os.path.join(ROOT, "dist", "data", "lousa-audio.json")
VOICE = "avocado_v2:MAI_01"
SPEED = "125"  # 1.25x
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
                os.makedirs(os.path.dirname(dest), exist_ok=True)
                raw = dest + ".raw.mp3"
                proc = await asyncio.create_subprocess_exec(
                    "/opt/hatch/bin/tts", "speak",
                    "--voice", VOICE, "--language", "pt_BR", "--speed", SPEED,
                    "--output", raw, "--text-stdin",
                    stdin=asyncio.subprocess.PIPE,
                    stdout=asyncio.subprocess.PIPE,
                    stderr=asyncio.subprocess.PIPE)
                out, err = await asyncio.wait_for(proc.communicate(text.encode("utf-8")), timeout=180)
                if proc.returncode != 0 or not os.path.exists(raw) or os.path.getsize(raw) < 2000:
                    raise RuntimeError(f"tts falhou: {err.decode('utf-8', 'replace')[:160]} {out.decode('utf-8', 'replace')[:160]}")
                # Compacta para 32 kbps mono (voz continua nítida, repo leve).
                conv = subprocess.run(
                    ["ffmpeg", "-y", "-v", "error", "-i", raw, "-codec:a", "libmp3lame",
                     "-b:a", "32k", "-ac", "1", "-ar", "22050", dest],
                    capture_output=True, timeout=60)
                os.remove(raw)
                if conv.returncode != 0 or not os.path.exists(dest) or os.path.getsize(dest) < 2000:
                    raise RuntimeError("ffmpeg falhou na compactação")
                return True
            except Exception as err:  # noqa: BLE001
                print(f"  tentativa {attempt + 1} falhou ({os.path.basename(dest)}): {err}", flush=True)
                await asyncio.sleep(3 * (attempt + 1))
        return False


async def main() -> int:
    packs = []
    for data_file in DATA_FILES:
        if os.path.exists(data_file):
            packs.extend(json.load(open(data_file, encoding="utf-8")))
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
