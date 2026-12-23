"use client";
import { useEffect, useState } from "react";
import { KOTA } from "@/lib/hitung.js";
import { beriTahu, lokasi } from "@/lib/alarm";
import { AWAL, setelan, type Setelan } from "@/lib/setelan";

export const Baris = ({ judul, ket, children }: { judul: string; ket?: string; children?: React.ReactNode }) => (
  <div className="flex items-center justify-between gap-3 border-b border-arang/10 p-3 last:border-0">
    <div className="min-w-0"><p className="font-semibold">{judul}</p>{ket && <p className="text-xs">{ket}</p>}</div>{children}
  </div>
);
export const Saklar = ({ on, ubah, nama }: { on: boolean; ubah: () => void; nama: string }) => (
  <button role="switch" aria-checked={on} aria-label={nama} onClick={ubah} className={`h-7 w-12 shrink-0 rounded-full p-1 ${on ? "bg-oranye" : "bg-arang/20"}`}>
    <span className={`block h-5 w-5 rounded-full bg-white transition-transform ${on ? "translate-x-5" : ""}`} />
  </button>
);
export const kartu = "rounded-2xl bg-white text-arang shadow-sm";

export function useSetelan() {
  const [s, setS] = useState<Setelan>(AWAL);
  useEffect(() => setS(setelan()), []);
  return [s, (b: Partial<Setelan>) => { const n = { ...s, ...b }; localStorage.setItem("setelan", JSON.stringify(n)); setS(n); }] as const;
}

export default function PengaturanWaktu() {
  const [s, ubah] = useSetelan();
  const [l, setL] = useState<ReturnType<typeof lokasi> | null>(null);
  const [aktif, setAktif] = useState(false);
  const [pesan, setPesan] = useState("");
  useEffect(() => { setL(lokasi()); setAktif(localStorage.getItem("notif") === "1"); }, []);
  if (!l) return null;
  const simpanLokasi = (x: NonNullable<typeof l>) => { localStorage.setItem("lokasi", JSON.stringify(x)); setL(x); };
  const pilihKota = (k: string) => { const [lat, lng, zona] = KOTA[k as keyof typeof KOTA] as [number, number, string]; simpanLokasi({ nama: k, lat, lng, zona }); };
  const gps = !l.zona;
  const nyalakanGps = () => navigator.geolocation.getCurrentPosition(
    ({ coords: c }) => {
      const [k, v] = Object.entries(KOTA).map(([k, v]) => [k, Math.hypot(+v[0] - c.latitude, +v[1] - c.longitude)] as const).sort((a, b) => a[1] - b[1])[0];
      simpanLokasi({ nama: v < 0.4 ? `Sekitar ${k}` : `${c.latitude.toFixed(2)}, ${c.longitude.toFixed(2)}`, lat: c.latitude, lng: c.longitude });
    },
    () => setPesan("Lokasi tidak bisa diakses. Izinkan lokasi di browser."),
  );
  const pengingat = async () => {
    if (!aktif && "Notification" in window && (await Notification.requestPermission()) !== "granted") setPesan("Notifikasi diblokir browser, jadi hanya suara dan getar.");
    localStorage.setItem("notif", aktif ? "0" : "1");
    setAktif(!aktif);
  };
  return (
    <>
      <h2 className="mb-2 mt-5 font-semibold">PENGATURAN WAKTU SHALAT</h2>
      <div className={kartu}>
        <Baris judul="Lokasi Otomatis (GPS)" ket={l.nama}><Saklar nama="GPS" on={gps} ubah={() => (gps ? pilihKota("Bandung") : nyalakanGps())} /></Baris>
        {!gps && <Baris judul="Pilih kota"><select aria-label="Kota" value={l.nama} onChange={(e) => pilihKota(e.target.value)}>{Object.keys(KOTA).map((k) => <option key={k}>{k}</option>)}</select></Baris>}
        <Baris judul="Metode Perhitungan" ket="Acuan Kemenag RI (MABIMS), dihitung di HP" />
        <Baris judul="Notifikasi & Suara Adzan" ket="Berbunyi selama website terbuka"><Saklar nama="Pengingat" on={aktif} ubah={pengingat} /></Baris>
        {Object.keys(s.adzan).map((n) => <Baris key={n} judul={n}><Saklar nama={n} on={s.adzan[n]} ubah={() => ubah({ adzan: { ...s.adzan, [n]: !s.adzan[n] } })} /></Baris>)}
        <Baris judul="Tes notifikasi"><button className="rounded-full bg-oranye px-4 py-1" onClick={() => beriTahu("Tes notifikasi Imanify")}>Tes</button></Baris>
        <Baris judul="Koreksi Waktu Shalat" ket={`${s.koreksi} menit`}>
          <div className="flex gap-2">{[-1, 1].map((d) => <button key={d} aria-label={d < 0 ? "Kurangi" : "Tambah"} className="h-9 w-9 rounded-full bg-aprikot" onClick={() => ubah({ koreksi: Math.max(-30, Math.min(30, s.koreksi + d)) })}>{d < 0 ? "−" : "+"}</button>)}</div>
        </Baris>
      </div>
      <p role="status" className="mt-2 text-sm">{pesan}</p>
    </>
  );
}
