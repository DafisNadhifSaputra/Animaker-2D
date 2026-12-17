"""Dekode semua frame pada CPU di Volume yang sama. Tidak memerlukan berkas suara."""

import json
import re
from pathlib import Path

import modal

app = modal.App("animaker-observatorium-periksa")
storage = modal.Volume.from_name("animaker-2d-output")
image = (
    modal.Image.debian_slim(python_version="3.12")
    .apt_install("ffmpeg")
    .uv_pip_install("numpy==2.2.6", "pillow==11.3.0")
)


@app.function(
    image=image,
    cpu=3,
    memory=4096,
    timeout=600,
    min_containers=0,
    scaledown_window=2,
    max_containers=4,
    volumes={"/film": storage},
)
def inspect(run: str, x: int, y: int, snap: list):
    import io
    import subprocess as sp

    import numpy as np
    from PIL import Image

    storage.reload()
    src = Path("/film") / run / f"{x}-{y}.mp4"
    if not src.exists():
        return x, {}, None
    proc = sp.Popen(
        [
            "ffmpeg",
            "-v",
            "error",
            "-xerror",
            "-threads",
            "4",
            "-i",
            str(src),
            "-an",
            "-vf",
            "scale=320:180:flags=bilinear",
            "-pix_fmt",
            "rgb24",
            "-f",
            "rawvideo",
            "-",
        ],
        stdout=sp.PIPE,
    )
    last = None
    stats = []
    pictures = {}
    for f in range(x, y):
        raw = proc.stdout.read(320 * 180 * 3)
        assert len(raw) == 320 * 180 * 3, (f, len(raw))
        arr = (
            np.frombuffer(raw, np.uint8).reshape(180, 320, 3)[::3, ::4, :].astype("i2")
        )
        stats.append(
            [
                round(float(np.average(arr)), 2),
                round(float(np.abs(np.subtract(arr, last)).mean()), 3)
                if last is not None
                else None,
                round(float(np.std(arr)), 2),
            ]
        )
        if f in snap:
            out = io.BytesIO()
            Image.frombytes("RGB", (320, 180), raw).save(out, "JPEG", quality=92)
            pictures[f] = out.getvalue()
        last = arr
    assert not proc.stdout.read(1) and proc.wait() == 0
    return x, pictures, stats


@app.local_entrypoint()
def main(run: str, only: str = ""):
    assert re.fullmatch("obs-[a-f0-9]{10}", run)
    folder = Path("out") / run
    info = Path("out") / ("cek-" + run)
    info.mkdir(exist_ok=True)
    rows = json.loads(Path("src/waktu.json").read_text(encoding="utf8"))
    ranges = json.loads((folder / "ranges.json").read_text())
    marks = set()
    for t in rows:
        start = t["start"]
        for local in (int(0.24 * t["frames"]), int(0.77 * t["frames"]), t["hit"]):
            marks.add(start + local)
    jobs = [
        (run, x, y, sorted(f for f in marks if x <= f < y))
        for x, y in ranges
        if (not only and not (info / f"{x}.json").exists()) or str(x) in only.split(",")
    ]
    # Panggilan terpisah supaya satu jalur hasil yang putus dapat dipulihkan.
    calls = [inspect.spawn(*entry) for entry in jobs]
    for call in calls:
        a, pics, stats = call.get(timeout=300)
        if stats is None:
            print("belum tersedia", a)
            continue
        for f, data in pics.items():
            (info / f"frame-{f}.jpg").write_bytes(data)
        (info / f"{a}.json").write_text(json.dumps(stats))
        print("cek", a, len(stats), flush=True)
