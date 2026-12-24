"""Transkripsikan WAV dengan Gemini Transcribe 1 dari komputer lokal."""
import argparse
import base64
import hashlib
import json
import math
import os
from pathlib import Path
import re
import sys
from urllib.error import HTTPError, URLError
from urllib.request import Request, urlopen
import wave

MODEL = "gemini-transcribe-1"
ENDPOINT = "https://generativelanguage.googleapis.com/v1beta/interactions"
# Batas paket audio lokal agar payload base64 tetap di bawah 20 MB.
MAX_INLINE_WAV = 14_000_000


def seconds(value):
    if isinstance(value, str) and value.endswith("s"):
        value = value[:-1]
    return float(value)


def annotations(response, duration):
    if response.get("status") != "completed":
        raise ValueError("Transkripsi belum selesai")
    text_parts = []
    words = []
    for step in response.get("steps", []):
        if step.get("type") != "model_output":
            continue
        for content in step.get("content", []):
            if content.get("type") != "text":
                continue
            segment = content.get("text", "")
            text_parts.append(segment)
            encoded = segment.encode("utf8")
            for item in content.get("annotations", []):
                if item.get("type") != "word_info":
                    continue
                token = item.get("text")
                if not token:
                    token = encoded[item["start_index"]:item["end_index"]].decode("utf8")
                a, b = seconds(item["start_offset"]), seconds(item["end_offset"])
                if not (math.isfinite(a) and math.isfinite(b) and -.01 <= a <= b <= duration+.15):
                    raise ValueError("Timestamp tidak cocok dengan durasi rekaman")
                if words and a + .08 < words[-1]["start"]:
                    raise ValueError("Timestamp kata mundur")
                if token.strip():
                    words.append(dict(word=token, start=max(0, a), end=min(duration, b),
                                      language=item.get("language_code")))
    text = "\n".join(value for value in text_parts if value.strip())
    if not text or not words:
        raise ValueError("Respons teks atau timestamp kosong")
    return text, words


def transcribe(key, path, language_codes):
    if path.stat().st_size > MAX_INLINE_WAV:
        raise ValueError("WAV melebihi batas inline skrip. Bagi di jeda antarbabak.")
    with wave.open(str(path), "rb") as wav:
        duration = wav.getnframes() / wav.getframerate()
    raw = path.read_bytes()
    cfg = {"mode": {"type": "verbatim", "timestamp_granularities": ["word"]}}
    if language_codes:
        cfg["language_codes"] = language_codes
    payload = {
        "model": MODEL, "store": False,
        "input": [{"type": "audio", "mime_type": "audio/wav",
                   "data": base64.b64encode(raw).decode("ascii")}],
        "generation_config": {"transcription_config": cfg},
    }
    request = Request(ENDPOINT, method="POST", data=json.dumps(payload).encode("utf8"),
                      headers={"Content-Type": "application/json", "x-goog-api-key": key})
    try:
        with urlopen(request, timeout=95) as result:
            response = json.load(result)
    except HTTPError as exc:
        # Jangan catat respons galat lengkap yang bisa membawa informasi kredensial.
        try:
            status = json.load(exc).get("error", {}).get("status", "")
            status = status if re.fullmatch(r"[A-Z_]{1,50}", status) else ""
        except (ValueError, AttributeError):
            status = ""
        raise RuntimeError(f"Gemini API HTTP {exc.code} {status}".rstrip()) from None
    except URLError:
        raise RuntimeError("Koneksi ke Gemini API gagal") from None
    text, words = annotations(response, duration)
    return dict(id=path.stem, duration=duration, wavSha256=hashlib.sha256(raw).hexdigest(),
                asr=text, words=words)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("wavs", type=Path, nargs="+")
    parser.add_argument("--out", type=Path, required=True)
    parser.add_argument("--language", action="append", default=[], help="BCP 47 seperti id-ID. Default deteksi otomatis.")
    parser.add_argument("--key-stdin", action="store_true", help=argparse.SUPPRESS)
    args = parser.parse_args()
    key = (sys.stdin.readline() if args.key_stdin else os.environ.get("GEMINI_API_KEY", "")).strip()
    if not key:
        parser.error("Tetapkan GEMINI_API_KEY pada sesi shell")
    if args.out.exists():
        parser.error("Berkas keluaran sudah ada")
    if len({wav.stem for wav in args.wavs}) != len(args.wavs):
        parser.error("Nama dasar WAV harus unik")
    args.out.parent.mkdir(parents=True, exist_ok=True)
    rows = []
    for wav in args.wavs:
        try:
            row = transcribe(key, wav, args.language)
        except (ValueError, RuntimeError, OSError) as error:
            parser.exit(1, f"{wav.name}: {error}\n")
        rows.append(row)
        temporary = args.out.with_suffix(args.out.suffix + ".tmp")
        temporary.write_text(json.dumps({"model": MODEL, "lines": rows}, ensure_ascii=False, indent=2)+"\n",
                             encoding="utf8")
        temporary.replace(args.out)
        print(f"{row['id']}: {len(row['words'])} kata bertimestamp", flush=True)


if __name__ == "__main__":
    main()
