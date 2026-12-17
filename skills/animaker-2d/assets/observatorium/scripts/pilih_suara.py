"""Terima satu bab utuh setelah dengar ulang. Penyelarasan dan WAV bergerak bersama."""

import hashlib
import json
import re
import shutil
import sys
import wave
from pathlib import Path

from rekaman import check


def read(p):
    return json.loads(Path(p).read_text(encoding="utf8"))


def main():
    folder, *names = sys.argv[1:]
    if not names or not re.fullmatch("[a-z0-9-]+", folder):
        raise ValueError("Tentukan nama folder dan ID bab")
    root = Path("out")
    current = read(root / "ucapan.json")
    other = {r["id"]: r for r in read(root / (folder + ".json"))["lines"]}
    check(root / folder, other)
    words = {r["id"]: r["spoken"] for r in read("paragraf.json")["script"]}
    selected = set(names)
    if selected.difference(words):
        raise ValueError("Bab asing")

    def ident(base, name):
        for p in (root / base).glob("catatan-*.json"):
            m = read(p)
            if name in (r["id"] for r in m["takes"]):
                return tuple(
                    m[k]
                    for k in ["model", "revision", "referenceSha256", "guideSha256"]
                )
        raise ValueError("Identitas pengisi suara tidak tersedia " + name)

    for name in selected:
        if ident(folder, name) != ident("babak", name):
            raise ValueError("Acuan rekaman berubah di " + name)
        if other[name]["spoken"] != words[name]:
            raise ValueError("Naskah tidak cocok " + name)
        with wave.open(str(root / folder / (name + ".wav")), "rb") as w:
            if abs(w.getnframes() / w.getframerate() - other[name]["duration"]) > 0.02:
                raise ValueError("Durasi tidak cocok")
    backup = root / ("sebelum-" + folder)
    backup.mkdir(exist_ok=False)
    shutil.copyfile(root / "ucapan.json", backup / "ucapan.json")
    for name in names:
        file = name + ".wav"
        shutil.copyfile(root / "babak" / file, backup / file)
        shutil.copyfile(root / folder / file, root / "babak" / file)
        print(
            name, hashlib.sha256((root / "babak" / file).read_bytes()).hexdigest()[:16]
        )
    current["lines"] = [
        other[r["id"]] if r["id"] in selected else r for r in current["lines"]
    ]
    (root / "ucapan.json").write_text(
        json.dumps(current, indent=2, ensure_ascii=False) + "\n", encoding="utf8"
    )


if __name__ == "__main__":
    main()
