"use client";
import Link from "next/link";
import { useState } from "react";
import { ketuk } from "@/lib/setelan";
import { TENANG } from "@/lib/tenang.js";

export default function Tenang() {
  const [rasa, setRasa] = useState<keyof typeof TENANG | null>(null);
  const [n, setN] = useState(0);
  const d = rasa && TENANG[rasa];
  return (
    <>
      <Link href="/" className="underline">Kembali</Link>
      <h1 className="mt-4 text-3xl font-semibold">Tenang</h1>
      <p>Hatimu lagi gimana?</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {(Object.keys(TENANG) as (keyof typeof TENANG)[]).map((k) => (
          <button key={k} onClick={() => { setRasa(k); setN(0); }} className={`rounded-full border border-arang px-4 py-2 ${k === rasa ? "bg-oranye" : ""}`}>{k}</button>
        ))}
      </div>
      {d && (
        <div className="mt-6 text-center">
          <p dir="rtl" lang="ar" className="font-arab text-3xl leading-loose">{d.arab}</p>
          <p className="italic">{d.latin}</p>
          <p className="mt-2">{d.arti}</p>
          <p className="mt-1 text-sm">{d.sumber}</p>
          <button onClick={() => { setN(Math.min(n + 1, d.target)); ketuk(n + 1 >= d.target); }}
            className="mt-5 h-44 w-44 rounded-full bg-aprikot text-4xl font-semibold">{n}<span className="block text-base">dari {d.target}</span></button>
          {n >= d.target && <p className="mt-2">Selesai. Semoga hatimu lebih lapang.</p>}
          <button className="mt-3 block w-full underline" onClick={() => setN(0)}>Ulangi hitungan</button>
        </div>
      )}
    </>
  );
}
