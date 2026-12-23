"use client";
import Link from "next/link";
import { useEffect, useState } from "react";

type Catatan = { id: number; surah: string; ayat: string; teks: string; tgl: string };
const hariIni = () => new Date().toLocaleDateString("sv-SE");
const kertas = { backgroundImage: "repeating-linear-gradient(transparent 0 31px, #FEC674 31px 32px)", lineHeight: "32px" };

export default function CatatanHati() {
  const [daftar, setDaftar] = useState<Catatan[] | null>(null);
  const [isian, setIsian] = useState({ surah: "", ayat: "", teks: "" });
  const [cari, setCari] = useState("");
  const [hapus, setHapus] = useState(0);

  useEffect(() => setDaftar(JSON.parse(localStorage.getItem("catatan") || "[]")), []);
  if (!daftar) return null;

  const simpan = (baru: Catatan[]) => {
    localStorage.setItem("catatan", JSON.stringify(baru));
    setDaftar(baru);
  };
  // Satu catatan lama yang sama sepanjang hari, berganti besok
  const lama = daftar.filter((c) => c.tgl < hariIni());
  const acak = lama[[...hariIni()].reduce((n, h) => (n * 31 + h.charCodeAt(0)) % 100003, 0) % (lama.length || 1)];
  const hasil = daftar.filter((c) => `${c.surah} ${c.ayat} ${c.teks}`.toLowerCase().includes(cari.toLowerCase()));
  const garis = "w-full rounded-xl border border-arang/30 p-3";

  return (
    <>
      <Link href="/" className="underline">Kembali</Link>
      <h1 className="mt-4 text-3xl font-semibold">Catatan Hati</h1>
      {acak && (
        <div className="mt-4 rounded-2xl bg-aprikot p-4">
          <p className="font-semibold">Baca ulang hari ini: {acak.surah} {acak.ayat}</p>
          <p className="whitespace-pre-wrap">{acak.teks}</p>
        </div>
      )}
      <div className="mt-4 grid grid-cols-3 gap-2">
        <input className={`${garis} col-span-2`} aria-label="Nama surah" placeholder="Surah, mis. Yasin" value={isian.surah} onChange={(e) => setIsian({ ...isian, surah: e.target.value })} />
        <input className={garis} aria-label="Ayat" placeholder="Ayat" inputMode="numeric" value={isian.ayat} onChange={(e) => setIsian({ ...isian, ayat: e.target.value })} />
        <textarea className={`${garis} col-span-3`} style={kertas} rows={5} aria-label="Pemahamanku" placeholder="Apa yang kamu pahami?" value={isian.teks} onChange={(e) => setIsian({ ...isian, teks: e.target.value })} />
      </div>
      <button className="mt-2 rounded-full bg-oranye px-6 py-2 font-semibold" onClick={() => {
        if (!isian.surah.trim() || !isian.teks.trim()) return;
        simpan([{ id: Date.now(), ...isian, tgl: hariIni() }, ...daftar]);
        setIsian({ surah: "", ayat: "", teks: "" });
      }}>Simpan catatan</button>

      <input className={`${garis} mt-8`} type="search" aria-label="Cari catatan" placeholder="Cari kata, surah, atau ayat" value={cari} onChange={(e) => setCari(e.target.value)} />
      {hasil.map((c) => (
        <article key={c.id} className="mt-3 rounded-2xl border border-arang/20 p-4">
          <h2 className="font-semibold">{c.surah} {c.ayat}</h2>
          <p className="whitespace-pre-wrap" style={kertas}>{c.teks}</p>
          <button className="mt-2 text-sm underline" onClick={() => (hapus === c.id ? simpan(daftar.filter((x) => x.id !== c.id)) : setHapus(c.id))}>
            {hapus === c.id ? "Ketuk lagi untuk menghapus" : "Hapus"}
          </button>
        </article>
      ))}
    </>
  );
}
