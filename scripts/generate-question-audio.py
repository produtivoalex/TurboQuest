#!/usr/bin/env python3
"""Gera os clipes da explicação de cada questão (voz Meta AI Warm, 1.25x).

Um clipe por questão, com o mesmo texto que o app monta em
questionLousaExplanation (app.js): título falado, dúvida curta, ponto da
cena, fluxo do atalho, segredo da questão e gabarito (sem a letra, porque
a ordem das alternativas muda na sessão). Saída:
dist/audio/lousa-q/<questionId>.mp3 (32 kbps mono) e o manifesto
dist/data/lousa-q-audio.json.

Uso: python3 scripts/generate-question-audio.py (retomável)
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
]
MANIFEST = os.path.join(ROOT, "dist", "data", "lousa-q-audio.json")
VOICE = "avocado_v2:MAI_01"
SPEED = "125"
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


def audio_text(q: dict) -> str:
    cs = q.get("chalkScene") or {}
    steps = cs.get("steps") or []
    right_opt = str((q.get("options") or [""])[q.get("answer", 0)] or "").strip().rstrip(".")
    step0 = (steps[0].get("text") if steps else "") or q.get("explanation") or right_opt
    step1 = (steps[1].get("text") if len(steps) > 1 else "") or q.get("trap") or (q.get("shortcut") or {}).get("why") or "Confira o ponto-chave antes de marcar."
    flow = [f for f in ((q.get("shortcut") or {}).get("flow") or []) if f]
    topic_short = (q.get("topic") or "Questão").split("(")[0].strip()
    doubt = f"{flow[0]}: qual é o ponto aqui?" if flow else f"{topic_short}: qual é o ponto aqui?"
    text = " ".join([
        "Nesta questão.", doubt, step0, ". ".join(flow), step1, f"Gabarito: {right_opt}."
    ])
    return plain(text)


def duration_of(path: str, fallback_text: str) -> float:
    try:
        out = subprocess.run(
            ["ffprobe", "-v", "error", "-show_entries", "format=duration",
             "-of", "default=noprint_wrappers=1:nokey=1", path],
            capture_output=True, text=True, timeout=20)
        return round(float(out.stdout.strip()), 2)
    except Exception:
        return round(max(1.2, len(fallback_text) / 14.5), 2)


def sanitized(text: str) -> str:
    """Variante para quando o TTS recusa o texto por detecção de idioma:
    sem aspas, siglas expandidas e frases completas."""
    t = text.replace('"', "").replace("“", "").replace("”", "").replace("'", "")
    t = re.sub(r"\bSTF\b", "Supremo Tribunal Federal", t)
    t = re.sub(r"\bSTJ\b", "Superior Tribunal de Justiça", t)
    t = re.sub(r"\bCTB\b", "Código de Trânsito Brasileiro", t)
    t = re.sub(r"\bCF/88\b", "Constituição Federal de 1988", t)
    t = re.sub(r"\bCF\b", "Constituição Federal", t)
    t = re.sub(r"\s+", " ", t).strip()
    return t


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
                out, err = await asyncio.wait_for(proc.communicate(use_text.encode("utf-8")), timeout=180)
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
    jobs = []
    for bank_file in BANKS:
        data = json.load(open(bank_file, encoding="utf-8"))
        questions = data["questions"] if isinstance(data, dict) else data
        for q in questions:
            rel = f"audio/lousa-q/{q['id']}.mp3"
            jobs.append((q["id"], audio_text(q), os.path.join(ROOT, "dist", rel), rel))
    print(f"{len(jobs)} clipes de questão para gerar/verificar…", flush=True)
    sem = asyncio.Semaphore(CONCURRENCY)
    results = await asyncio.gather(*(synth(t, d, sem) for _, t, d, _ in jobs))
    manifest = {}
    failures = []
    for (qid, text, dest, rel), ok in zip(jobs, results):
        if not ok:
            failures.append(rel)
            continue
        manifest[qid] = {"src": rel, "dur": duration_of(dest, text)}
    with open(MANIFEST, "w", encoding="utf-8") as fh:
        json.dump(manifest, fh, ensure_ascii=False, indent=1)
    print(f"Manifesto gravado: {MANIFEST}")
    if failures:
        print(f"FALHAS ({len(failures)}): " + ", ".join(failures[:10]))
        return 1
    total_mb = sum(os.path.getsize(d) for _, _, d, _ in jobs) / 1e6
    print(f"OK: {len(jobs)} clipes, {total_mb:.1f} MB no total.")
    return 0


if __name__ == "__main__":
    sys.exit(asyncio.run(main()))
