"""Skor dan foley orisinal. Seluruh nada berawal dari jam yang sama dengan animasi."""

import json
from pathlib import Path

import modal

app = modal.App("animaker-ruang-suara")
image = (
    modal.Image.debian_slim(python_version="3.12")
    .apt_install("ffmpeg", "libsndfile1")
    .uv_pip_install("numpy==2.2.6", "scipy==1.15.3", "soundfile==0.13.1")
)


@app.function(
    image=image, cpu=3, memory=6144, timeout=900, min_containers=0, scaledown_window=2
)
def master(wav: bytes, plan: list):
    import subprocess as sp
    from io import BytesIO

    import numpy as np
    import soundfile as sf
    from scipy.ndimage import gaussian_filter1d, maximum_filter1d
    from scipy.signal import butter, sosfilt

    rng = np.random.default_rng(7124)
    voice, sr = sf.read(
        BytesIO(wav), dtype="float32", frames=sum(a["frames"] for a in plan) * 800
    )
    assert sr == 48000 and len(voice) == (plan[-1]["start"] + plan[-1]["frames"]) * 800
    n = len(voice)
    music = np.zeros((n, 2), dtype="f")
    fx = np.zeros_like(music)

    def wave(d):
        return np.arange(round(d * sr), dtype="f") / sr

    tau = np.pi * 2

    def add(buf, at, y, vol, pan=0):
        l = round(at * sr)
        r = min(n, l + len(y))
        if l < 0 or r <= l:
            return
        buf[l:r, 0] += vol * (1 - pan) ** 0.5 * y[: r - l]
        buf[l:r, 1] += vol * (1 + pan) ** 0.5 * y[: r - l]

    def hit(at, f, d, vol, pan=0, kind="pluck", dest=music):
        x = wave(d)
        fr = f * (1 + rng.normal(0, 0.0016))
        ph = tau * x * fr
        if kind == "string":
            y = (
                np.sin(ph + 0.035 * np.sin(30 * x))
                + 0.38 * np.sin(1.003 * ph)
                + 0.16 * np.sin(2 * ph)
            ) * np.sin(np.pi * x / d) ** 1.8
        elif kind == "bass":
            y = (
                (np.sin(ph) + 0.22 * np.sin(2 * ph))
                * np.exp(-x * 3 / d)
                * np.minimum(60 * x, 1)
            )
        elif kind == "bell":
            y = (
                (
                    np.sin(ph)
                    + 0.42 * np.sin(2.73 * ph) * np.exp(-x * 18)
                    + 0.17 * np.sin(5.4 * ph)
                )
                * np.exp(-6 * x / d)
                * np.minimum(490 * x, 1)
            )
        else:
            y = (
                (
                    np.sin(ph)
                    + 0.36 * np.sin(2.002 * ph) * np.exp(-7 * x)
                    + 0.22 * np.sin(3.004 * ph) * np.exp(-8 * x)
                    + 0.1 * np.sin(5.1 * ph) * np.exp(-11 * x)
                )
                * np.exp(-5 * x / d)
                * np.minimum(200 * x, 1)
            )
        add(dest, at, y * np.clip((d - x) * 43, 0, 1), vol, pan)

    def noise(at, d, f1, f2, vol, pan=0):
        x = wave(d)
        z = sosfilt(
            butter(2, [f1, f2], btype="bandpass", fs=sr, output="sos"),
            rng.normal(size=len(x)),
        ).astype("f")
        env = np.sin(np.pi * x / d) ** 1.6
        add(fx, at, z * env / max(0.001, z.std()), vol, pan)

    def wood(at, pan=-0.35, vol=0.074):
        hit(at, 317, 0.195, vol, pan, "bell", fx)
        hit(at + 0.018, 147, 0.21, vol * 0.73, pan, "bass", fx)
        noise(at - 0.01, 0.044, 1400, 4700, vol * 0.39, pan)

    def ice(at):
        for k in range(5):
            f = [1832, 1392, 2148, 1566, 1862][k]
            hit(
                at + k * 0.087 + rng.random() * 0.04,
                f,
                0.405,
                0.041 if k == 0 else 0.021,
                0.46,
                "bell",
                fx,
            )
            noise(at + 0.062 * k, 0.036, 2800, 7300, 0.011, 0.46)

    def bubble(at):
        x = wave(0.128)
        add(
            fx,
            at,
            np.sin(tau * (362 * x + 2400 * x * x))
            * np.exp(-31 * x)
            * np.minimum(300 * x, 1),
            0.074,
            0.19,
        )

    def bird(at, f):
        x = wave(0.184)
        add(
            fx,
            at,
            np.sin(tau * (f * x + 3210 * x * x + 21 * np.sin(x * 30)))
            * np.sin(np.pi * x / 0.184) ** 2,
            0.0038,
            -0.5,
        )

    def freq(note):
        return 440 * 2 ** ((note - 69) / 12)

    grid = [
        [50, 57, 60, 64, 67],
        [43, 55, 59, 62, 69],
        [48, 55, 59, 64, 67],
        [45, 52, 55, 60, 64],
        [41, 48, 57, 60, 64],
        [43, 50, 57, 62, 65],
        [40, 47, 55, 59, 62],
        [45, 52, 55, 60, 64],
    ]
    paths = [
        [2, 4, 1, 2, 3, 1, 2],
        [4, 3, 2, 0, 1, 2, 3],
        [3, 4, 1, 0, 3, 4, 2],
        [3, 2, 4, 1, 2, 4, 1],
    ]
    events = {a["id"]: (a["start"] + a["hit"]) / 60 for a in plan}
    noise(0.086, 1.3, 160, 809, 0.002, 0.16)
    for at in [1.24, 1.49, 12.68]:
        bird(at, 1490 + rng.random() * 260)
    for ix in range(0, len(plan), 4):
        group = plan[ix : ix + 4]
        q = group[0]
        name = q["id"].rsplit("-", 1)[0]
        a = q["start"] / 60
        b = (group[-1]["start"] + group[-1]["frames"]) / 60
        arc = ix // 4
        dark = name in ("malam", "gerhana", "bintang", "pelaut", "curiga", "ragu")
        sea = name in ("bintang", "pulang", "tidore", "kota", "jarak", "sumur")
        beat = (
            60
            / (
                [
                    97,
                    94,
                    108,
                    91,
                    86,
                    73,
                    75,
                    96,
                    72,
                    81,
                    106,
                    91,
                    85,
                    74,
                    108,
                    94,
                    80,
                    82,
                    104,
                    92,
                    96,
                    74,
                    86,
                    109,
                    91,
                    97,
                    84,
                ][arc % 27]
            )
        )
        start = a + (6.52 if not ix else 0.34 if dark else 0.03)
        for bar in range(24):
            origin = start + 4 * beat * bar
            if origin >= b - 1.04 or (
                name in ("curiga", "ruas", "datar") and origin >= b - 7.4
            ):
                break
            chord = grid[(arc * 3 + bar + (3 if dark else 0)) % len(grid)]
            for z in (1, 2, 3):
                hit(
                    origin + 0.017 * z,
                    freq(chord[z]),
                    min(beat * 5.65, b - origin + 0.7),
                    0.014 if dark else 0.009,
                    (z - 2) * 0.53,
                    "string",
                )
            hit(origin, freq(chord[0] - 12), beat * 2.48, 0.039, 0, "bass")
            if bar % 4 != 2:
                for j, d in enumerate(
                    ([0.08, 1.55, 2.12, 3.51] if not dark else [0.05, 2.68])
                ):
                    at = origin + beat * d + rng.normal(0, 0.012)
                    if at > b - 0.76:
                        continue
                    note = chord[paths[arc % 4][(j + bar * 2) % 7]] + (
                        12 if j != 2 else 0
                    )
                    hit(
                        at,
                        freq(note),
                        beat * (2.98 if dark else 1.65),
                        (0.018 + 0.007 * float(j == 0)) * (0.87 if dark else 1),
                        -0.43 + 0.24 * j,
                        "bell" if dark else "pluck",
                    )
            # Untuk pelayaran, tibanya senar kedua dijawab nada rendah yang lebih panjang.
            if sea and bar % 2 == 0:
                for d, ix2 in ((0.05, 1), (1.65, 2), (3.12, 3)):
                    tone = origin + beat * d
                    if tone < b - 0.8:
                        hit(
                            tone,
                            freq(chord[ix2]),
                            min(2.56 * beat, b - tone + 0.22),
                            0.015,
                            0.24,
                            "string",
                        )
            if not dark and bar % 4 in (1, 2, 3):
                for j in range(4):
                    noise(
                        origin + (j + 0.51) * beat,
                        0.089,
                        4900,
                        9500,
                        0.0035,
                        (-1) ** j * 0.32,
                    )
                    if j % 2:
                        hit(origin + j * beat, 178, 0.22, 0.016, 0.26, "bell")
        if sea:
            for t in np.arange(a, b, 3):
                noise(t, 3.88, 110, 1180, 0.0020, -0.32)
                noise(t + 0.18, 3.7, 280, 1570, 0.00124, 0.38)
        if name in ("pontianak", "kota", "sumur"):
            for t in np.arange(a + 1.18, b, 11.48):
                bird(t, 1833)
                bird(t + 0.232, 1456)
        # Bunyi hanya mengikuti aksi yang terlihat atau lingkungan yang sedang dimasuki.
        if name == "pulang":
            noise(a - 0.12, 0.96, 120, 1600, 0.0035)
        if name in ("lapak", "warung", "pesan", "pontianak", "penutup"):
            for point in np.arange(a, b, 4.8):
                noise(point - 0.8, 6.12, 130, 1300, 0.00085, 0.28)
        for j, cue in enumerate(group):
            id = cue["id"]
            at = events[id]
            t = cue["start"] / 60
            if id == "warung-2":
                noise(at - 0.21, 0.47, 1800, 7200, 0.017, -0.21)
                noise(at - 0.12, 0.19, 461, 1510, 0.025, -0.21)
            if id == "warung-3":
                wood(at, 0.38, 0.076)
                ice(at + 0.014)
            if id in ("lapak-1", "lapak-2"):
                # Hentakan mengikuti jarak tempuh dan kontak telapak pada layar.
                for nstep in range(1, 17):
                    lo, hi = 0., 2.
                    for _ in range(22):
                        z = (lo + hi) / 2
                        p = max(0., min(1., (z - 1.54) / .46))
                        dx = 316*z + 17*np.sin(np.pi*z/2) - 18*p*p*(3-2*p)
                        if dx < nstep * 29 * 1.36:
                            lo = z
                        else:
                            hi = z
                    if not j <= z < j+1:
                        continue
                    noise(
                        t + (z-j)*(cue["frames"]-1)/60,
                        0.105,
                        94,
                        1270,
                        (0.017 if j else 0.007) * (1.0 if nstep % 2 else 0.84),
                        -0.38 + 0.04*nstep,
                    )
            if id == "pesan-1":
                wood(at, 0.1, 0.038)
                noise(at - 0.01, 0.08, 2000, 6100, 0.035, 0.1)
            if id == "kota-2":
                noise(t, 0.89, 154, 340, 0.012, -0.17)
                land = t + 0.62 * (cue["frames"] - 1) / 60
                wood(land, -0.23, 0.078)
                wood(land + 0.122, -0.19, 0.034)
            if id == "pontianak-1":
                ice(at)
            elif id in ("pesan-3", "penutup-4"):
                bubble(at)
            elif id in ("tanah-3", "jejak-1", "jiplak-1", "ragu-1"):
                noise(at - 0.28, 0.47, 1320, 6100, 0.023, -0.36)
                noise(at - 0.09, 0.24, 534, 1705, 0.017, 0.46)
            elif id in ("curiga-2", "sumur-2", "koin-2", "tidore-1"):
                wood(at)
            elif id in (
                "jejak-4",
                "sumur-3",
                "kota-3",
                "tegak-2",
                "jiplak-2",
                "hasil-2",
                "hasil-3",
                "pontianak-2",
                "tidore-3",
            ):
                for l, note in enumerate([69, 76]):
                    hit(
                        at - 0.055 + l * 0.116, freq(note), 1.1, 0.032, 0.25, "bell", fx
                    )
            span = cue["frames"] / 60
            if id == "malam-1":
                wood(t + 0.209 * span, -0.42, 0.061)
                noise(t + 0.216 * span, 0.034, 1900, 5700, 0.036, -0.42)
            if id == "lampu-1":
                wood(t + 0.066 * span, -0.25, 0.041)
                wood(t + 0.32 * span, -0.29, 0.071)
                wood(at, 0.23, 0.065)
            if id == "lampu-3":
                for j in range(2):
                    noise(
                        t + span * (0.14 + 0.26 * j),
                        0.53,
                        490,
                        2350,
                        0.009,
                        -0.39 + 0.61 * j,
                    )
            if id == "lampu-4":
                for j in (0, 1):
                    noise(t + span * (0.53 + 0.27 * j), 0.41, 180, 1100, 0.009, -0.13)
            if id == "pontianak-2":
                for j in range(6):
                    hit(
                        t + span * (0.31 + 0.065 * j),
                        1178 + 97 * (j % 2),
                        0.064,
                        0.023,
                        0.48,
                        "bell",
                        fx,
                    )
            if id in ("lapak-4", "pelaut-4"):
                for j, f in enumerate((620, 824, 931)):
                    hit(at + j * 0.112, f, 0.17, 0.021, 0.16, "pluck", fx)
            if id == "pesan-1":
                noise(t + 0.54 * span, 0.49, 470, 1930, 0.013, 0.36)
            if id == "penutup-2":
                noise(t + 0.14 * span, 0.64, 720, 3120, 0.012, 0.43)
            if id == "tegak-1":
                wood(t + 0.58 * span, -0.1, 0.039)
                wood(t + 0.76 * span, 0.09, 0.042)
            if id == "pesan-3":
                noise(t + 0.72 * span, 0.76, 1370, 5810, 0.006, 0.46)
            if id == "jiplak-3":
                for f, moment in [(587, 0.53), (880, 0.887)]:
                    hit(t + moment * span, f, 0.42, 0.021, 0.1, "pluck", fx)
            if id == "jiplak-1":
                noise(t + 0.18 * span, 0.84, 1800, 4600, 0.007, 0.25)
            if id == "jiplak-4":
                wood(at, 0.21, 0.037)
            if id == "ruas-2":
                noise(t + 0.38 * span, 1.08, 620, 3700, 0.0025, 0.06)
            if id == "ruas-3":
                for step in range(5):
                    hit(
                        at + (step + 1) * 0.114,
                        799 + step * 93,
                        0.096,
                        0.014,
                        -0.42 + 0.09 * step,
                        "pluck",
                        fx,
                    )
            if id in ("kota-4", "gerhana-3", "curiga-1"):
                for s in range(7):
                    wood(t + 0.3 + s * 0.42, -0.35 + s * 0.09, 0.02)
            if id in ("ruas-4", "stadia-2"):
                for l in range(10):
                    hit(
                        t + (0.1 + l * 0.062) * cue["frames"] / 60,
                        386 + l * 36,
                        0.126,
                        0.026,
                        -0.35 + 0.07 * l,
                        "bell",
                        fx,
                    )
    # Dua nada yang terdengar ketika mencari garis tinta kembali saat dua
    # kota dibandingkan. Bunyikan ekornya sesudah pertanyaan penutup.
    index = {q["id"]: q["start"] / 60 for q in plan}
    for nama, offset, notes in [
        ("warung-1", 2.88, (62,69)),
        ("pesan-3", -0.24, (62,69,71)),
        ("jejak-4", -0.33, (62,69)),
        ("pontianak-1", -0.22, (62,69)),
    ]:
        if nama not in index:
            continue
        for i, note in enumerate(notes):
            hit(index[nama]+offset+i*.20, freq(note), .91, .036 if i==0 else .028, -.22+i*.25, "pluck")
    # Suara lokasi mendahului potongan gambar. Tidak menutup nama kota.
    for nama, arah in [("kota-1",-.3),("pulang-1",.21),("bintang-2",-.18)]:
        if nama in index:
            noise(index[nama]-.49,1.63,146,1090,.0038,arah)
    if "kota-1" in index:
        bird(index["kota-1"]-.33,1412)
    # Lelehkan nada menjelang tebakan. Musik kembali sesudah bunyi sakelar.
    index = {q["id"]: q["start"] / 60 for q in plan}
    for first, following in [
        ("warung-2", "warung-3"),
        ("malam-4", "gerhana-1"),
        ("curiga-4", "lampu-1"),
        ("tegak-2", "tegak-3"),
        ("hasil-4", "pulang-1"),
        ("ruas-3", "ruas-4"),
        ("pulang-1", "pulang-2"),
    ]:
        if first not in index or following not in index:
            continue
        c = index[following]
        a = max(0, round((c - 1.91) * sr))
        b = min(n, round((c + 0.46) * sr))
        if b > a:
            music[a:b] *= np.interp(
                np.arange(b - a),
                np.array([0, 0.24, 0.79, 1]) * (b - a),
                [1, 0.14, 0.14, 1],
            )[:, None]
    for i, note in enumerate([55, 62, 64, 71, 67]):
        hit(n / sr - 2.34 + i * 0.192, freq(note), 1.9, 0.043, 0.38 - i * 0.19, "pluck")
    # Alur kendali 10 ms. Naik-turunkan musik secara lembut dengan antisipasi napas.
    energy = np.sqrt(
        (np.pad(voice, (0, (-n) % 480)).reshape(-1, 480) ** 2).mean(axis=1)
    )
    duck = 1 - 0.51 * gaussian_filter1d(
        maximum_filter1d(np.clip(energy / 0.038, 0, 1), size=22), sigma=11
    )
    music *= np.repeat(duck, 480)[:n, None]
    fx *= np.repeat(0.52 + 0.48 * duck, 480)[:n, None]
    y = music + fx + voice[:, None]
    y[-sr:] *= np.linspace(1, 0, sr)[:, None]
    sf.write("/tmp/raw.wav", y, sr, subtype="FLOAT")
    settings = "loudnorm=I=-15.4:TP=-1.6:LRA=9"
    first = sp.run(
        [
            "ffmpeg",
            "-nostdin",
            "-i",
            "/tmp/raw.wav",
            "-af",
            settings + ":print_format=json",
            "-f",
            "null",
            "-",
        ],
        capture_output=True,
        check=True,
    )
    stat = json.loads(
        first.stderr.decode().split("[Parsed_loudnorm_")[-1].split("]", 1)[1].strip()
    )
    measured = ":".join(
        [
            "measured_I=" + stat["input_i"],
            "measured_LRA=" + stat["input_lra"],
            "measured_TP=" + stat["input_tp"],
            "measured_thresh=" + stat["input_thresh"],
            "offset=" + stat["target_offset"],
        ]
    )
    sp.run(
        [
            "ffmpeg",
            "-nostdin",
            "-y",
            "-v",
            "error",
            "-i",
            "/tmp/raw.wav",
            "-af",
            settings
            + ":"
            + measured
            + ":linear=true,aformat=sample_rates=48000:channel_layouts=stereo,apad,atrim=end_sample="
            + str(n),
            "-ar",
            "48000",
            "-c:a",
            "aac",
            "-b:a",
            "320k",
            "/tmp/mix.m4a",
        ],
        check=True,
    )
    end = sp.run(
        [
            "ffmpeg",
            "-nostdin",
            "-i",
            "/tmp/mix.m4a",
            "-af",
            settings + ":print_format=json",
            "-f",
            "null",
            "-",
        ],
        check=True,
        capture_output=True,
    )
    after = json.loads(
        end.stderr.decode().split("[Parsed_loudnorm_")[-1].split("]", 1)[1].strip()
    )
    return Path("/tmp/mix.m4a").read_bytes(), after


@app.local_entrypoint()
def main():
    plan = json.loads(Path("src/waktu.json").read_text(encoding="utf-8-sig"))
    import subprocess

    subprocess.run(
        ["ffmpeg", "-v", "error", "-y", "-i", "out/bersih.wav", "out/bersih.flac"],
        check=True,
    )
    audio = Path("out/bersih.flac").read_bytes()
    file, stats = master.remote(audio, plan)
    Path("out/mix.m4a").write_bytes(file)
    Path("out/audio.json").write_text(json.dumps(stats, indent=2))
    print("AAC", stats)
