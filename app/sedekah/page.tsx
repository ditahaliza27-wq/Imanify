"use client";
import { useState } from "react";
import { useSimpan, Kepala, tgl, garis, tombol } from "@/lib/simpan";
type S = { id: number; jenis: string; ket: string; tgl: string };

export default function Sedekah() {
  const [data, simpan] = useSimpan<S[]>("sedekah", []);
  const [pin, simpanPin] = useSimpan<string>("pin", "");
  const [ketik, setKetik] = useState("");
  const [buka, setBuka] = useState(false);
  const [ket, setKet] = useState("");
  if (!data || pin === null) return null;
  if (!buka)
    return (
      <>
        <Kepala judul="Sedekah" />
        <p>{pin ? "Masukkan PIN" : "Buat PIN 4 angka"}</p>
        <input className={garis} type="password" inputMode="numeric" maxLength={4} aria-label="PIN" value={ketik} onChange={(e) => {
          const v = e.target.value.replace(/\D/g, "");
          setKetik(v);
          if (v.length < 4) return;
          if (!pin) { simpanPin(v); setBuka(true); } else if (v === pin) setBuka(true);
          else setKetik("");
        }} />
        {pin && <p className="mt-3 text-sm">Lupa PIN? Keluar dari akun, masuk lagi, lalu buat PIN baru.</p>}
      </>
    );
  const jeda = data.length ? Math.floor((Date.parse(tgl()) - Date.parse(data[0].tgl)) / 86400000) : 0;
  const hari = new Set(data.filter((d) => d.tgl.startsWith(tgl().slice(0, 7))).map((d) => d.tgl)).size;
  return (
    <>
      <Kepala judul="Sedekah" />
      <p className="rounded-2xl bg-aprikot p-4">{hari} hari bersedekah bulan ini</p>
      {jeda >= 3 && <p className="mt-3">Sudah {jeda} hari. Senyum ke orang terdekat juga sedekah, lho.</p>}
      <input className={`${garis} mt-4`} aria-label="Catatan" placeholder="Catatan (boleh kosong)" value={ket} onChange={(e) => setKet(e.target.value)} />
      <div className="mt-2 flex flex-wrap gap-2">{["Uang", "Tenaga", "Senyum", "Ilmu"].map((j) => <button key={j} className={tombol} onClick={() => { simpan([{ id: Date.now(), jenis: j, ket, tgl: tgl() }, ...data]); setKet(""); }}>+ {j}</button>)}</div>
      {data.map((d) => <p key={d.id} className="border-b border-arang/20 py-2">{d.tgl}: {d.jenis} {d.ket}</p>)}
    </>
  );
}
