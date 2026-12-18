"""Selaraskan kata pada naskah tutur dan bandingkan dengan transkripsi bebas."""

import json
import re
import shutil
import subprocess
import time
import wave
from hashlib import file_digest
from io import BytesIO
from pathlib import Path
from urllib.request import urlopen

import modal

SHA256 = "aff26ae408abcba5fbf8813c21e62b0941638c5f6eebfb145be0c9839262a19a"
CHECKPOINT = "large-v3-turbo.pt"
MODEL_CACHE = Path("/model-cache/whisper")
FPS = 60

app = modal.App("animaker-2d-alignment")
volume = modal.Volume.from_name("animaker-2d-audio-models", create_if_missing=True)
volumes = {"/model-cache": volume}
cpu_image = modal.Image.debian_slim(python_version="3.12")
gpu_image = (
    cpu_image.apt_install("ffmpeg", "libsndfile1")
    .uv_pip_install(
        "torch==2.8.0",
        "torchaudio==2.8.0",
        index_url="https://download.pytorch.org/whl/cu128",
    )
    .uv_pip_install(
        "torch==2.8.0",
        "torchaudio==2.8.0",
        "torchcodec==0.7.0",
        "openai-whisper==20250625",
        "stable-ts==2.19.1",
    )
)


@app.function(
    image=cpu_image,
    cpu=2,
    memory=2048,
    timeout=1200,
    min_containers=0,
    scaledown_window=2,
    volumes=volumes,
)
def fetch_checkpoint():
    MODEL_CACHE.mkdir(parents=True, exist_ok=True)
    checkpoint = MODEL_CACHE / CHECKPOINT
    if checkpoint.is_file():
        with checkpoint.open("rb") as saved:
            if file_digest(saved, "sha256").hexdigest() == SHA256:
                return
    url = (
        f"https://openaipublic.azureedge.net/main/whisper/models/{SHA256}/{CHECKPOINT}"
    )
    temporary = checkpoint.with_suffix(".part")
    with urlopen(url, timeout=90) as response, temporary.open("wb") as handle:
        shutil.copyfileobj(response, handle, length=2**20)
    with temporary.open("rb") as saved:
        if file_digest(saved, "sha256").hexdigest() != SHA256:
            temporary.unlink()
            raise RuntimeError("Checksum Whisper large-v3-turbo tidak cocok.")
    temporary.replace(checkpoint)
    volume.commit()


@app.function(
    image=gpu_image,
    gpu=["L4", "L40S"],
    cpu=4,
    memory=16384,
    timeout=1800,
    min_containers=0,
    scaledown_window=2,
    volumes=volumes,
)
def align(tracks: list[dict], language: str):
    import numpy as np
    import stable_whisper
    import torch
    import whisper

    started = time.perf_counter()
    volume.reload()
    model = stable_whisper.load_model(
        "turbo", device="cuda", download_root=str(MODEL_CACHE)
    )
    rows = []

    def timed_words(result):
        return (
            [word for segment in result.segments for word in segment.words]
            if result is not None
            else []
        )

    for track in tracks:
        decoded = subprocess.run(
            [
                "ffmpeg",
                "-loglevel",
                "error",
                "-i",
                "pipe:0",
                "-ar",
                "16000",
                "-ac",
                "1",
                "-f",
                "f32le",
                "pipe:1",
            ],
            input=track["wav"],
            capture_output=True,
            check=True,
        )
        samples = np.frombuffer(decoded.stdout, dtype="<f4").copy()
        options = {"language": language, "regroup": False, "verbose": None}
        recognized = whisper.transcribe(
            model,
            samples,
            language=language,
            temperature=0.0,
            condition_on_previous_text=False,
            word_timestamps=True,
            verbose=None,
        )
        # Jangan meminta satu lintasan DTW untuk beberapa menit. Kenali batas
        # ucapan dulu, lalu paksa penyejajaran hanya di rentang pendek.
        import difflib
        from types import SimpleNamespace

        def norm(t):
            return re.sub("[^a-z0-9]", "", t.lower())

        source = track["spoken"].split()
        heard = [w for seg in recognized["segments"] for w in seg["words"]]
        match = difflib.SequenceMatcher(
            None,
            list(map(norm, source)),
            [norm(w["word"]) for w in heard],
            autojunk=False,
        )
        index = {
            a + d: b + d for a, b, n in match.get_matching_blocks() for d in range(n)
        }
        edges = [(0, 0)]
        for j in sorted(index):
            if not j or not source[j - 1].endswith((".", "!", "?")):
                continue
            idx = index[j]
            if idx == 0:
                continue
            t = int((heard[idx - 1]["end"] + heard[idx]["start"]) * 8000)
            if t - edges[-1][1] < 12 * 16000 or len(samples) - t < 4 * 16000:
                continue
            # Titik potong ini hanya untuk analisis. Berkas audio tetap utuh.
            edges.append((j, t))
        edges.append((len(source), len(samples)))
        aligned = []
        for (j, lo), (k, hi) in zip(edges, edges[1:]):
            span = " ".join(source[j:k])
            part = samples[lo:hi]
            candidates = []
            for silence in (True, False):
                raw = timed_words(
                    model.align(part, span, suppress_silence=silence, **options)
                )
                if norm("".join(w.word for w in raw)) != norm(span):
                    continue
                bad = sum(w.end <= w.start for w in raw)
                candidates.append((bad, raw))
                if not bad:
                    break
            if not candidates:
                raise ValueError(
                    f"Periksa teks di {track['id']} sekitar detik {lo / 16000}"
                )
            for w in min(candidates, key=lambda p: p[0])[1]:
                aligned.append(
                    SimpleNamespace(
                        word=w.word,
                        start=lo / 16000 + w.start,
                        end=lo / 16000 + w.end,
                        probability=w.probability,
                    )
                )
        collapsed = sum(int(w.end <= w.start) for w in aligned)
        offset = track["offset"]
        words = [
            {
                "word": word.word,
                "start": round(float(offset + word.start), 3),
                "end": round(float(offset + word.end), 3),
                "probability": float(word.probability)
                if word.probability is not None
                else None,
            }
            for word in aligned
        ]
        rows.append(
            {
                "id": track["id"],
                "spoken": track["spoken"],
                "asr": recognized["text"].strip(),
                "heard": [
                    dict(word=w["word"], start=w["start"], end=w["end"]) for w in heard
                ],
                "offset": offset,
                "duration": round(samples.size / 16000, 3),
                "words": words,
                "collapsedWords": collapsed,
            }
        )
        print(f"{track['id']}: {len(words)} kata selaras", flush=True)
    return {
        "model": "Whisper large-v3-turbo",
        "checkpointSha256": SHA256,
        "aligner": "stable-ts 2.19.1",
        "language": language,
        "seconds": round(time.perf_counter() - started, 2),
        "gpu": torch.cuda.get_device_name(),
        "peakGiB": round(torch.cuda.max_memory_allocated() / 2**30, 2),
        "lines": rows,
    }


