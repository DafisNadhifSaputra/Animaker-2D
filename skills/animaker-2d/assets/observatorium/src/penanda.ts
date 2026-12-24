/** Ubah anotasi kata tiap rekaman menjadi penanda global untuk Remotion.
 * Semua waktu masukan dalam detik. Satu titik nol per bab, tanpa menjumlahkan
 * durasi kata yang dibulatkan satu per satu. Batas akhir tidak termasuk. */
type Kata = {word: string; start: number; end: number}
type Bab = {
  id: string
  transkrip: {duration: number; wavSha256: string; words: Kata[]}
  shaAktual: string
  jedaSesudah: number
}
type Aksi = {id: string; bab: string; kata: number; teks: string; geser?: number}
const normal = (s:string) => s.normalize('NFC').toLowerCase().replace(/^\p{P}+|\p{P}+$/gu,'')
export function penanda(bab: Bab[], aksi: Aksi[], fps=60) {
  if (!Number.isSafeInteger(fps) || fps<1 || !bab.length) throw Error('FPS atau bab tidak sah')
  let durasi=0
  const posisi = new Map<string,{awal:number;akhir:number;kata:number[];teks:string[]}>()
  for (const b of bab) {
    const {duration,words,wavSha256}=b.transkrip
    if (!b.id.trim() || posisi.has(b.id)) throw Error('ID bab kosong atau berulang')
    if (!/^[0-9a-f]{64}$/.test(wavSha256) || wavSha256!==b.shaAktual)
      throw Error('Transkripsi berbeda dari WAV '+b.id)
    if (!Number.isFinite(duration) || duration<=0 || !words.length ||
        !Number.isFinite(b.jedaSesudah) || b.jedaSesudah<0) throw Error('Durasi tidak sah '+b.id)
    const awal=Math.round(durasi*fps)
    const akhir=Math.round((durasi+duration)*fps)
    if (!Number.isSafeInteger(akhir) || akhir<=awal) throw Error('Bab lebih pendek dari satu frame')
    const kata=words.map(({word,start,end},i)=>{
      if (!normal(word) || !Number.isFinite(start) || !Number.isFinite(end) ||
          start<0 || start>=duration || end<start || end>duration ||
          (i>0 && start<words[i-1].start)) throw Error('Periksa kata '+i+' di '+b.id)
      return Math.min(akhir-1,Math.round((durasi+start)*fps))
    })
    posisi.set(b.id,{awal,akhir,kata,teks:words.map(w=>w.word)})
    durasi+=duration+b.jedaSesudah
  }
  if (!Number.isSafeInteger(Math.round(durasi*fps))) throw Error('Durasi melampaui batas')
  const gerak = new Map<string,number>()
  for(const a of aksi) {
    const b=posisi.get(a.bab), geser=a.geser??0
    if (!a.id.trim() || gerak.has(a.id)) throw Error('ID aksi kosong atau berulang')
    if (!b || !Number.isInteger(a.kata) || a.kata<0 || a.kata>=b.kata.length ||
        normal(a.teks)!==normal(b.teks[a.kata])) throw Error('Pemicu berubah '+a.id)
    const f=b.kata[a.kata]+geser
    if(!Number.isSafeInteger(geser) || f<b.awal || f>=b.akhir) throw Error('Aksi di luar bab '+a.id)
    gerak.set(a.id,f)
  }
  return {fps,frames:Math.round(durasi*fps),bab:Object.fromEntries(posisi),aksi:Object.fromEntries(gerak)}
}
