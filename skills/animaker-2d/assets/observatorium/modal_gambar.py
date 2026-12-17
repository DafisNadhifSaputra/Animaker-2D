"""Ekspor Frame React/SVG milik komposisi Remotion ke H.264. Audio dipasang sekali."""

import json
import math
import os
import shutil
import subprocess
import uuid
from pathlib import Path

import modal

ROOT = Path(__file__).resolve().parent
app = modal.App("animaker-observatorium-gambar")
volume = modal.Volume.from_name("animaker-2d-output", create_if_missing=True)
image = (
    modal.Image.debian_slim(python_version="3.12")
    .apt_install("ca-certificates", "chromium", "curl", "ffmpeg", "xz-utils")
    .run_commands(
        "curl -fsSLo /tmp/node.tar.xz https://nodejs.org/dist/v22.22.3/node-v22.22.3-linux-x64.tar.xz",
        "echo '2e5d13569282d016861fae7c8f935e741693c269101a5bebcf761a5376d1f99f  /tmp/node.tar.xz' | sha256sum --check -",
        "tar xJf /tmp/node.tar.xz --strip-components=1 -C /usr/local",
    )
    .workdir("/opt/lensa")
    .env(
        {
            "CI": "1",
            "RAYON_NUM_THREADS": "1",
            "UV_THREADPOOL_SIZE": "1",
            "OMP_NUM_THREADS": "1",
        }
    )
    .add_local_file(ROOT / "package.json", "/opt/lensa/package.json", copy=True)
    .add_local_file(
        ROOT / "package-lock.json", "/opt/lensa/package-lock.json", copy=True
    )
    .add_local_file(ROOT / "scripts/font.mjs", "/opt/lensa/scripts/font.mjs", copy=True)
    .run_commands("npm ci --no-audit --no-fund")
    .add_local_dir(ROOT / "src", "/input/src")
    .add_local_file(ROOT / "scripts/svg.tsx", "/input/scripts/svg.tsx")
    .add_local_file(ROOT / "scripts/render.tsx", "/input/scripts/render.tsx")
    .add_local_file(ROOT / "tsconfig.json", "/input/tsconfig.json")
)


@app.function(
    image=image,
    cpu=5,
    memory=8192,
    timeout=1800,
    min_containers=0,
    max_containers=6,
    scaledown_window=2,
    volumes={"/export": volume},
)
def part(name: str, a: int, b: int, width: int):
    import concurrent.futures as cf
    from time import perf_counter

    tic = perf_counter()
    work = Path("/opt/lensa")
    shutil.copytree("/input", work, dirs_exist_ok=True)
    os.chdir(work)

    def render(pair):
        i, j = pair
        path = f"/tmp/f-{i}.mp4"
        subprocess.run(
            [
                "node",
                "--import",
                "tsx",
                "scripts/render.tsx",
                str(i),
                str(j),
                path,
                str(width),
            ],
            check=True,
        )
        return path

    step = math.ceil((b - a) / 4)
    with cf.ThreadPoolExecutor(4) as ex:
        files = list(ex.map(render, [(i, min(i + step, b)) for i in range(a, b, step)]))
    Path("/tmp/urut").write_text(
        "".join(
            f"file '{p}'\nduration {min(step, b - i) / 60:.9f}\n"
            for p, i in zip(files, range(a, b, step))
        )
    )
    dst = Path("/export") / name / f"{a}-{b}.mp4"
    dst.parent.mkdir(parents=True, exist_ok=True)
    subprocess.run(
        [
            "ffmpeg",
            "-y",
            "-v",
            "error",
            "-f",
            "concat",
            "-safe",
            "0",
            "-i",
            "/tmp/urut",
            "-c",
            "copy",
            "-video_track_timescale",
            "90000",
            "/tmp/selesai.mp4",
        ],
        check=True,
    )
    frames = int(
        subprocess.check_output(
            [
                "ffprobe",
                "-v",
                "error",
                "-select_streams",
                "v",
                "-show_entries",
                "stream=nb_frames",
                "-of",
                "csv=p=0",
                "/tmp/selesai.mp4",
            ]
        )
    )
    assert frames == b - a, (a, b, frames)
    ticks = subprocess.check_output(
        [
            "ffprobe",
            "-v",
            "error",
            "-select_streams",
            "v",
            "-show_entries",
            "packet=pts",
            "-of",
            "csv=p=0",
            "/tmp/selesai.mp4",
        ]
    )
    if sorted(int(v) for v in ticks.split()) != list(range(0, 1500 * frames, 1500)):
        raise ValueError("Jarak timestamp tidak seragam")
    shutil.copyfile("/tmp/selesai.mp4", dst)
    volume.commit()
    return (str(dst.relative_to("/export")), round(perf_counter() - tic, 2))


@app.local_entrypoint()
def main(
    test: bool = False, select: str = "", width: int = 1920, download: bool = True
):
    rows = json.loads((ROOT / "src/waktu.json").read_text(encoding="utf8"))
    n = sum(x["frames"] for x in rows)
    run = "obs-" + uuid.uuid4().hex[:10]
    ranges = [(x, min(x + 2400, n)) for x in range(0, n, 2400)]
    if test:
        ranges = [(0, rows[4]["start"])]
    if select:
        ranges = [tuple(map(int, p.split("-"))) for p in select.split(",")]
    if not all(0 <= x < y <= n for x, y in ranges):
        raise ValueError("Rentang tidak sesuai")
    print("render", run, ranges, flush=True)
    folder = ROOT / "out" / run
    folder.mkdir(exist_ok=True, parents=True)
    (folder / "ranges.json").write_text(json.dumps(ranges))
    for key, secs in part.starmap(
        [(run, x, y, width) for x, y in ranges], order_outputs=False
    ):
        dest = ROOT / "out" / key
        print(key, secs, flush=True)
        if not download:
            continue
        with dest.open("wb") as f:
            for data in volume.read_file(key):
                f.write(data)
    print("selesai", run)
