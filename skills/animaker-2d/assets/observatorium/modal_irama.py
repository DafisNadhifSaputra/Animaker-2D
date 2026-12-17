import json
import re
from pathlib import Path as P

import modal

app = modal.App("animaker-baca-perubahan")
storage = modal.Volume.from_name("animaker-2d-output")
image = (
    modal.Image.debian_slim(python_version="3.12")
    .apt_install("ffmpeg")
    .uv_pip_install("numpy==2.2.6", "pillow==11.3.0")
)


@app.function(
    image=image,
    cpu=2,
    memory=2048,
    timeout=320,
    min_containers=0,
    scaledown_window=2,
    max_containers=5,
    volumes={"/film": storage},
)
def measure(run: str, rng: str):
    import subprocess

    import numpy as np

    storage.reload()
    src = P("/film") / run / f"{rng}.mp4"
    raw = subprocess.check_output(
        [
            "ffmpeg",
            "-v",
            "error",
            "-xerror",
            "-nostdin",
            "-threads",
            "2",
            "-i",
            str(src),
            "-an",
            "-vf",
            r"select=not(mod(n\,2)),scale=160:90:flags=area,format=rgb24",
            "-fps_mode",
            "passthrough",
            "-f",
            "rawvideo",
            "-",
        ]
    )
    imgs = np.frombuffer(raw, "u1").reshape(-1, 90, 160, 3)[:, ::2, ::2, :].astype("i2")
    a, b = map(int, rng.split("-"))
    assert len(imgs) == (b - a + 1) // 2
    diff = np.abs(np.diff(imgs, axis=0))
    return (
        imgs[0].tobytes(),
        imgs[-1].tobytes(),
        diff.mean((1, 2, 3)).tolist(),
        (diff.max(-1) > 16).mean((1, 2)).tolist(),
    )


@app.local_entrypoint()
def main(override: str = ""):
    import numpy as np

    plans = json.loads(P("out/final-parts/sumber.json").read_text())
    if override:
        if not re.fullmatch("obs-[a-f0-9]{10}", override):
            raise ValueError("Nama render tidak valid")
        for a, b in json.loads((P("out") / override / "ranges.json").read_text()):
            if f"{a}-{b}" not in plans:
                raise ValueError("Rentang revisi berbeda dari dasar")
            plans[f"{a}-{b}"] = override
    rows = [(v, k) for k, v in plans.items()]
    D = []
    A = []
    prev = None
    for ix, (first, last, ds, ac) in enumerate(measure.starmap(rows)):
        pix = np.frombuffer(first, "i2").reshape(-1, 3)
        dx = np.abs(pix - (prev if prev is not None else pix))
        D.extend([dx.mean(), *ds])
        A.extend([(dx.max(-1) > 16).mean(), *ac])
        prev = np.frombuffer(last, "i2").reshape(-1, 3)
        print(ix, len(ds) + 1, flush=True)
    d = np.array(D)
    cuts = np.flatnonzero(d > 29)
    count = np.sum(np.diff(cuts, prepend=-99) > 8)
    n = len(d) // 120
    if n:
        ratio = (np.array(A[: 120 * n]).reshape(n, 120).max(1) > 0.03).mean()
        print(f"{ratio:.1%} jendela 4 detik dengan perubahan pada lebih dari 3% titik")
    print(
        f"{count * 1800 / len(d):.2f} perubahan besar per menit. Baca gambar dan dengarkan narasi untuk menilai fungsinya."
    )
    np.savez("out/banding.npz", delta=D, activity=A)
    P("out/banding-sumber.json").write_text(json.dumps(plans))
