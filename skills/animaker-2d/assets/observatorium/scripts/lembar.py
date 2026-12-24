import json
import re
import sys
from html import escape
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw

run = sys.argv[1]
if not re.fullmatch("obs-[0-9a-f]{10}|final-parts", run):
    raise ValueError("Nama pekerjaan tidak sah")
folder = Path("out") / run
info = Path("out") / ("cek-" + run)
rows = json.loads(Path("src/waktu.json").read_text())
ranges = json.loads((folder / "ranges.json").read_text())
stats = []
for x, y in ranges:
    if x != len(stats) or y <= x:
        raise ValueError("Ada rentang yang terputus")
    s = json.loads((info / f"{x}.json").read_text())
    assert len(s) == y - x
    stats.extend(s)
assert len(stats) == sum(x["frames"] for x in rows)
total = len(stats)
v = np.array(stats, dtype=float)
flat = np.flatnonzero(v[:, 2] < 2).tolist()
print(total, "rentang", v[:, 0].min(), v[:, 0].max(), "hampir seragam", len(flat))
holds = []
for r in rows:
    n = r["start"]
    end = n + r["frames"]
    area = v[n:end, 1]
    mask = (area <= 0.09) & np.isfinite(area)
    edge = np.flatnonzero(np.diff(np.r_[False, mask, False].astype("i1"))).reshape(
        -1, 2
    )
    for left, right in edge:
        if right - left > 170:
            holds.append([r["id"], int(right - left), int(n + left)])
print("tahan", holds)
Path("out/mutu.json").write_text(
    json.dumps(dict(frames=total, holds=holds, flat=flat), indent=2)
)
for ri in range(0, len(rows), 24):
    page = rows[ri : ri + 24]
    w = 288
    h = 162
    im = Image.new("RGB", (w * 4, (h + 22) * ((len(page) + 3) // 4)), "#171B33")
    draw = ImageDraw.Draw(im)
    for j, r in enumerate(page):
        f = r["start"] + int(0.77 * r["frames"])
        p = Image.open(info / f"frame-{f}.jpg")
        x = j % 4 * w
        y = j // 4 * (h + 22)
        im.paste(p.resize((w, h)), (x, y))
        draw.text(
            (x + 8, y + h + 3),
            f"{int(f / 3600):02}:{int(f / 60 % 60):02}   {r['id']}",
            fill="#fff4ce",
        )
    im.save(f"out/lembar-{ri // 24 + 1}.jpg", quality=93)
story = json.loads(Path("sutradara.json").read_text(encoding="utf8"))
html = [
    '<!doctype html><html lang="id"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Catatan potongan</title><style>body{font:17px/1.5 system-ui;background:#102133;color:#fff6d7;margin:36px auto;padding:0 16px;max-width:1120px}figure{margin:0}article{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}img{display:block;width:100%;aspect-ratio:16/9}figcaption{color:#89dbce;font-variant-numeric:tabular-nums}h2{margin-top:44px;color:#ffbd43}b{color:#ffbd43}p{margin:1em 0 .5em}@media(max-width:660px){article{grid-template-columns:1fr}}</style><body><h1>Rangkaian gambar dan suara</h1>'
]
html.append(
    f"<p>{len(rows)} shot. Tiap baris memuat awal aksi, pemicu narasi, lalu hasil. Waktu ditulis dalam menit, detik dan frame. Gambar tengah dapat mendahului gambar kiri bila pemicunya datang lebih awal. {len(holds)} rentang bertanda perlu ditinjau karena perubahan piksel kecil. Garis tipis yang bergerak juga dapat memicu tanda ini.</p>"
)
html.append(Path(__file__).with_name("peninjau.html").read_text(encoding="utf8"))
caption = {
    r["id"]: r["caption"]
    for r in json.loads(Path("naskah.json").read_text(encoding="utf8"))["script"]
}
for i, row in enumerate(rows):
    text = escape(caption[row["id"]])
    ident = escape(row["id"])
    key, nomor = row["id"].rsplit("-", 1)
    index = next(j for j, s in enumerate(story) if s["bab"] == key)
    scene = story[index]
    if nomor == "1":
        html.append(
            f"<h2>{1 + index}. {escape(scene['fokus'])}</h2>{escape(scene['temuan'])}"
        )
    badge = " · tinjau gerak" if any(r[0] == row["id"] for r in holds) else ""
    html.append(
        f"<p><b>{escape(row['id'] + badge)}</b> · {escape(scene['aksi'][int(nomor)-1])}</p><article>"
    )
    for name, off in [
        ("24%", int(0.24 * row["frames"])),
        ("Pemicu", row["hit"]),
        ("77%", int(0.77 * row["frames"])),
    ]:
        f = row["start"] + off
        path = info / f"frame-{f}.jpg"
        if not path.is_file():
            raise ValueError(path)
        html.append(
            f'<button type="button" class="bidik" data-frame="{f}" data-awal="{row["start"]}" data-nama="{ident}" data-kata="{text}"><img loading="lazy" src="{path.parent.name}/{path.name}" alt="{ident} {name}"><span>{name} · {f // 3600:02d}:{f // 60 % 60:02d}:{f % 60:02d}</span></button>'
        )
    html.append("</article>")
html.append("</body></html>")
Path("out/tinjauan.html").write_text("\n".join(html), encoding="utf8")
