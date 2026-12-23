"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import Banner from "@/components/Banner";
import { FITUR, type Slug } from "@/lib/fitur";

// Fitur yang ditonjolkan untuk Pagi, Siang, Malam
const UTAMA: Slug[][] = [["catatan-hati", "ingat"], ["tenang", "sedekah"], ["doa", "tutup-hari"]];

export default function Beranda() {
  const [jam, setJam] = useState<number | null>(null);

  useEffect(() => {
    const perbarui = () => {
      setJam(new Date().getHours());
    };
    perbarui();
    const t = setInterval(perbarui, 60_000);
    return () => clearInterval(t);
  }, []);

  const [manual, setManual] = useState<number | null>(null);
  const [buka, setBuka] = useState(false);
  useEffect(() => setBuka(sessionStorage.getItem("buka") === "1"), []);

  if (jam === null) return null;
  if (!buka)
    return (
      <div className="flex min-h-[80vh] flex-col items-center justify-center text-center">
        <img src="/logo.png" alt="Logo Imanify" className="w-44" />
        <h1 className="mt-6 text-4xl font-semibold">Imanify</h1>
        <p className="mt-2">Teman kecil untuk pulang ke hati.</p>
        <button className="mt-10 rounded-full bg-oranye px-10 py-3 font-semibold"
          onClick={() => { sessionStorage.setItem("buka", "1"); setBuka(true); }}>Mulai</button>
      </div>
    );
  const mode = manual ?? (jam >= 4 && jam < 11 ? 0 : jam >= 11 && jam < 18 ? 1 : 2);
  const utama = UTAMA[mode];
  const lain = (Object.keys(FITUR) as Slug[]).filter((k) => !utama.includes(k) && k !== "waktu");

  return (
    <>
      <Banner mode={mode} pilih={setManual} />

      <Link href="/waktu" className="mt-6 block rounded-3xl bg-oranye p-5">
        <img src="/ikon/waktu.png" alt="" className="mb-2 w-14 rounded-xl" />
        <p className="text-xl font-semibold">Waktu</p>
        <p className="mt-1 text-sm">Lihat jadwal sholat dan hitung mundur.</p>
      </Link>

      <div className="mt-4 space-y-3">
        {utama.map((k) => (
          <Link key={k} href={`/${k}`} className="flex items-center gap-4 rounded-2xl bg-aprikot p-5">
            <img src={`/ikon/${k}.png`} alt="" className="w-14 rounded-xl" />
            <div>
            <p className="text-lg font-semibold">{FITUR[k].nama}</p>
            <p className="text-sm">{FITUR[k].ket}</p>
            </div>
          </Link>
        ))}
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3">
        {lain.map((k) => (
          <Link key={k} href={`/${k}`} className="rounded-2xl border border-arang/20 p-4">
            <img src={`/ikon/${k}.png`} alt="" className="mb-2 w-14 rounded-xl" />
            {FITUR[k].nama}
          </Link>
        ))}
      </div>
    </>
  );
}
