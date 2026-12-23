export const AWAL = { adzan: { Subuh: true, Dzuhur: true, Ashar: true, Maghrib: true, Isya: true } as Record<string, boolean>, koreksi: 0, dzikir: false, pagi: "05:00", petang: "16:30", getar: true, suara: true, qari: "05" };
export type Setelan = typeof AWAL;
export const setelan = (): Setelan => (typeof window === "undefined" ? AWAL : { ...AWAL, ...JSON.parse(localStorage.getItem("setelan") || "{}") });
export function ketuk(selesai: boolean) {
  const s = setelan();
  if (s.getar) navigator.vibrate?.(selesai ? 300 : 30);
  if (!s.suara) return;
  const a = new AudioContext(), o = a.createOscillator(), g = a.createGain();
  g.gain.value = 0.08;
  o.frequency.value = selesai ? 880 : 500;
  o.connect(g).connect(a.destination);
  o.start();
  o.stop(a.currentTime + (selesai ? 0.25 : 0.04));
  o.onended = () => a.close();
}
