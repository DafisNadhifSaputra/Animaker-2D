"""Siapkan pengambilan suara beruntun melalui Generate Speech. Semua langkah di sini luring."""

from pathlib import Path
import json, hashlib, subprocess, argparse, re, wave


def baca(path):
    return json.loads(Path(path).read_text(encoding="utf-8-sig"))


def simpan(path, obj):
    Path(path).write_text(
        json.dumps(obj, ensure_ascii=False, indent=2) + "\n", encoding="utf8"
    )


def sha(data):
    return hashlib.sha256(data).hexdigest()


def sesi():
    cfg = baca("suara-studio.json")
    if (
        cfg["model"] != "gemini-3.8-flash-tts"
        or not cfg["voice"].strip()
        or not isinstance(cfg.get("style"), str)
    ):
        raise ValueError("Pilih satu model, suara dan arahan baca")
    n = baca("naskah.json")["script"]
    bab = baca("paragraf.json")["script"]
    from itertools import groupby
    groups = [list(g) for _, g in groupby(n, key=lambda r: r["id"].split("-")[0])]
    if len(groups) != len(bab) or not bab:
        raise ValueError("Urutan bab dan naskah tidak sama")
    blok = []
    group = []
    for i, b in enumerate(bab):
        key = b["id"]
        rows = groups[i]
        if (
            not re.fullmatch("[a-z0-9]+", key)
            or [r["id"] for r in rows] != [key + "-" + str(j) for j in range(1, len(rows)+1)]
            or b["spoken"] != " ".join(r["spoken"] for r in rows)
        ):
            raise ValueError("Periksa naskah " + key)
        group.append(b)
        if key in cfg["batas"]:
            blok.append(
                dict(
                    id="sesi" + str(len(blok) + 1).zfill(2),
                    bab=[r["id"] for r in group],
                    spoken=" ".join(r["spoken"] for r in group),
                )
            )
            group = []
    if (
        group
        or cfg["batas"] != [a["bab"][-1] for a in blok]
        or len(set(b["id"] for b in bab)) != len(bab)
    ):
        raise ValueError(
            "Sesuaikan batas rekaman dengan urutan bab, termasuk bab terakhir"
        )
    return cfg, blok


def siapkan(out):
    cfg, rows = sesi()
    out.mkdir(parents=True, exist_ok=True)
    data = dict(**cfg, script=rows)
    if (out / "studio.json").exists() and baca(out / "studio.json") != data:
        raise ValueError("Naskah atau profil berganti. Buat folder proyek baru")
    simpan(out / "studio.json", data)
    (out / "arahan.txt").write_text(cfg["style"], encoding="utf8")
    for row in rows:
        (out / (row["id"] + ".txt")).write_text(row["spoken"], encoding="utf8")
        print(row["id"], len(row["spoken"]), "karakter", ", ".join(row["bab"]))
    (out / "baca.txt").write_text(
        "\n\n".join(row["id"] + " | " + row["spoken"] + " | selesai" for row in rows),
        encoding="utf-8-sig",
    )


def impor(out, source):
    cfg, rows = sesi()
    if baca(out / "studio.json") != dict(**cfg, script=rows):
        raise ValueError("Naskah atau profil berbeda dari paket studio")
    files = [source / (row["id"] + ".wav") for row in rows]
    if len({sha(p.read_bytes()) for p in files}) != len(files):
        raise ValueError("Ada rekaman ganda")
    for row, p in zip(rows, files):
        dst = out / p.name
        with wave.open(str(p)) as f:
            durasi = f.getnframes() / f.getframerate()
            if not 0.5 < len(row["spoken"].split()) / durasi < 5:
                raise ValueError("Periksa durasi " + p.name)
        if dst.exists():
            raise ValueError("Folder sudah berisi " + p.name)
    for row, p in zip(rows, files):
        subprocess.run(
            [
                "ffmpeg",
                "-nostdin",
                "-loglevel",
                "error",
                "-n",
                "-i",
                str(p),
                "-ar",
                "48000",
                "-ac",
                "1",
                "-c:a",
                "pcm_s16le",
                str(out / p.name),
            ],
            check=True,
        )
    simpan(out / "sumber.json", {p.name: sha(p.read_bytes()) for p in files})


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--impor", type=Path)
    args = parser.parse_args()
    out = Path("out/studio")
    if args.impor:
        impor(out, args.impor)
    else:
        siapkan(out)
