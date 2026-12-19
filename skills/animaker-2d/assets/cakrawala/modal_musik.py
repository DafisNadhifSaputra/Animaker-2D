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
    cue = {c["id"]: c for c in plan}
    def at(key, u=None):
        c=cue[key]
        return (c["start"]+(c["hit"] if u is None else u*(c["frames"]-1)))/60
    # Motif kamera dan balasan pesan mengikat pembuka dengan penutup.
    def rana(when):
        noise(when-.024,.07,730,4200,.036,-.25)
        wood(when,-.24,.052)
        noise(when+.076,.065,700,4600,.021,-.21)
    def pesan(when):
        hit(when,659.25,.42,.041,.18,"bell",fx)
        hit(when+.126,987.77,.60,.034,.25,"bell",fx)
    rana(at("potret-1",.885))
    pesan(at("ulang-3",.42))
    noise(at("potret-4",0),.45,350,2450,.008,-.27)
    noise(at("pipih-2",.12),1.57,1700,4900,.009,.24)
    noise(at("siapa-4",.04),.74,560,3200,.008,-.32)
    wood(at("senter-1",.056),-.5,.049)
    hit(at("lengkung-4",.33),1750,.67,.040,.15,"bell",fx)
    for k in ["langit-4","atas-2"]:
        hit(at(k),freq(76),.61,.018,-.2,"pluck",fx)
    for start, end, lev in [("potret-1","bekas-2",.0014), ("pipih-1","siapa-1",.0031), ("langit-1","langit-3",.0022), ("ulang-2","ulang-4",.0016)]:
        for o in np.arange(max(0,at(start,0)-.61),at(end,.79),2.56):
            noise(o,3.1,120,1790,lev,-.38)
            noise(o+.39,3.34,205,1420,lev*.64,.42)
    bird(at("pipih-1",0)-.35,1600)
    bird(at("pipih-1",0)-.15,1324)
    # Aksen jatuh dibuat pada benturan. Jangan ikat ke awal kalimat.
    for q, f in enumerate([2038, 1617, 2456]):
        hit(at("kunci-1", .82)+q*.066, f, .23, .037/(1+q),.22,"bell",fx)
    for q in range(6):
        noise(at("kertas-1",.33)+q*.178,.23,1060+120*q,7100,.012,-.28)
    noise(at("kertas-2",.55),.15,320,3200,.023,-.15)
    noise(at("kertas-4",.49),.46,270,2600,.009,.27)
    noise(at("kulit-1",.84),.86,660,3460,.008,-.41)
    for i in range(len(plan)//4):
        rows=plan[i*4:i*4+4]
        t0=rows[0]["start"]/60
        begin=t0+(6.4 if i==0 else .05)
        finish=(rows[-1]["start"]+rows[-1]["frames"])/60
        if i in [3,4,6,9]: finish-=1.32
        if i==14:finish-=6.12
        beat=60/[94,79,103,84,99,92,87,85,90,74,104,97,81,77,91][i]
        for bar, mark in enumerate(np.arange(begin,finish,4*beat)):
            dur=min(4*beat,finish-mark)
            if dur<.35:continue
            ch=grid[(bar+[1,4,2,3,5,6,4,6,5,1,3,2,0,4,1][i])%len(grid)]
            hit(mark,freq(ch[0]-12),min(1.82,dur),.024,0,"bass")
            if i not in (0,4,10):
                for q in (1,2,3):
                    hit(mark+.02*q,freq(ch[q]),dur+.46,.009,(q-2)*.46,"string")
            for z,pos in enumerate(([.04,1.58,2.03,3.46] if i in (2,4,10,11) else [.04,2.53] if bar%3!=2 else [.09])):
                if pos*beat>=dur-.21: continue
                note=ch[paths[i%4][(z+bar*2)%7]]
                hit(mark+pos*beat,freq(note+(12 if z==0 else 0)),min(1.56,dur),.021,.32*z-.41,"pluck" if i not in (1,12,13) else "bell")
    for key in ["potret-2","senter-4","lengkung-2","layar-3","ulang-3"]:
        c=at(key,.54)
        left=max(0,round((c-1.04)*sr))
        stop=min(n,round((c+1.07)*sr))
        music[left:stop]*=np.interp(np.linspace(0,1,stop-left),[0,.22,.76,1],[1,.11,.11,1])[:,None]
    for i,note in enumerate([64,71,76,74,67]):
        hit(n/sr-2.17+i*.202,freq(note),1.91,.042,.33-.18*i,"pluck")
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