def read_tracks(project, takes, wav):
    script = {row["id"]: row["spoken"] for row in project["script"]}
    if takes:
        tracks = []
        for name, spoken in script.items():
            if not re.fullmatch(r"[a-z0-9]+(?:-[a-z0-9]+)*", name):
                raise ValueError(f"ID WAV tidak valid: {name}")
            file = Path(takes) / f"{name}.wav"
            if file.is_file():
                tracks.append(
                    {
                        "id": name,
                        "spoken": spoken,
                        "wav": subprocess.check_output(
                            [
                                "ffmpeg",
                                "-v",
                                "error",
                                "-i",
                                str(file),
                                "-ar",
                                "16000",
                                "-ac",
                                "1",
                                "-f",
                                "flac",
                                "-",
                            ]
                        ),
                        "offset": 0,
                    }
                )
        if tracks:
            return tracks
        raise ValueError("Tidak ada WAV yang cocok dengan naskah di folder --takes.")

    tracks = []
    with wave.open(wav, "rb") as source:
        for cue in project["cues"]:
            start = round(cue["start"] * source.getframerate() / FPS)
            end = round(cue["end"] * source.getframerate() / FPS)
            source.setpos(start)
            encoded = BytesIO()
            with wave.open(encoded, "wb") as target:
                target.setparams(source.getparams())
                target.writeframes(source.readframes(end - start))
            name = cue["line"]
            tracks.append(
                {
                    "id": name,
                    "spoken": script[name],
                    "wav": encoded.getvalue(),
                    "offset": cue["start"] / FPS,
                }
            )
    return tracks


@app.local_entrypoint()
def main(
    episode: str = "paragraf.json",
    wav: str = "",
    takes: str = "out/babak",
    out: str = "out/ucapan.json",
    language: str = "id",
):
    project_path = Path(episode)
    project = json.loads(project_path.read_text(encoding="utf-8"))
    voice = wav or str(
        project_path.resolve().parent.parent
        / "public"
        / project.get("voice", "narasi.wav")
    )
    tracks = read_tracks(project, takes, voice)
    import hashlib

    fingerprints = (
        {
            track["id"]: hashlib.sha256(
                (Path(takes) / (track["id"] + ".wav")).read_bytes()
            ).hexdigest()
            for track in tracks
        }
        if takes
        else {}
    )
    fetch_checkpoint.remote()
    report = align.remote(tracks, language)
    for line in report["lines"]:
        if takes:
            line["wavSha256"] = fingerprints[line["id"]]
    destination = Path(out)
    destination.parent.mkdir(parents=True, exist_ok=True)
    destination.write_text(
        json.dumps(report, indent=2, ensure_ascii=False) + "\n", encoding="utf-8"
    )
    print(f"Hasil forced alignment dan transkripsi: {destination.resolve()}")
