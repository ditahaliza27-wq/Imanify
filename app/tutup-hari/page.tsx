"use client";
import { useState } from "react";
import { useSimpan, Kepala, tgl, garis } from "@/lib/simpan";
const TANYA = ["Hari ini apa yang bikin saya bersyukur?", "Apa yang ingin saya minta ampun ke Allah hari ini?", "Besok 1 hal apa yang mau saya perbaiki?"];

export default function TutupHari() {
  const [data, simpan] = useSimpan<Record<string, string[]>>("muhasabah", {});
  const [pilih, setPilih] = useState(tgl());
  const [bulan, setBulan] = useState(new Date(new Date().getFullYear(), new Date().getMonth(), 1));
  if (!data) return null;
  const y = bulan.getFullYear(), m = bulan.getMonth();
  const isi = data[pilih] ?? ["", "", ""];
  return (
    <>
      <Kepala judul="Tutup Hari" />
      <p className="mb-3 font-semibold">{pilih}</p>
      {TANYA.map((t, i) => (
        <label key={t} className="mb-3 block">{t}
          <textarea className={garis} value={isi[i]} onChange={(e) => simpan({ ...data, [pilih]: isi.map((x, j) => (j === i ? e.target.value : x)) })} />
        </label>
      ))}
      <p className="text-sm">Tersimpan otomatis.</p>
      <div className="mt-6 flex justify-between">
        <button onClick={() => setBulan(new Date(y, m - 1, 1))} aria-label="Bulan sebelumnya">‹</button>
        <b>{bulan.toLocaleDateString("id-ID", { month: "long", year: "numeric" })}</b>
        <button onClick={() => setBulan(new Date(y, m + 1, 1))} aria-label="Bulan berikutnya">›</button>
      </div>
      <div className="mt-2 grid grid-cols-7 gap-1">
        {Array.from({ length: new Date(y, m + 1, 0).getDate() }, (_, i) => {
          const k = tgl(new Date(y, m, i + 1));
          return <button key={k} onClick={() => setPilih(k)} className={`aspect-square rounded-lg ${data[k]?.some(Boolean) ? "bg-oranye" : ""} ${k === pilih ? "border border-arang" : ""}`}>{i + 1}</button>;
        })}
      </div>
    </>
  );
}
