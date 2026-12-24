"""Pasang pilihan narator hanya pada salinan kerja di luar Git."""
from pathlib import Path
import json, os, sys
def pasang(src, folder):
    src,folder=src.resolve(),folder.resolve()
    for p in (folder,src.parent):
        if any((q/'.git').exists() for q in (p,*p.parents)):
            raise ValueError("Gunakan folder privat di luar Git")
    cfg=folder/'suara-studio.json'
    if cfg.is_symlink() or (folder/'out/studio/studio.json').exists():
        raise ValueError("Pilih salinan baru tanpa sesi suara")
    r=json.loads(src.read_text(encoding='utf-8-sig'))
    old=json.loads(cfg.read_text(encoding='utf-8-sig'))
    if r.get('model')!='gemini-3.8-flash-tts' or not isinstance(r.get('voice'),str) or not r['voice'].strip() or not isinstance(r.get('style'),str):
        raise ValueError('Model, suara, atau gaya tidak sah')
    old.update({k:r[k] for k in ('model','voice','style')})
    tmp=cfg.with_suffix('.tmp')
    with tmp.open('x',encoding='utf8') as f:
        json.dump(old,f,ensure_ascii=False,indent=2)
    os.replace(tmp,cfg)
if __name__=='__main__':
    if len(sys.argv)!=2: raise SystemExit('python scripts/profil.py /lokasi/profil.json')
    pasang(Path(sys.argv[1]),Path.cwd())
