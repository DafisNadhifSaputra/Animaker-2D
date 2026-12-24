"""Panel auditori Dialog-DCN-1 dan pengukuran F0 dari rekaman narator."""
import argparse
import json
from pathlib import Path
from time import perf_counter

import librosa
import numpy as np
import torch
from dialog_dcn import Message, Question, load_audio
from dialog_dcn.hf import HFModel
import soundfile as sf

MODEL = "PolyAI/Dialog-DCN-1-1.7B"
RATE = 16000
QUESTION = [
    ("tempo", "Is the Indonesian speaker talking too fast to follow comfortably?",
     ["Too fast", "Comfortably paced"]),
    ("keluwesan", "Does the Indonesian delivery sound conversational or mechanically flat?",
     ["Conversational", "Mechanically flat"]),
    ("potongan", "Do you hear an abrupt cutoff or noticeable synthetic speech glitch?",
     ["Clearly audible", "None clearly audible"]),
]


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("directory", type=Path)
    parser.add_argument("--join", type=float, action="append", default=[],
                        help="Waktu sambungan antarsesi dalam detik. Boleh diulang.")
    args = parser.parse_args()
    root = args.directory
    raw, sr = sf.read(root / "narasi.flac", dtype="float32")
    mix, msr = sf.read(root / "campuran.flac", dtype="float32")
    if (sr, msr) != (RATE, RATE) or raw.ndim != 1 or mix.ndim != 1:
        raise ValueError("Perlu dua FLAC mono 16 kHz")
    if abs(len(raw) - len(mix)) > RATE // 60:
        raise ValueError("Rekaman dan campuran berbeda durasi")
    if not torch.cuda.is_available():
        raise RuntimeError("Dialog DCN memerlukan GPU untuk audit Colab ini")
    start = perf_counter()
    ampere_or_newer = torch.cuda.get_device_capability()[0] >= 8
    dtype = torch.bfloat16 if ampere_or_newer else torch.float16
    model = HFModel(MODEL, dtype=dtype)
    if not ampere_or_newer:
        # T4 memakai FP16 untuk model. Head tetap menghitung logit dalam FP32.
        head = model.model.get_output_embeddings()
        weight = head.weight.detach().float()
        bias = head.bias.detach().float() if head.bias is not None else None
        head.forward = lambda x: torch.nn.functional.linear(x[:, -1:].float(), weight, bias)
    print(torch.cuda.get_device_name(), str(dtype), flush=True)
    tmp = root / "jendela.wav"
    count = len(raw)
    windows = []
    for i, idx in enumerate(range(0, count, 12*RATE)):
        lo = max(0, idx - RATE)
        hi = min(idx+13*RATE, count)
        piece = raw[lo:hi]
        sf.write(tmp, piece, RATE)
        messages = [Message("user", audio=load_audio(str(tmp)))]
        # Balik urutan pada separuh interval untuk mengurangi bias posisi jawaban.
        predictions = {
            key: model.ask(messages, Question(prompt, options if i%2==0 else options[::-1]))
            for key, prompt, options in QUESTION
        }
        f0, voiced, prob = librosa.pyin(piece, fmin=65, fmax=470, sr=RATE, frame_length=1024)
        v = f0[voiced & np.isfinite(f0) & (prob >= .55)]
        row = dict(awal=round(lo/RATE, 4), akhir=round(hi/RATE, 4), prediksi=predictions,
                   f0Hz=[round(float(p), 1) for p in np.percentile(v,[10,50,90])] if len(v) else None)
        windows.append(row)
        print(json.dumps(row),flush=True)
    joins = []
    for number, center in enumerate(args.join):
        if not 0 < center < len(mix) / RATE:
            raise ValueError("Waktu sambungan di luar rekaman")
        lo = max(0, round(RATE * (center - 3.7)))
        hi = min(len(mix), round(RATE * (center + 3.7)))
        chosen = mix[lo:hi]
        sf.write(tmp,chosen,RATE)
        audio = [Message("user",audio=load_audio(str(tmp)))]
        question = Question("Do the two sides of this transition sound like the same speaker?",
                            ["Same speaker","Different speakers"] if number==0 else ["Different speakers","Same speaker"])
        mask = Question("Is the narration intelligible over the background sound?",
                        ["Clear foreground speech","Masked speech"])
        joins.append(dict(detik=center, suara=model.ask(audio,question), kejernihan=model.ask(audio,mask)))
    result = dict(model=MODEL, gpu=torch.cuda.get_device_name(),
                  tensorPeakBytes=torch.cuda.max_memory_allocated(), detikProses=round(perf_counter()-start,1),
                  jendela=windows, sambungan=joins)
    path = root / "dialog-dcn.json"
    path.write_text(json.dumps(result,ensure_ascii=False,indent=2),encoding="utf8")
    print("Audit tersimpan", flush=True)


if __name__=="__main__":
    main()
