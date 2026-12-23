"use client";
import { useState } from "react";
import { ketuk } from "@/lib/setelan";
export default function Tasbih() {
  const [n, setN] = useState(0);
  const [target, setTarget] = useState(33);
  return (
    <div className="text-center">
      <h1 className="text-3xl font-semibold">Tasbih Digital</h1>
      <div className="mt-4 flex justify-center gap-2">{[33, 100, 0].map((t) => <button key={t} onClick={() => { setTarget(t); setN(0); }} className={`rounded-full border border-arang px-4 py-1 ${target === t ? "bg-oranye text-arang" : ""}`}>{t || "Bebas"}</button>)}</div>
      <button onClick={() => { setN(n + 1); ketuk(target > 0 && (n + 1) % target === 0); }} className="mx-auto mt-8 block h-64 w-64 select-none rounded-full bg-aprikot text-7xl font-semibold tabular-nums text-arang">{n}</button>
      <p className="mt-3">{target ? (n >= target ? `Target ${target} tercapai.` : `Target ${target}`) : "Tanpa target"}</p>
      <button className="mt-4 underline" onClick={() => setN(0)}>Reset</button>
    </div>
  );
}
