"""Jalankan sintesis narasi Indonesia dengan VoxCPM2 di Modal."""

import json
import re
import tempfile
import time
from io import BytesIO
from pathlib import Path

import modal

MODEL = "openbmb/VoxCPM2"
REVISION = "7936080b41163874f38610f46f438e2c0757f9fd"
SAMPLE_RATE = 48_000
CACHE = "/model-cache"

app = modal.App("animaker-observatorium")
volume = modal.Volume.from_name("animaker-2d-audio-models", create_if_missing=True)
cache_image = modal.Image.debian_slim(python_version="3.12").uv_pip_install(
    "huggingface-hub[hf-xet]==0.36.0",
)
gpu_image = (
    modal.Image.debian_slim(python_version="3.12")
    .apt_install("ffmpeg", "libsndfile1")
    .uv_pip_install(
        "torch==2.8.0",
        "torchaudio==2.8.0",
        index_url="https://download.pytorch.org/whl/cu128",
    )
    .uv_pip_install(
        "torch==2.8.0",
        "torchaudio==2.8.0",
        "torchcodec==0.7.0",
        "transformers==4.57.6",
        "voxcpm==2.0.3",
    )
)


@app.function(
    image=cache_image,
    cpu=2,
    memory=2048,
    timeout=1200,
    min_containers=0,
    scaledown_window=2,
    volumes={CACHE: volume},
)
def fetch_voice():
    from huggingface_hub import snapshot_download

    options = dict(
        repo_id=MODEL,
        revision=REVISION,
        cache_dir=CACHE,
        allow_patterns=["*.json", "*.pth", "*.safetensors"],
    )
    try:
        path = Path(snapshot_download(**options, local_files_only=True))
    except FileNotFoundError:
        path = None
    if path and all(
        (path / name).is_file()
        for name in (
            "config.json",
            "tokenizer.json",
            "audiovae.pth",
            "model.safetensors",
        )
    ):
        return str(path)
    path = snapshot_download(**options)
    volume.commit()
    print("Checkpoint VoxCPM2 tersimpan di Volume.", flush=True)
    return path


@app.function(
    image=gpu_image,
    gpu=["L4", "L40S"],
    cpu=4,
    memory=16384,
    timeout=1400,
    max_containers=4,
    min_containers=0,
    scaledown_window=2,
    volumes={CACHE: volume},
)
def synthesize(
    model_path: str, lines: list[dict], reference: bytes, prompt: str, seed: int
):
    from hashlib import sha256

    import numpy as np
    import soundfile as sf
    import torch
    from voxcpm import VoxCPM

    started = time.perf_counter()
    print(f"Memuat VoxCPM2 di {torch.cuda.get_device_name()}.", flush=True)
    volume.reload()
    model = VoxCPM.from_pretrained(
        model_path,
        load_denoiser=False,
        device="cuda",
        optimize=False,
    )
    if model.tts_model.sample_rate != SAMPLE_RATE:
        raise RuntimeError("Checkpoint VoxCPM2 ini tidak menghasilkan WAV 48 kHz.")

    def encode(samples):
        if samples.size == 0 or not np.isfinite(samples).all():
            raise RuntimeError("VoxCPM2 mengembalikan audio kosong atau tidak valid.")
        output = BytesIO()
        sf.write(output, samples, SAMPLE_RATE, format="WAV", subtype="PCM_16")
        return output.getvalue()

    def generate(row, audio):
        tag = row.get("delivery", "")
        line_seed = int.from_bytes(
            sha256(f"{seed}:{row['id']}".encode()).digest()[:4], "big"
        )
        torch.manual_seed(line_seed)
        options = {}
        if row.get("continuation", False):
            options.update(prompt_wav_path=str(audio), prompt_text=prompt)
        return model.generate(
            text=(f"({tag})" if tag else "") + row["spoken"],
            reference_wav_path=str(audio),
            cfg_value=2.0,
            inference_timesteps=12,
            **options,
        )

    tracks = {}
    records = []
    with tempfile.TemporaryDirectory() as temporary:
        reference_file = Path(temporary) / "pemantik.wav"
        reference_file.write_bytes(reference)
        for row in lines:
            track_start = time.perf_counter()
            spoken = row["spoken"]
            name = row["id"]
            samples = generate(row, reference_file)
            tracks[name] = encode(samples)
            record = {
                "id": name,
                "duration": round(samples.size / SAMPLE_RATE, 3),
                "seconds": round(time.perf_counter() - track_start, 2),
            }
            records.append(record)
            print(record, flush=True)
        reference = reference_file.read_bytes()
    metrics = {
        "model": MODEL,
        "revision": REVISION,
        "sampleRate": SAMPLE_RATE,
        "seed": seed,
        "referenceSha256": sha256(reference).hexdigest(),
        "gpu": torch.cuda.get_device_name(),
        "seconds": round(time.perf_counter() - started, 2),
        "peakGiB": round(torch.cuda.max_memory_allocated() / 2**30, 2),
        "takes": records,
    }
    return tracks, metrics


@app.local_entrypoint()
def main(
    reference: str,
    transcript: str,
    episode: str = "naskah.json",
    out: str = "out/voice",
    lines: str = "",
    seed: int = 118,
):
    project = json.loads(Path(episode).read_text(encoding="utf-8-sig"))
    selected = set(lines.split(",")) if lines else set()
    rows = [row for row in project["script"] if not selected or row["id"] in selected]
    ids = {r["id"] for r in rows}
    if (
        not rows
        or len(ids) != len(rows)
        or selected - ids
        or any(not re.fullmatch("[a-z0-9-]+", x) for x in ids)
    ):
        raise ValueError("ID baris tidak valid")
    target = Path(out)
    target.mkdir(parents=True, exist_ok=True)
    audio = Path(reference).read_bytes()
    prompt = Path(transcript).read_text(encoding="utf-8-sig").strip()
    if not prompt or not audio.startswith(b"RIFF"):
        raise ValueError("Pakai satu WAV berizin dan transkrip persisnya")
    model_path = fetch_voice.remote()
    jobs = [
        (i, synthesize.spawn(model_path, rows[i : i + 12], audio, prompt, seed))
        for i in range(0, len(rows), 12)
    ]
    for i, job in jobs:
        tracks, info = job.get()
        for name, data in tracks.items():
            (target / (name + ".wav")).write_bytes(data)
        (target / f"catatan-{i}.json").write_text(
            json.dumps(info, indent=2), encoding="utf8"
        )
        print(f"{len(tracks)} hasil di {target}")
