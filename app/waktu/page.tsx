"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { jadwal, KOTA } from "@/lib/hitung.js";
import { beriTahu, lokasi } from "@/lib/alarm";

export default function Waktu() {
  const [l, setL] = useState<ReturnType<typeof lokasi> | null>(null);
  const [kini, setKini] = useState(new Date());
  const [pesan, setPesan] = useState("");

  useEffect(() => {
    setL(lokasi());
    const t = setInterval(() => setKini(new Date()), 1000);
    return () => clearInterval(t);
  }, []);
  if (!l) return null;

  const simpan = (baru: NonNullable<typeof l>) => {
    localStorage.setItem("lokasi", JSON.stringify(baru));
    setL(baru);
  };
  const gps = () =>
    navigator.geolocation.getCurrentPosition(
      (p) => simpan({ nama: "Lokasi saya", lat: p.coords.latitude, lng: p.coords.longitude }),
      () => setPesan("GPS tidak bisa diakses. Izinkan lokasi, atau pilih kota."),
    );
  const aktifkan = async () => {
    const izin = "Notification" in window ? await Notification.requestPermission() : "denied";
    localStorage.setItem("notif", "1");
    setPesan(izin === "granted" ? "Pengingat aktif selama aplikasi terbuka." : "Notifikasi tidak diizinkan, hanya suara dan getar.");
  };

  const hari = jadwal(l.lat, l.lng, kini);
  const besok = jadwal(l.lat, l.lng, new Date(kini.getTime() + 86400000));
  const [nama, w] = [...hari, ...besok].find(([n, x]) => n !== "Terbit" && x > kini)!;
  const s = Math.floor((w.getTime() - kini.getTime()) / 1000);
  const mundur = [s / 3600, (s / 60) % 60, s % 60].map((n) => String(Math.floor(n)).padStart(2, "0")).join(":");
  const tombol = "rounded-full border border-arang px-4 py-2";

  return (
    <>
      <Link href="/" className="underline">Kembali</Link>
      <h1 className="mt-4 text-3xl font-semibold">Waktu</h1>
      <div className="mt-4 rounded-3xl bg-oranye p-5">
        <p>Menuju {nama}, {l.nama}</p>
        <p className="text-4xl font-semibold tabular-nums">{mundur}</p>
      </div>
      <ul className="mt-4">
        {hari.map(([n, x]) => (
          <li key={n} className="flex justify-between border-b border-arang/20 py-3">
            <span>{n}</span>
            <span>{x.toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit", timeZone: l.zona })}</span>
          </li>
        ))}
      </ul>
      <div className="mt-5 flex flex-wrap gap-2">
        <button className={tombol} onClick={gps}>Pakai GPS</button>
        <select aria-label="Pilih kota" className={tombol} value={l.nama}
          onChange={(e) => { const [lat, lng, zona] = KOTA[e.target.value as keyof typeof KOTA]; simpan({ nama: e.target.value, lat: lat as number, lng: lng as number, zona: zona as string }); }}>
          {l.nama === "Lokasi saya" && <option>Lokasi saya</option>}
          {Object.keys(KOTA).map((k) => <option key={k}>{k}</option>)}
        </select>
        <button className={tombol} onClick={aktifkan}>Aktifkan pengingat</button>
        <button className={tombol} onClick={() => beriTahu("Tes notifikasi Imanify")}>Tes notifikasi</button>
      </div>
      <p className="mt-3" role="status">{pesan}</p>
    </>
  );
}
