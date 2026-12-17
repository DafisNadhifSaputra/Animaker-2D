"""Rangkai hasil beberapa pekerjaan. Rentang pengganti harus persis sama dengan aslinya."""

import json
import re
import shutil
import sys
from os import link
from pathlib import Path


def baca(p):
    return json.loads(p.read_text(encoding="utf8"))


root = Path("out")
plan = baca(Path("src/waktu.json"))
by_range = {}
if not sys.argv[1:]:
    sys.exit("Masukkan nama render dasar diikuti revisi menurut urutan pembuatan")
for run in sys.argv[1:]:
    if not re.fullmatch(r"obs-[a-f0-9]{10}", run):
        sys.exit("Nama pekerjaan tidak valid")
    for x, y in baca(root / run / "ranges.json"):
        by_range[x, y] = run

ranges = sorted(by_range)
end = 0
for a, b in ranges:
    if a != end or b <= a:
        sys.exit(f"Ada celah atau rentang tumpang tindih pada {a}")
    end = b
if end != sum(c["frames"] for c in plan):
    sys.exit("Durasi hasil belum sama dengan rencana")
target = root / "final-parts"
review = root / "cek-final-parts"
for p in (target, review):
    p.mkdir(exist_ok=True)
files = []
marks = {
    c["start"] + i
    for c in plan
    for i in (c["hit"], int(0.24 * c["frames"]), int(0.77 * c["frames"]))
}
for x, y in ranges:
    run = by_range[x, y]
    name = f"{x}-{y}.mp4"
    qa = root / ("cek-" + run)
    files.append((root / run / name, target / name))
    for name in [f"{x}.json", *(f"frame-{f}.jpg" for f in marks if x <= f < y)]:
        files.append((qa / name, review / name))
missing = [str(src) for src, _ in files if not src.is_file() or not src.stat().st_size]
if missing:
    sys.exit("Belum lengkap " + str(missing[:10]))
for src, dst in files:
    if dst.exists() and dst.samefile(src):
        continue
    # Salinan kecil untuk gambar dan statistik. Video ditautkan jika masih satu volume.
    temp = dst.with_suffix(dst.suffix + ".baru")
    if temp.exists():
        temp.unlink()
    if src.suffix == ".mp4":
        try:
            link(src, temp)
        except OSError:
            shutil.copyfile(src, temp)
    else:
        shutil.copyfile(src, temp)
    temp.replace(dst)
(target / "ranges.json").write_text(json.dumps(ranges))
(target / "sumber.json").write_text(
    json.dumps({f"{x}-{y}": by_range[x, y] for x, y in ranges}, indent=2)
)
print(len(ranges), "bagian,", end, "frame,", len(marks), "titik tinjau")
