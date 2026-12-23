"use client";
import { useState } from "react";
import { useSimpan, Kepala, garis, tombol } from "@/lib/simpan";
type Kartu = { id: number; surah: string; ayat: string; teks: string };

export default function Ingat() {
  const [catatan] = useSimpan<Kartu[]>("catatan", []);
  const [manual, simpan] = useSimpan<Kartu[]>("kartu", []);
  const [skor, simpanSkor] = useSimpan<Record<number, number>>("skor", {});
  const [kini, setKini] = useState(0);
  const [balik, setBalik] = useState(false);
  const [f, setF] = useState({ surah: "", ayat: "", teks: "" });
  if (!catatan || !manual || !skor) return null;
  const semua = [...catatan, ...manual];
  const k = semua.find((x) => x.id === kini) ?? semua[0];
  // Kartu yang masih lupa punya bobot lebih besar, jadi lebih sering keluar
  const nilai = (ubah: number) => {
    const s = { ...skor, [k.id]: Math.min(9, Math.max(1, (skor[k.id] ?? 3) + ubah)) };
    simpanSkor(s);
    const lain = semua.filter((x) => x.id !== k.id);
    let r = Math.random() * lain.reduce((n, x) => n + (s[x.id] ?? 3), 0);
    setKini(lain.find((x) => (r -= s[x.id] ?? 3) <= 0)?.id ?? k.id);
    setBalik(false);
  };
  return (
    <>
      <Kepala judul="Ingat" />
      {k ? (
        <>
          <button className="min-h-48 w-full whitespace-pre-wrap rounded-3xl bg-aprikot p-6 text-xl" onClick={() => setBalik(!balik)}>{balik ? k.teks : `${k.surah} ${k.ayat}`}</button>
          <div className="mt-3 flex justify-center gap-3"><button className={tombol} onClick={() => nilai(-1)}>Sudah Paham</button><button className={tombol} onClick={() => nilai(3)}>Masih Lupa</button></div>
        </>
      ) : <p>Belum ada kartu. Tulis di Catatan Hati atau tambah di bawah.</p>}
      <h2 className="mt-8 font-semibold">Tambah kartu</h2>
      {(["surah", "ayat", "teks"] as const).map((x) => <input key={x} className={`${garis} mt-2`} aria-label={x} placeholder={{ surah: "Surah", ayat: "Ayat", teks: "Pemahamanku" }[x]} value={f[x]} onChange={(e) => setF({ ...f, [x]: e.target.value })} />)}
      <button className={`${tombol} mt-2`} onClick={() => { if (!f.surah || !f.teks) return; simpan([...manual, { id: Date.now(), ...f }]); setF({ surah: "", ayat: "", teks: "" }); }}>Simpan kartu</button>
    </>
  );
}
