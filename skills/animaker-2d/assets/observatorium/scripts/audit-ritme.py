"""Audit mandiri setelah render. Semua data tetap lokal. Memerlukan NumPy, FFmpeg dan ffprobe."""
import argparse, json, subprocess as sp, re
from pathlib import Path
import numpy as np


def ukur(video):
    meta=json.loads(sp.check_output(['ffprobe','-v','error','-show_streams','-of','json',str(video)]))['streams']
    if not any(s['codec_type']=='audio' for s in meta):
        raise ValueError('Ekspor ini belum bersuara')
    # Area perubahan pada jarak satu detik. Tidak bergantung pada 24/30/60 fps.
    raw=sp.check_output(['ffmpeg','-nostdin','-v','error','-xerror','-i',str(video),'-an',
        '-vf','fps=1,scale=160:90:flags=area,format=rgb24','-f','rawvideo','-'])
    im=np.frombuffer(raw,np.uint8).reshape(-1,90,160,3)
    if len(im)<2:raise ValueError('Butuh setidaknya dua sampel gambar berjarak satu detik')
    area=[]
    for a,b in zip(im,im[1:]):
        area.append(float((np.max(np.abs(b.astype(np.int16)-a),axis=2)>24).mean()*100))
    raw=sp.check_output(['ffmpeg','-nostdin','-v','error','-xerror','-i',str(video),'-vn',
        '-ar','16000','-ac','1','-f','s16le','-'])
    y=np.frombuffer(raw,dtype='<i2').astype('f')/32768
    if len(y)<320:raise ValueError('Audio kosong')
    db=10*np.log10(1e-10+(y[:len(y)//320*320].reshape(-1,320)**2).mean(axis=1))
    if db.max()<-65:raise ValueError('Seluruh jalur audio nyaris hening')
    batas=np.percentile(db,90)-22
    return dict(detikAudio=len(y)/16000,luasMedianPersen=float(np.median(area)),
        energiRendahPersen=float((db<batas).mean()*100),
        perubahanPerDetik=[round(x,3) for x in area],
        tinjauMulaiDetik=[i for i in range(len(area)-3) if max(area[i:i+4])<5 and (i==0 or area[i-1]>=5)])


def naskah(teks):
    kata=re.findall(r"[\w'-]+",teks.casefold())
    if not kata:raise ValueError('Naskah kosong')
    penunjuk='coba lihat liat perhatiin perhatikan bayangin bayangkan sekarang'.split()
    return dict(kata=len(kata),pertanyaan=teks.count('?'),penunjuk={x:kata.count(x) for x in penunjuk})


if __name__=='__main__':
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('video',type=Path)
    parser.add_argument('tutur',type=Path)
    parser.add_argument('hasil',type=Path)
    args=parser.parse_args()
    data=ukur(args.video)
    data.update(naskah(args.tutur.read_text(encoding='utf-8-sig')))
    data['kataPerMenit']=round(data['kata']*60/data['detikAudio'],2)
    with args.hasil.open('x',encoding='utf8') as f:
        json.dump(data,f,ensure_ascii=False,indent=2)
    print('Tinjau aksi, jeda, dan pemahaman penonton di',args.hasil)
