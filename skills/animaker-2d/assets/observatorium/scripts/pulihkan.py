"""Ambil ulang hanya rentang yang belum lengkap tanpa mengulang render."""

import concurrent.futures as cf
import json
import re
import subprocess as sp
import sys
from pathlib import Path

import modal

run = sys.argv[1]
assert re.fullmatch("obs-[a-f0-9]{10}", run)
folder = Path("out") / run
v = modal.Volume.from_name("animaker-2d-output")


def pull(pair):
    x, y = pair
    leaf = f"{x}-{y}.mp4"
    target = folder / leaf
    staged = folder / (leaf + ".tmp")

    def check(file):
        if not file.exists() or not file.stat().st_size:
            return False
        return (
            sp.run(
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
                    str(file),
                ],
                capture_output=True,
            ).stdout.strip()
            == str(y - x).encode()
        )

    if check(target):
        return
    for a in range(3):
        try:
            with staged.open("wb") as f:
                for chunk in v.read_file(f"{run}/{leaf}"):
                    f.write(chunk)
            if not check(staged):
                raise ValueError(leaf)
            if not check(target):
                staged.replace(target)
            print("OK", leaf, flush=True)
            return
        except Exception as err:
            if a == 2:
                raise err


with cf.ThreadPoolExecutor(3) as ex:
    list(ex.map(pull, json.loads((folder / "ranges.json").read_text())))
