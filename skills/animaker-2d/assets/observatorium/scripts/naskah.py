import json
import re
from pathlib import Path

script = []
for group in Path("cerita.txt").read_text(encoding="utf8").strip().split("\n\n"):
    key, *rows = group.splitlines()
    if (
        not re.fullmatch(r"# [a-z0-9]+", key)
        or len(rows) != 4
        or any(not r.strip() for r in rows)
    ):
        raise ValueError("Perlu # id dan empat baris tutur pada " + key)
    for i, spoken in enumerate(rows):
        ident = key[2:] + "-" + str(i + 1)
        caption = spoken
        for a, b in [
            ("Eratostenes", "Eratosthenes"),
            ("Kleomedes", "Cleomedes"),
            ("Anaksimenes", "Anaximenes"),
            ("Siene", "Syene"),
            ("Elkano", "Elcano"),
            ("hape", "HP"),
            ("seribu lima ratus sembilan belas", "1519"),
            ("seribu lima ratus dua puluh dua", "1522"),
            ("dua puluh Maret dua ribu dua puluh enam", "20 Maret 2026"),
            ("jam sebelas lewat lima puluh siang", "pukul 11.50 WIB"),
            ("tujuh koma dua derajat", "7,2°"),
            ("dua ratus lima puluh dua ribu", "252.000"),
            ("dua ratus lima puluh ribu", "250.000"),
            ("empat puluh ribu delapan", "40.008"),
            ("empat puluh ribu", "40.000"),
            ("lima ribu", "5.000"),
            ("delapan ratus", "800"),
            ("seratus lima puluh juta", "150 juta"),
        ]:
            caption = caption.replace(a, b)
        row = dict(id=ident, spoken=spoken, caption=caption, continuation=False)
        if ident in (
            "warung-1",
            "warung-2",
            "pesan-3",
            "lapak-2",
            "datar-1",
            "malam-4",
            "jejak-1",
            "curiga-3",
            "ruas-3",
            "penutup-4",
        ):
            row["delivery"] = "Penasaran, mengobrol santai dengan teman, agak cepat"
        script.append(row)
assert len({r["id"] for r in script}) == len(script)
Path("naskah.json").write_text(
    json.dumps({"script": script}, indent=2, ensure_ascii=False), encoding="utf8"
)
print(len(script), sum(len(r["spoken"].split()) for r in script))
