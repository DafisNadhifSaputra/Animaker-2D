import json
import re
from pathlib import Path

script = []
for group in Path("cerita.txt").read_text(encoding="utf8").strip().split("\n\n"):
    key, *rows = group.splitlines()
    if (
        not rows
        or not all(s.strip() for s in rows)
        or not re.fullmatch(r"# [a-z0-9]+", key)
    ):
        raise ValueError(key)
    for i, spoken in enumerate(rows):
        ident = key[2:] + "-" + str(i + 1)
        caption = spoken
        for a, b in [
            ("dua belas potong kulit", "12 potong kulit"),
            ("abad keenam sebelum Masehi", "abad ke-6 SM"),
            ("dua ribu empat ratus tahun", "2.400 tahun"),
            ("Pitagoras", "Pythagoras"),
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
            if a[0].islower() and a != "hape":
                caption = caption.replace(a.capitalize(), b)
            caption = caption.replace(a, b)
        script.append(dict(id=ident, spoken=spoken, caption=caption))
assert len({r["id"] for r in script}) == len(script)


def save(path, data):
    Path(path).write_text(
        json.dumps({"script": data}, indent=2, ensure_ascii=False) + "\n",
        encoding="utf8",
    )


save("naskah.json", script)
chapters = []
from itertools import groupby
for _, rows in groupby(script, key=lambda r: r["id"].split("-")[0]):
    group = list(rows)
    chapters.append(
        dict(
            id=group[0]["id"].split("-")[0],
            spoken=" ".join(row["spoken"] for row in group),
            continuation=True,
            cfg=1.85,
        )
    )
save("paragraf.json", chapters)
print(
    len(chapters),
    "rekaman untuk",
    len(script),
    "shot,",
    sum(len(x["spoken"].split()) for x in script),
    "kata",
)
