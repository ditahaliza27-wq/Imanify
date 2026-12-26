"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import Banner from "@/components/Banner";
import { jadwal } from "@/lib/hitung.js";
import { lokasi } from "@/lib/alarm";

const KELOMPOK = [
  ["IBADAH", [["al-quran", "Al-Qur’an"], ["sirah", "Sirah Nabawiyah"], ["dzikir-pagi-petang", "Dzikir Pagi Petang"], ["tasbih", "Tasbih Digital"], ["panduan-sholat", "Panduan Sholat"]]],
  ["BELAJAR", [["hadits", "Hadits"], ["kisah", "Kisah"], ["doa", "Doa"]]],
  ["HATI", [["tenang", "Tenang"], ["catatan-hati", "Catatan Hati"], ["ingat", "Ingat"], ["tutup-hari", "Tutup Hari"], ["sedekah", "Sedekah"]]],
] as const;

// Perkiraan kalender Umm al-Qura, bisa beda 1 hari dengan sidang isbat
function hariKeRamadhan(kini: Date) {
  const f = new Intl.DateTimeFormat("en-u-ca-islamic-umalqura", { month: "numeric" });
  for (let i = 0; i < 400; i++) if (parseInt(f.format(new Date(kini.getTime() + i * 86400000))) === 9) return i;
  return null;
}

export default function Beranda() {
  const [kini, setKini] = useState<Date | null>(null);
  const [buka, setBuka] = useState(false);
  const [ramadhan, setRamadhan] = useState(false);
  useEffect(() => {
    setBuka(sessionStorage.getItem("buka") === "1");
    setKini(new Date());
    const t = setInterval(() => setKini(new Date()), 1000);
    return () => clearInterval(t);
  }, []);
  if (!kini) return null;
  if (!buka)
    return (
      <div className="flex min-h-[75vh] flex-col items-center justify-center text-center">
        <img src="/logo.png" alt="Logo Imanify" className="w-44" />
        <h1 className="mt-6 text-4xl font-semibold">Imanify</h1>
        <p className="mt-2">Teman kecil untuk pulang ke hati.</p>
        <button className="mt-10 rounded-full bg-oranye px-10 py-3 font-semibold" onClick={() => { sessionStorage.setItem("buka", "1"); setBuka(true); }}>Mulai</button>
      </div>
    );

  const jam = kini.getHours();
  const mode = jam >= 4 && jam < 11 ? 0 : jam >= 11 && jam < 18 ? 1 : 2;
  const l = lokasi();
  const hari = jadwal(l.lat, l.lng, kini);
  const [nama, w] = [...hari, ...jadwal(l.lat, l.lng, new Date(kini.getTime() + 86400000))].find(([n, x]) => n !== "Terbit" && x > kini)!;
  const s = Math.floor((w.getTime() - kini.getTime()) / 1000);
  const mundur = [s / 3600, (s / 60) % 60, s % 60].map((n) => String(Math.floor(n)).padStart(2, "0")).join(":");
  const hm = (d: Date) => d.toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit", timeZone: l.zona });
  const sisa = ramadhan ? hariKeRamadhan(kini) : null;

  return (
    <>
      <Banner mode={mode} />
      <div className="mt-4 flex items-center justify-between gap-2">
        <div>
          <p className="font-semibold">📍 {l.nama}</p>
          <p className="text-xs">{kini.toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "short", year: "numeric" })} • {kini.toLocaleDateString("id-ID-u-ca-islamic-umalqura", { day: "numeric", month: "long", year: "numeric" })}</p>
        </div>
        <div className="flex gap-2">
          <Link href="/notifikasi" aria-label="Notifikasi"><img src="/menu/notifikasi.png" alt="" className="h-7 w-7" /></Link>
          <Link href="/profil" aria-label="Profil"><img src="/menu/profil.png" alt="" className="h-7 w-7" /></Link>
        </div>
      </div>

      <Link href="/waktu" className="mt-3 block rounded-3xl border-2 border-aprikot bg-oranye p-4">
        <div className="flex justify-between text-sm font-semibold"><span>🕒 WAKTU SHALAT</span><span className="tabular-nums">{hm(kini)}</span></div>
        <p className="mt-1 text-3xl font-semibold">{nama} - {hm(w)}</p>
        <p className="text-sm tabular-nums">{mundur} menuju {nama}</p>
        <div className="mt-3 grid grid-cols-6 border-t border-arang/20 pt-2 text-center text-[11px]">
          {hari.map(([n, x]) => (
            <div key={n} className={`rounded-lg py-1 ${n === nama ? "bg-krem" : ""}`}>
              {n}<b className="block text-xs">{hm(x)}</b>{n === nama && <span>● Berikut</span>}
            </div>
          ))}
        </div>
      </Link>

      {KELOMPOK.map(([judul, isi]) => (
        <section key={judul} className="mt-6">
          <h2 className="mb-2 font-semibold">{judul}</h2>
          <div className="grid grid-cols-3 gap-3">
            {isi.map(([slug, label]) => (
              <Link key={slug} href={`/${slug}`} className="flex flex-col items-center rounded-2xl border border-aprikot bg-white p-2 text-center text-xs font-semibold text-arang shadow-sm">
                <img src={`/menu/${slug}.png`} alt="" className="mb-1 h-12 w-14 object-contain" />{label}{slug === "sirah" && <span className="font-normal">🔒 Segera</span>}
              </Link>
            ))}
          </div>
        </section>
      ))}

      <h2 className="mb-2 mt-6 font-semibold">RAMADHAN</h2>
      <button onClick={() => setRamadhan(!ramadhan)} className="flex w-full gap-3 rounded-2xl border border-aprikot bg-white p-4 text-left text-arang">
        <span className="text-4xl">🔒</span>
        <span>
          <b className="block">Segera Hadir - Tersedia saat Ramadhan</b>
          <span className="text-xs">Jadwal Imsakiyah • Tracker Puasa • Target Khatam • Zakat Fitrah</span>
          {ramadhan && <span className="mt-2 block text-sm font-semibold">{sisa === 0 ? "Ramadhan sudah tiba. Fiturnya masih disiapkan." : `Sekitar ${sisa} hari lagi menuju Ramadhan.`}</span>}
        </span>
      </button>
    </>
  );
}
