"""Jalankan sintesis narasi Indonesia dengan VoxCPM2 di Modal."""

from io import BytesIO
import json
from pathlib import Path
import re
import tempfile
import time

import modal


MODEL = "openbmb/VoxCPM2"
REVISION = "7936080b41163874f38610f46f438e2c0757f9fd"
SAMPLE_RATE = 48_000
VOICE = (
    "Penutur asli bahasa Indonesia, perempuan dewasa, warna suara hangat dan jernih. "
    "Bercerita santai seperti mengajak seorang teman memperhatikan sesuatu, artikulasi jelas, "
    "tempo sedang, dengan jeda sesuai tanda baca."
)
REFERENCE_TEXT = (
    "Coba perhatikan cahaya yang jatuh di halaman. "
    "Kalau kita menunggu sebentar, ujung bayangannya pindah sedikit."
)
CACHE = "/model-cache"

app = modal.App("animaker-2d-voice")
volume = modal.Volume.from_name("animaker-2d-audio-models", create_if_missing=True)
cache_image = modal.Image.debian_slim(python_version="3.12").uv_pip_install(
    "huggingface-hub[hf-xet]==0.36.0",
)
gpu_image = (
    modal.Image.debian_slim(python_version="3.12")
    .apt_install("ffmpeg", "libsndfile1")
    .uv_pip_install("torch==2.8.0", "torchaudio==2.8.0",
                    index_url="https://download.pytorch.org/whl/cu128")
    .uv_pip_install("torch==2.8.0", "torchaudio==2.8.0", "torchcodec==0.7.0",
                    "transformers==4.57.6", "voxcpm==2.0.3")
)


@app.function(image=cache_image, cpu=2, memory=2048, timeout=1200,
              min_containers=0, scaledown_window=2, volumes={CACHE: volume})
def fetch_voice():
    from huggingface_hub import snapshot_download

    options = dict(repo_id=MODEL, revision=REVISION, cache_dir=CACHE,
                   allow_patterns=["*.json", "*.pth", "*.safetensors"])
    try:
        path = Path(snapshot_download(**options, local_files_only=True))
    except FileNotFoundError:
        path = None
    if path and all((path / name).is_file() for name in
                    ("config.json", "tokenizer.json", "audiovae.pth", "model.safetensors")):
        return str(path)
    path = snapshot_download(**options)
    volume.commit()
    print("Checkpoint VoxCPM2 tersimpan di Volume.", flush=True)
    return path


@app.function(image=gpu_image, gpu=["L4", "L40S"], cpu=4, memory=16384, timeout=2400,
              min_containers=0, scaledown_window=2, volumes={CACHE: volume})
def synthesize(model_path: str, lines: list[dict], voice: str, reference: bytes | None, seed: int):
    from hashlib import sha256

    import numpy as np
    import soundfile as sf
    import torch
    from voxcpm import VoxCPM

    started = time.perf_counter()
    print(f"Memuat VoxCPM2 di {torch.cuda.get_device_name()}.", flush=True)
    volume.reload()
    model = VoxCPM.from_pretrained(
        model_path, load_denoiser=False, device="cuda", optimize=False,
    )
    if model.tts_model.sample_rate != SAMPLE_RATE:
        raise RuntimeError("Checkpoint VoxCPM2 ini tidak menghasilkan WAV 48 kHz.")

    def encode(samples):
        if samples.size == 0 or not np.isfinite(samples).all():
            raise RuntimeError("VoxCPM2 mengembalikan audio kosong atau tidak valid.")
        output = BytesIO()
        sf.write(output, samples, SAMPLE_RATE, format="WAV", subtype="PCM_16")
        return output.getvalue()

    def generate(text: str, line: str, reference_file: str | None = None):
        line_seed = int.from_bytes(sha256(f"{seed}:{line}".encode()).digest()[:4], "big")
        torch.manual_seed(line_seed)
        return model.generate(
            text=f"({voice}){text}",
            reference_wav_path=reference_file,
            cfg_value=2.0, inference_timesteps=10,
        )

    tracks = {}
    records = []
    with tempfile.TemporaryDirectory() as temporary:
        reference_file = Path(temporary) / "pemantik.wav"
        reference_file.write_bytes(reference or encode(generate(REFERENCE_TEXT, "pemantik")))
        for row in lines:
            track_start = time.perf_counter()
            spoken = row["spoken"]
            name = row["id"]
            samples = generate(spoken, name, str(reference_file))
            tracks[name] = encode(samples)
            record = {"id": name, "duration": round(samples.size / SAMPLE_RATE, 3),
                      "seconds": round(time.perf_counter() - track_start, 2)}
            records.append(record)
            print(record, flush=True)
        reference = reference_file.read_bytes()
    metrics = {
        "model": MODEL, "revision": REVISION, "sampleRate": SAMPLE_RATE,
        "seed": seed, "voice": voice, "referenceSha256": sha256(reference).hexdigest(),
        "gpu": torch.cuda.get_device_name(), "seconds": round(time.perf_counter() - started, 2),
        "peakGiB": round(torch.cuda.max_memory_allocated() / 2**30, 2), "takes": records,
    }
    return tracks, reference, metrics


@app.local_entrypoint()
def main(
    episode: str = "src/episode.json", out: str = "out/voice", lines: str = "",
    reference: str = "", voice: str = VOICE, seed: int = 20261130,
):
    project = json.loads(Path(episode).read_text(encoding="utf-8"))
    selected = {line.strip() for line in lines.split(",")} if lines else set()
    script = [row for row in project["script"] if not selected or row["id"] in selected]
    identifiers = {row["id"] for row in script}
    if (not script or selected - identifiers or len(identifiers) != len(script)
            or any(not re.fullmatch(r"[a-z0-9]+(?:-[a-z0-9]+)*", name) for name in identifiers)):
        raise ValueError("Isi --lines dengan ID baris naskah yang unik, huruf kecil dan angka.")
    reference_bytes = Path(reference).read_bytes() if reference else None
    model_path = fetch_voice.remote()
    print(f"Checkpoint siap. Menunggu GPU untuk {len(script)} baris.", flush=True)
    tracks, reference_bytes, metrics = synthesize.remote(model_path, script, voice, reference_bytes, seed)
    destination = Path(out)
    destination.mkdir(parents=True, exist_ok=True)
    for name, audio in tracks.items():
        (destination / f"{name}.wav").write_bytes(audio)
    (destination / "pemantik.wav").write_bytes(reference_bytes)
    (destination / "voxcpm2.json").write_text(json.dumps(metrics, ensure_ascii=False, indent=2) + "\n",
                                             encoding="utf-8")
    print(f"{len(tracks)} WAV tersimpan di {destination.resolve()}.")
