#!/usr/bin/env python3
"""Gera os clipes das explicações de questão escritas uma a uma
(dist/data/lousa-questoes.json): título com analogia, dúvida do Caio,
exemplo da vida real e segredo da banca. Um clipe por questão com 3
segmentos (parte 1, 2 e 3 da lousa), voz Meta AI Warm em 1.25x.

Saída: dist/audio/lousa-q3/<questionId>.mp3 (32 kbps mono) e o manifesto
dist/data/lousa-q3-audio.json com {src, dur, seg:[r1, r2]}.

Uso: python3 scripts/generate-question-audio-v3.py (retomável)
"""
import asyncio
import json
import os
import re
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BANKS = [
    os.path.join(ROOT, "content", "gcm-parnaiba-2026", "questions.json"),
    os.path.join(ROOT, "content", "carreiras-bancarias-2026", "questions.json"),
    os.path.join(ROOT, "content", "prf-agente-administrativo-2026", "questions.json"),
    os.path.join(ROOT, "content", "piracuruca-agente-transito-2027", "questions.json"),
    os.path.join(ROOT, "content", "bnb-analista-bancario-2027", "questions.json"),
]
EXPL = os.path.join(ROOT, "dist", "data", "lousa-questoes-alt.json")
MANIFEST = os.path.join(ROOT, "dist", "data", "lousa-q3-alt-audio.json")
VOICE = "avocado_v2:MAI_01"
SPEED = "125"
CONCURRENCY = 12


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


def segments(q: dict, e: dict):
    right_opt = str((q.get("options") or [""])[q.get("answer", 0)] or "").strip().rstrip(".")
    seg1 = plain(f"{e['title']}. {e['speech']}")
    seg2 = plain(f"{e['analogy']} {'. '.join(e.get('bullets') or [])}")
    seg3 = plain(f"{e['trap']} Gabarito: {right_opt}.")
    return seg1, seg2, seg3


def sanitized(text: str) -> str:
    t = text.replace('"', "").replace("“", "").replace("”", "").replace("'", "")
    t = re.sub(r"\bSTF\b", "Supremo Tribunal Federal", t)
    t = re.sub(r"\bSTJ\b", "Superior Tribunal de Justiça", t)
    t = re.sub(r"\bCTB\b", "Código de Trânsito Brasileiro", t)
    t = re.sub(r"\bCF/88\b", "Constituição Federal de 1988", t)
    t = re.sub(r"\bCF\b", "Constituição Federal", t)
    t = re.sub(r"\s+", " ", t).strip()
    return t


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
        for attempt in range(4):
            use_text = text if attempt < 2 else sanitized(text)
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
                out, err = await asyncio.wait_for(proc.communicate(use_text.encode("utf-8")), timeout=240)
                if proc.returncode != 0 or not os.path.exists(raw) or os.path.getsize(raw) < 2000:
                    raise RuntimeError(f"tts falhou: {err.decode('utf-8', 'replace')[:160]} {out.decode('utf-8', 'replace')[:160]}")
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
    expl = json.load(open(EXPL, encoding="utf-8"))
    jobs = []
    seen = set()
    for bank_file in BANKS:
        data = json.load(open(bank_file, encoding="utf-8"))
        questions = data["questions"] if isinstance(data, dict) else data
        for q in questions:
            if q["id"] in seen:
                continue
            seen.add(q["id"])
            variants = expl.get(q["id"]) or []
            for idx, suffix in enumerate(("b", "c")):
                if idx >= len(variants):
                    continue
                seg1, seg2, seg3 = segments(q, variants[idx])
                full = f"{seg1} {seg2} {seg3}"
                total = max(1, len(seg1) + len(seg2) + len(seg3))
                ratios = [round(len(seg1) / total, 4), round((len(seg1) + len(seg2)) / total, 4)]
                rel = f"audio/lousa-q3/{q['id']}-{suffix}.mp3"
                jobs.append((f"{q['id']}#{suffix}", full, os.path.join(ROOT, "dist", rel), rel, ratios))
    print(f"{len(jobs)} clipes alternativos para gerar/verificar…", flush=True)
    sem = asyncio.Semaphore(CONCURRENCY)
    results = await asyncio.gather(*(synth(t, d, sem) for _, t, d, _, _ in jobs))
    manifest = {}
    failures = []
    for (qid, text, dest, rel, ratios), ok in zip(jobs, results):
        if not ok:
            failures.append(rel)
            continue
        manifest[qid] = {"src": rel, "dur": duration_of(dest, text), "seg": ratios}
    with open(MANIFEST, "w", encoding="utf-8") as fh:
        json.dump(manifest, fh, ensure_ascii=False, indent=1)
    print(f"Manifesto gravado: {MANIFEST}")
    if failures:
        print(f"FALHAS ({len(failures)}): " + ", ".join(failures[:10]))
        return 1
    total_mb = sum(os.path.getsize(d) for _, _, d, _, _ in jobs) / 1e6
    print(f"OK: {len(jobs)} clipes, {total_mb:.1f} MB no total.")
    return 0


if __name__ == "__main__":
    sys.exit(asyncio.run(main()))
