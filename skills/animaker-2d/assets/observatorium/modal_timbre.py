"""Bandingkan sambungan suara antarversi. Jangan gunakan sebagai skor kewajaran atau identifikasi orang."""

import json
import subprocess
from pathlib import Path

import modal

app = modal.App("animaker-kontinuitas")
image = (
    modal.Image.debian_slim(python_version="3.12")
    .apt_install("libsndfile1", "ffmpeg")
    .uv_pip_install(
        "torch==2.8.0",
        "torchaudio==2.8.0",
        index_url="https://download.pytorch.org/whl/cpu",
    )
    .uv_pip_install(
        "speechbrain==1.0.3",
        "huggingface-hub==0.34.4",
        "soundfile",
        "numpy<2.4",
        "torch==2.8.0+cpu",
        "torchaudio==2.8.0+cpu",
        extra_index_url="https://download.pytorch.org/whl/cpu",
    )
)


@app.function(
    image=image, cpu=4, memory=6144, min_containers=0, scaledown_window=2, timeout=900
)
def audit(files):
    import io

    import numpy as np
    import soundfile as sf
    import torch
    from speechbrain.inference.speaker import EncoderClassifier

    torch.set_num_threads(4)
    model = EncoderClassifier.from_hparams(
        source="speechbrain/spkrec-ecapa-voxceleb", savedir="/tmp/check"
    )

    def vec(x):
        with torch.inference_mode():
            y = (
                model.encode_batch(torch.tensor(x).reshape(1, -1))
                .flatten()
                .cpu()
                .numpy()
            )
            return y / np.linalg.norm(y)

    def stats(m):
        return dict(
            median=round(float(np.median(m)), 4),
            p10=round(float(np.percentile(m, 10)), 4),
            min=round(float(min(m)), 4),
        )

    results = []
    for content, plan in files:
        raw, s = sf.read(
            io.BytesIO(content),
            dtype="float32",
            frames=round(sum(a["frames"] for a in plan) * 16000 / 60),
        )
        assert s == 16000
        vectors = []
        for q in plan:
            a = round(q["start"] * s / 60)
            b = round((q["start"] + q["frames"]) * s / 60)
            vectors.append(vec(raw[a:b]))
        scores = [float(a @ b) for a, b in zip(vectors, vectors[1:])]
        # Nilai per jendela berdurasi tetap sebagai kontrol terhadap variasi panjang shot.
        windows = [vec(raw[k : k + s * 6]) for k in range(0, len(raw) - s * 6, s * 6)]
        results.append(
            dict(
                shots=len(plan),
                within=stats([v for j, v in enumerate(scores, 1) if j % 4]),
                between=stats(scores[3::4]),
                fixed=stats([a @ b for a, b in zip(windows, windows[1:])]),
                all=stats(scores),
                review=sorted(
                    [(round(v, 4), plan[j + 1]["id"]) for j, v in enumerate(scores)]
                )[:8],
            )
        )
    return results


@app.local_entrypoint()
def main(previous: str = ""):
    files = []
    for base in ([Path(previous)] if previous else []) + [Path(".")]:
        dest = Path("out") / f"audit-{len(files)}.flac"
        subprocess.run(
            [
                "ffmpeg",
                "-v",
                "error",
                "-y",
                "-i",
                str(base / "out/bersih.wav"),
                "-ar",
                "16000",
                "-ac",
                "1",
                str(dest),
            ],
            check=True,
        )
        data = dest.read_bytes()
        files.append(
            (
                data,
                json.loads((base / "src/waktu.json").read_text(encoding="utf-8-sig")),
            )
        )
    values = audit.remote(files)
    Path("out/kontinuitas.json").write_text(
        json.dumps(values, indent=2), encoding="utf8"
    )
    print(values)
