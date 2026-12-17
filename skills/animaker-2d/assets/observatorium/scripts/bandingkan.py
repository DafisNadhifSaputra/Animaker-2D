"""Buat pemutar A/B luring berdasarkan ID aksi yang sama, meski waktu berbeda."""

import argparse
import json
import os
from html import escape
from pathlib import Path
from urllib.parse import quote


def baca(path):
    return json.loads(path.read_text(encoding="utf-8-sig"))


def main():
    ap = argparse.ArgumentParser(description="Bandingkan aksi yang sama di dua episode")
    ap.add_argument("lama", type=Path)
    ap.add_argument("--tujuan", type=Path, default=Path("out/bandingkan.html"))
    args = ap.parse_args()
    root = Path.cwd()
    output = args.tujuan.resolve()
    if output.suffix.lower() != ".html":
        raise ValueError("Simpan pemutar sebagai HTML")
    output.parent.mkdir(parents=True, exist_ok=True)

    def tracks(folder):
        media = folder / "out/master.mp4"
        if not media.is_file():
            raise ValueError(f"Master belum tersedia di {folder}")
        shots = baca(folder / "src/waktu.json")
        return quote(
            os.path.relpath(media.resolve(), output.parent).replace(os.sep, "/"),
            safe="/.",
        ), {r["id"]: r["start"] / 60 for r in shots}

    before, a = tracks(args.lama)
    after, b = tracks(root)
    stories = {q["bab"]: q for q in baca(root / "sutradara.json")}
    items = []
    for key in b:
        if key not in a:
            continue
        name, slot = key.rsplit("-", 1)
        source = stories[name]
        items.append(
            dict(
                id=key,
                group=name,
                subject=source["fokus"],
                action=source["aksi"][int(slot) - 1],
                old=a[key],
                now=b[key],
            )
        )
    if not items:
        raise ValueError("Tidak ada ID bersama")
    data = json.dumps(items, ensure_ascii=False).replace("<", r"\u003c")
    template = Path(__file__).with_name("pasangan.html").read_text(encoding="utf8")
    output.write_text(
        template.replace("::BEFORE::", escape(before))
        .replace("::AFTER::", escape(after))
        .replace("::SHOTS::", data),
        encoding="utf8",
    )
    print(len(items), "pasangan", output)


if __name__ == "__main__":
    main()
