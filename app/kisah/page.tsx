"use client";
import { useState } from "react";
import { useSimpan, Kepala, tombol } from "@/lib/simpan";
import { KISAH } from "@/lib/kisah";

export default function Kisah() {
  const [dibaca, simpan] = useSimpan<string[]>("kisah", []);
  const [kat, setKat] = useState("Nabi & Rasul");
  const [buka, setBuka] = useState("");
  const [jawab, setJawab] = useState<number | null>(null);
  if (!dibaca) return null;
  const k = KISAH.find((x) => x.id === buka);
  if (k)
    return (
      <>
        <button className="underline" onClick={() => setBuka("")}>Daftar kisah</button>
        <h1 className="my-4 text-2xl font-semibold">{k.judul}</h1>
        {k.isi.map((p) => <p key={p} className="mb-3">{p}</p>)}
        <p className="text-sm">Sumber: {k.sumber}</p>
        <button className={`${tombol} mt-4`} onClick={() => !dibaca.includes(k.id) && simpan([...dibaca, k.id])}>{dibaca.includes(k.id) ? "Sudah dibaca ✓" : "Sudah Dibaca"}</button>
        <p className="mt-6 font-semibold">{k.tanya}</p>
        {k.opsi.map((o, i) => <button key={o} className={`mt-2 block w-full rounded-xl border p-3 text-left ${jawab === i ? "bg-aprikot" : ""}`} onClick={() => setJawab(i)}>{o}</button>)}
        {jawab !== null && <p className="mt-3">{jawab === k.benar ? "Betul!" : "Belum tepat, coba lagi."}</p>}
      </>
    );
  return (
    <>
      <Kepala judul="Kisah" />
      <div className="flex flex-wrap gap-2">{["Nabi & Rasul", "Sahabat", "Keluarga"].map((x) => <button key={x} className={`${tombol} ${x === kat ? "bg-oranye" : ""}`} onClick={() => setKat(x)}>{x}</button>)}</div>
      {KISAH.filter((x) => x.kat === kat).map((x) => (
        <button key={x.id} className="mt-3 block w-full rounded-2xl border border-arang/20 p-4 text-left" onClick={() => { setBuka(x.id); setJawab(null); }}>
          {x.judul}{dibaca.includes(x.id) && " ✓"}
        </button>
      ))}
    </>
  );
}
