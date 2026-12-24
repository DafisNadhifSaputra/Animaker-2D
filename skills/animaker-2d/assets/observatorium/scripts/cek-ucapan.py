"""Audit teknis PCM 48 kHz, kepadatan tutur, dan sambungan rekaman."""
import argparse
import difflib
import json
import re
import wave
from collections import defaultdict
from pathlib import Path

import numpy as np


def data(path):
    return json.loads(Path(path).read_text(encoding="utf-8-sig"))


def tokens(text):
    return re.findall(r"[^\W_]+(?:-[^\W_]+)*", text.casefold())


def db(x):
    return round(20 * np.log10(max(1e-7, np.sqrt(np.mean(x * x)))), 2)


def review(script, timeline, wav, sessions=None, reference=None):
    naskah = data(script)["script"]
    markers = data(timeline)
    with wave.open(str(wav), "rb") as handle:
        if (handle.getframerate(), handle.getnchannels(), handle.getsampwidth()) != (48000, 1, 2):
            raise ValueError("Gunakan WAV narasi mono PCM 16-bit 48 kHz")
        raw = np.frombuffer(handle.readframes(handle.getnframes()), "<i2")
    x = raw.astype(np.float64) / 32768
    if not np.any(x):
        raise ValueError("Narasi hening")
    rate = 60
    per_frame = 800
    current = 0
    chapters = defaultdict(list)
    beats = []
    for phrase, marker in zip(naskah, markers, strict=True):
        n = marker["frames"]
        if marker["id"] != phrase["id"] or marker["start"] != current or n <= 0:
            raise ValueError("Naskah dan linimasa harus berurutan dan memiliki ID yang sama")
        phrase_wav = x[current * per_frame:(current + n) * per_frame]
        if len(phrase_wav) != n * per_frame:
            raise ValueError("Audio berakhir sebelum linimasa")
        count = len(tokens(phrase["spoken"]))
        seconds = n / rate
        row = dict(id=phrase["id"], awal=round(current / rate, 3),
                   durasi=round(seconds, 3), kata=count, kpm=round(count / seconds * 60),
                   rms=db(phrase_wav))
        if count >= 5:
            beats.append(row)
        chapters[phrase["id"].rsplit("-", 1)[0]].append(row)
        current += n
    if len(x) != current * per_frame:
        raise ValueError("Durasi gambar dan narasi berbeda")
    cuts = []
    for key, chapter in list(chapters.items())[1:]:
        index = round(chapter[0]["awal"] * 48000)
        radius = 9600
        cuts.append(dict(id=key, awal=chapter[0]["awal"],
                         rmsSebelum=db(x[max(0, index-radius):index]),
                         rmsSesudah=db(x[index:index+radius])))
    compare = []
    if sessions:
        expected_sessions = (
            {row["id"]: row["spoken"] for row in data(reference)["script"]} if reference else {}
        )
        transcribed = data(sessions)["lines"]
        if expected_sessions and {row["id"] for row in transcribed} != set(expected_sessions):
            raise ValueError("Hasil transkripsi belum memuat seluruh sesi")
        for item in transcribed:
            original = item.get("spoken", expected_sessions.get(item["id"]))
            if original is None:
                raise ValueError("Gunakan --reference untuk transkripsi independen")
            expected = tokens(original)
            actual = tokens(item["asr"])
            sequence = difflib.SequenceMatcher(None, expected, actual, autojunk=False)
            changes = [
                dict(source=" ".join(expected[a:b]), asr=" ".join(actual[c:d]))
                for op, a, b, c, d in sequence.get_opcodes() if op != "equal"
            ]
            compare.append(dict(id=item["id"], selisih=changes))
    return dict(
        frames=current, detik=round(current / rate, 3),
        puncakDbFS=round(float(20 * np.log10(np.max(np.abs(x)))), 2),
        sampelDekatKlip=int(np.sum(np.abs(x) >= .999)),
        frasaPadat=sorted(beats, key=lambda it: -it["kpm"])[:10],
        sambunganBab=cuts, selisihASR=compare,
        catatan="KPM mencakup jeda visual. Perbedaan ASR perlu didengar sebelum dianggap kesalahan.",
    )


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--script", default="naskah.json")
    parser.add_argument("--timeline", default="src/waktu.json")
    parser.add_argument("--wav", default="out/bersih.wav")
    parser.add_argument("--sessions", help="JSON keluaran penyelarasan yang memiliki kolom ASR")
    parser.add_argument("--reference", help="Manifest studio.json untuk transkripsi independen")
    parser.add_argument("--out", default="out/audit-ucapan.json")
    args = parser.parse_args()
    review_result = review(args.script, args.timeline, args.wav, args.sessions, args.reference)
    Path(args.out).write_text(json.dumps(review_result, ensure_ascii=False, indent=2) + "\n", encoding="utf8")
    print(f"{review_result['detik']:.3f} detik. Audit ditulis ke {args.out}.")
