"""Render the same Animaker project with ephemeral Modal CPU functions."""

import json
import math
from pathlib import Path, PurePosixPath
import re
import shutil
import subprocess
import tempfile
import time
from uuid import uuid4

import modal


PROJECT = Path(__file__).resolve().parent
REMOTE = PurePosixPath("/opt/animaker")
UPLOAD = PurePosixPath("/animaker-input")
EXPORT = PurePosixPath("/animaker-output")
NODE = "22.22.3"
NODE_SHA256 = "2e5d13569282d016861fae7c8f935e741693c269101a5bebcf761a5376d1f99f"

app = modal.App("animaker-2d-render")
output = modal.Volume.from_name("animaker-2d-output", create_if_missing=True)

image = (
    modal.Image.debian_slim(python_version="3.12")
    .apt_install("ca-certificates", "chromium", "curl", "ffmpeg", "xz-utils")
    .run_commands(
        f"curl -fsSLo /tmp/node.tar.xz https://nodejs.org/dist/v{NODE}/node-v{NODE}-linux-x64.tar.xz",
        f"echo '{NODE_SHA256}  /tmp/node.tar.xz' | sha256sum --check -",
        "tar xJf /tmp/node.tar.xz --strip-components=1 -C /usr/local",
    )
    .workdir(str(REMOTE))
    .env({"ANIMAKER_CHROME": "/usr/bin/chromium", "CI": "1"})
    .add_local_file(PROJECT / "package.json", str(REMOTE / "package.json"), copy=True)
    .add_local_file(PROJECT / "package-lock.json", str(REMOTE / "package-lock.json"), copy=True)
    .run_commands("npm ci --no-audit --no-fund")
    .add_local_file(PROJECT / "tsconfig.json", str(REMOTE / "tsconfig.json"))
    .add_local_dir(PROJECT / "src", str(UPLOAD / "src"))
    .add_local_dir(PROJECT / "scripts", str(UPLOAD / "scripts"))
    .add_local_dir(PROJECT / "public", str(UPLOAD / "public"))
)


@app.function(
    image=image,
    cpu=4,
    memory=8192,
    timeout=14400,
    min_containers=0,
    max_containers=5,
    scaledown_window=2,
    volumes={str(EXPORT): output},
)
def render_episode(
    run_id: str, preview: bool, captions: bool, still: int, workers: int, part: str = "",
):
    check_run_id(run_id)
    if part not in {"", "mix"} and not re.fullmatch(r"\d+-\d+", part):
        raise ValueError("Bagian video harus berupa rentang frame awal-akhir.")
    started = time.perf_counter()
    stage_project()
    flags = ["--concurrency", str(workers)]
    if preview:
        flags.append("--preview")
    if captions:
        flags.append("--captions")
    if still >= 0:
        flags += ["--still", str(still)]
    if part:
        label = "mix.wav" if part == "mix" else f"video-{part}.mp4"
        mode = ["--audio-only"] if part == "mix" else ["--frames", part]
        with tempfile.TemporaryDirectory(dir=REMOTE) as temporary:
            rendered = Path(temporary) / label
            print(f"Render bagian {part}", flush=True)
            subprocess.run(["npm", "run", "render", "--", *flags, *mode, "--output", str(rendered)],
                           cwd=REMOTE, check=True)
            destination = Path(EXPORT / f"{run_id}-parts" / label)
            destination.parent.mkdir(parents=True, exist_ok=True)
            shutil.copyfile(rendered, destination)
            output.commit()
        return {"part": part, "seconds": round(time.perf_counter() - started, 2)}

    subprocess.run(["npm", "run", "render", "--", *flags], cwd=REMOTE, check=True)
    return export_episode(run_id, preview, started, audit=still < 0)


def stage_project():
    for directory in ("src", "scripts", "public"):
        shutil.copytree(UPLOAD / directory, REMOTE / directory, dirs_exist_ok=True)


def check_run_id(run_id: str):
    if not re.fullmatch(r"[0-9a-f]{12}", run_id):
        raise ValueError("ID render harus berisi 12 digit heksadesimal.")


def export_episode(run_id: str, preview: bool, started: float, audit: bool = True):
    if audit:
        qa = ["npm", "run", "qa", "--", "--preview"] if preview else ["npm", "run", "qa"]
        subprocess.run(qa, cwd=REMOTE, check=True)
    destination = Path(EXPORT / run_id)
    shutil.copytree(REMOTE / "out", destination, ignore=shutil.ignore_patterns(".bundle-*"))
    output.commit()
    files = [str(path.relative_to(destination)) for path in sorted(destination.rglob("*")) if path.is_file()]
    return {"files": files, "seconds": round(time.perf_counter() - started, 2)}


