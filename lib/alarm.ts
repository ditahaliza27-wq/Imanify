export function bunyikan() {
  navigator.vibrate?.([400, 200, 400]);
  // Taruh file adzan.mp3 di folder public. Kalau tidak ada, diganti nada pendek.
  new Audio("/adzan.mp3").play().catch(() => {
    const a = new AudioContext();
    const o = a.createOscillator();
    o.connect(a.destination);
    o.start();
    o.stop(a.currentTime + 0.8);
  });
}
export async function beriTahu(judul: string) {
  bunyikan();
  if ("Notification" in window && Notification.permission === "granted") {
    const reg = await navigator.serviceWorker.ready;
    await reg.showNotification(judul, { body: "Imanify mengingatkanmu dengan lembut.", icon: "/icon-192.png" });
  }
}
export const lokasi = (): { nama: string; lat: number; lng: number; zona?: string } =>
  JSON.parse(localStorage.getItem("lokasi") || "null") ?? { nama: "Bandung", lat: -6.9175, lng: 107.6191, zona: "Asia/Jakarta" };
