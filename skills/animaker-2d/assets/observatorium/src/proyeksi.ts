/** Ukur batas siluet ortografis sebuah cakram silinder dari sisi dan mukanya. */
export function proyeksiCakram(radius: number, tebal: number, sudut: number) {
  if (![radius, tebal, sudut].every(Number.isFinite) || radius <= 0 || tebal < 0) {
    throw new RangeError('Radius, tebal, atau sudut cakram tidak sah')
  }
  const muka = Math.abs(Math.cos(sudut))
  const sisi = tebal * Math.abs(Math.sin(sudut)) / 2
  return {muka, sisi, setengahLebar: radius * muka + sisi, setengahTinggi: radius}
}

/** Pilih koordinat benda berdasarkan saat perpindahan penopangnya. */
export function kontakBenda<T>(frame: number, kontak: number, diTempat: T, dibawa: T): T {
  return frame >= kontak ? dibawa : diTempat
}