@app.function(
    image=image,
    cpu=4,
    memory=8192,
    timeout=1800,
    min_containers=0,
    max_containers=1,
    scaledown_window=2,
    volumes={str(EXPORT): output},
)
def join_episode(run_id: str, parts: list[str], frames: int, preview: bool):
    check_run_id(run_id)
    if not parts or any(not re.fullmatch(r"\d+-\d+", part) for part in parts):
        raise ValueError("Daftar bagian harus berisi rentang frame awal-akhir.")
    started = time.perf_counter()
    stage_project()
    output.reload()
    source = EXPORT / f"{run_id}-parts"
    local_out = Path(REMOTE / "out")
    local_out.mkdir(exist_ok=True)
    destination = local_out / ("preview.mp4" if preview else "episode.mp4")
    with tempfile.TemporaryDirectory(dir=REMOTE) as temporary:
        manifest = Path(temporary) / "parts.ffconcat"
        manifest.write_text(
            "ffconcat version 1.0\n" + "".join(f"file '{source}/video-{part}.mp4'\n" for part in parts),
            encoding="utf-8",
        )
        joined = Path(temporary) / "video.mp4"
        subprocess.run([
            "ffmpeg", "-nostdin", "-v", "error", "-f", "concat", "-safe", "0",
            "-i", str(manifest), "-an", "-c:v", "copy", str(joined),
        ], cwd=REMOTE, check=True)
        subprocess.run([
            "node", "--input-type=module", "-e",
            "import {masterEpisode} from './scripts/project.mjs'; "
            "const [video, dest, frames, audio] = process.argv.slice(1); "
            "await masterEpisode(video, dest, Number(frames), audio);",
            str(joined), str(destination), str(frames), str(source / "mix.wav"),
        ], cwd=REMOTE, check=True)
    result = export_episode(run_id, preview, started)
    shutil.rmtree(source)
    output.commit()
    return result


@app.local_entrypoint()
def main(
    preview: bool = False,
    captions: bool = False,
    still: int = -1,
    download: bool = True,
    compute: str = "standar",
    chunks: int = 1,
    ranges: str = "",
):
    if compute not in {"standar", "cepat"}:
        raise ValueError("Gunakan --compute standar atau --compute cepat.")
    if not 1 <= chunks <= 4 or (still >= 0 and chunks != 1):
        raise ValueError("Gunakan 1–4 bagian. Render still memakai satu bagian.")
    if ranges and (chunks != 1 or still >= 0):
        raise ValueError("Gunakan --ranges untuk render sebagian tanpa --chunks atau --still.")
    run_id = uuid4().hex[:12]
    print(f"Render Modal {run_id}", flush=True)
    function = render_episode.with_options(cpu=8, memory=12288) if compute == "cepat" else render_episode
    workers = 4 if compute == "cepat" else 3
    folder = run_id
    if ranges:
        parts = [part.strip() for part in ranges.split(",")]
        data = json.loads((PROJECT / "src" / "episode.json").read_text(encoding="utf-8"))
        duration = sum(shot["frames"] for shot in data["shots"])
        if not 1 <= len(parts) <= 4 or len(set(parts)) != len(parts):
            raise ValueError("Pilih satu sampai empat rentang frame yang unik.")
        for part in parts:
            if not re.fullmatch(r"\d+-\d+", part):
                raise ValueError("Tulis rentang sebagai awal-akhir dan pisahkan dengan koma.")
            start, end = map(int, part.split("-"))
            if not 0 <= start <= end < duration:
                raise ValueError(f"Rentang {part} berada di luar episode.")
        jobs = [(run_id, preview, captions, still, workers, part) for part in parts]
        completed = list(function.starmap(jobs, order_outputs=False))
        for item in completed:
            print(f"Bagian {item['part']} selesai dalam {item['seconds']} detik.")
        folder = f"{run_id}-parts"
        result = {"files": [f"video-{part}.mp4" for part in parts],
                  "seconds": max(item["seconds"] for item in completed)}
    elif chunks == 1:
        result = function.remote(run_id, preview, captions, still, workers)
    else:
        data = json.loads((PROJECT / "src" / "episode.json").read_text(encoding="utf-8"))
        frames = sum(shot["frames"] for shot in data["shots"])
        # Whole-second boundaries keep concatenated video timestamps exact at 60 fps.
        span = math.ceil(frames / (60 * chunks)) * 60
        parts = [f"{start}-{min(start + span, frames) - 1}" for start in range(0, frames, span)]
        jobs = [(run_id, preview, captions, still, workers, part) for part in (*parts, "mix")]
        for completed in function.starmap(jobs, order_outputs=False):
            print(f"Bagian {completed['part']} selesai dalam {completed['seconds']} detik.")
        result = join_episode.remote(run_id, parts, frames, preview)
    print(f"Modal CPU selesai dalam {result['seconds']} detik. Volume /{folder}")
    if download:
        destination = PROJECT / "out" / "modal" / run_id
        for item in result["files"]:
            target = destination / item
            target.parent.mkdir(parents=True, exist_ok=True)
            with target.open("wb") as handle:
                for chunk in output.read_file(f"{folder}/{item}"):
                    handle.write(chunk)
        print(destination)
