"use client";
import { useEffect, useState } from "react";
import { Ayat, Teks } from "./Bacaan";
import { ketuk } from "@/lib/setelan";

export type D = { judul: string; n: number; sumber: string; q?: [number, number?]; t?: [string, string, string] };

export default function Daftar({ id, isi }: { id: string; isi: D[] }) {
  const [hitung, setHitung] = useState<Record<string, number>>({});
  const hari = new Date().toLocaleDateString("sv-SE");
  const kunci = `hitung-${id}`;
  useEffect(() => {
    const x = JSON.parse(localStorage.getItem(kunci) || "null");
    setHitung(x?.hari === hari ? x.hitung : {});
  }, [kunci, hari]);
  const set = (j: string, v: number) => {
    const baru = { ...hitung, [j]: v };
    setHitung(baru);
    localStorage.setItem(kunci, JSON.stringify({ hari, hitung: baru }));
  };
  return (
    <>
      {isi.map((d) => {
        const c = hitung[d.judul] ?? 0;
        return (
          <article key={d.judul} className={`mt-4 rounded-2xl border border-aprikot p-4 ${c >= d.n ? "bg-aprikot/40" : "bg-white"} text-arang`}>
            <h2 className="mb-2 font-semibold">{d.judul} ({d.n}x)</h2>
            {d.q ? <Ayat s={d.q[0]} a={d.q[1]} /> : <Teks arab={d.t![0]} latin={d.t![1]} arti={d.t![2]} />}
            <p className="mt-1 text-xs">Sumber: {d.sumber}</p>
            <div className="mt-3 flex gap-2">
              <button className="flex-1 rounded-full bg-oranye py-3 font-semibold" onClick={() => { if (c < d.n) { set(d.judul, c + 1); ketuk(c + 1 === d.n); } }}>{c} / {d.n}</button>
              <button className="rounded-full border border-arang px-4" onClick={() => set(d.judul, c >= d.n ? 0 : d.n)}>{c >= d.n ? "Ulang" : "Selesai"}</button>
            </div>
          </article>
        );
      })}
    </>
  );
}
