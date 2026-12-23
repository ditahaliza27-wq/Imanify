"use client";
import { useEffect, useState } from "react";

// Ayat Al-Qur'an diambil dari equran.id (tidak diketik manual)
export function Ayat({ s, a }: { s: number; a?: number }) {
  const [d, setD] = useState<{ nomorAyat: number; teksArab: string; teksLatin: string; teksIndonesia: string }[] | null>(null);
  const [gagal, setGagal] = useState(false);
  useEffect(() => {
    fetch(`https://equran.id/api/v2/surat/${s}`).then((r) => { if (!r.ok) throw new Error(); return r.json(); })
      .then((x) => setD(x.data.ayat.filter((y: { nomorAyat: number }) => !a || y.nomorAyat === a))).catch(() => setGagal(true));
  }, [s, a]);
  if (gagal) return <p className="text-sm">Ayat belum bisa dimuat. Cek internet, lalu buka ulang halaman ini.</p>;
  if (!d) return <p className="text-sm">Memuat ayat…</p>;
  return (
    <>
      {d.map((y) => (
        <div key={y.nomorAyat} className="mb-2">
          <p dir="rtl" lang="ar" className="font-arab text-2xl leading-[2.2]">{y.teksArab}</p>
          <p className="text-sm italic">{y.teksLatin}</p>
          <p className="text-sm">{y.teksIndonesia}</p>
        </div>
      ))}
      <p className="text-xs">Terjemahan: Kemenag RI, data melalui equran.id</p>
    </>
  );
}
export const Teks = ({ arab, latin, arti }: { arab: string; latin: string; arti: string }) => (
  <>
    <p dir="rtl" lang="ar" className="font-arab text-2xl leading-[2.2]">{arab}</p>
    <p className="text-sm italic">{latin}</p>
    <p className="text-sm">{arti}</p>
  </>
);
