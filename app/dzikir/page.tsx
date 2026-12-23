"use client";
import { useState } from "react";
import Daftar from "@/components/Dzikir";
import { SESUDAH, UMUM } from "@/lib/dzikir";
export default function Dzikir() {
  const [sholat, setSholat] = useState(true);
  return (
    <>
      <h1 className="text-3xl font-semibold">Dzikir</h1>
      <div className="mt-3 flex gap-2">{[true, false].map((v) => <button key={String(v)} onClick={() => setSholat(v)} className={`rounded-full border border-arang px-4 py-1 ${sholat === v ? "bg-oranye text-arang" : ""}`}>{v ? "Sesudah Sholat" : "Umum"}</button>)}</div>
      <Daftar key={String(sholat)} id={sholat ? "sholat" : "umum"} isi={sholat ? SESUDAH : UMUM} />
    </>
  );
}
