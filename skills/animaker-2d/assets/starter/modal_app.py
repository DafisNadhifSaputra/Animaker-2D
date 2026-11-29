"""Render the same Animaker project in an ephemeral Modal CPU function."""

from pathlib import Path, PurePosixPath
import shutil
import subprocess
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
    max_containers=1,
    scaledown_window=2,
    volumes={str(EXPORT): output},
)
def render_episode(run_id: str, preview: bool, captions: bool, still: int, workers: int):
    started = time.perf_counter()
    for directory in ("src", "scripts", "public"):
        shutil.copytree(UPLOAD / directory, REMOTE / directory, dirs_exist_ok=True)
    flags = ["--concurrency", str(workers)]
    if preview:
        flags.append("--preview")
    if captions:
        flags.append("--captions")
    if still >= 0:
        flags += ["--still", str(still)]
    subprocess.run(["npm", "run", "render", "--", *flags], cwd=REMOTE, check=True)
    if still < 0:
        qa = ["npm", "run", "qa", "--", "--preview"] if preview else ["npm", "run", "qa"]
        subprocess.run(qa, cwd=REMOTE, check=True)
    destination = Path(EXPORT / run_id)
    shutil.copytree(REMOTE / "out", destination, ignore=shutil.ignore_patterns(".bundle-*"))
    output.commit()
    files = [str(path.relative_to(destination)) for path in sorted(destination.rglob("*")) if path.is_file()]
    return {"files": files, "seconds": round(time.perf_counter() - started, 2)}


@app.local_entrypoint()
def main(
    preview: bool = False,
    captions: bool = False,
    still: int = -1,
    download: bool = True,
    compute: str = "standar",
):
    if compute not in {"standar", "cepat"}:
        raise ValueError("Gunakan --compute standar atau --compute cepat.")
    run_id = uuid4().hex[:12]
    function = render_episode.with_options(cpu=8, memory=12288) if compute == "cepat" else render_episode
    result = function.remote(run_id, preview, captions, still, 6 if compute == "cepat" else 3)
    print(f"Modal CPU selesai dalam {result['seconds']} detik. Volume /{run_id}")
    if download:
        destination = PROJECT / "out" / "modal" / run_id
        for item in result["files"]:
            target = destination / item
            target.parent.mkdir(parents=True, exist_ok=True)
            with target.open("wb") as handle:
                for chunk in output.read_file(f"{run_id}/{item}"):
                    handle.write(chunk)
        print(destination)
