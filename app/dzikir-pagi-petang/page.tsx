"use client";
import { useEffect, useState } from "react";
import Daftar from "@/components/Dzikir";
import { harian } from "@/lib/dzikir";
export default function PagiPetang() {
  const [pagi, setPagi] = useState<boolean | null>(null);
  useEffect(() => { const j = new Date().getHours(); setPagi(j >= 3 && j < 12); }, []);
  if (pagi === null) return null;
  return (
    <>
      <h1 className="text-3xl font-semibold">Dzikir {pagi ? "Pagi" : "Petang"}</h1>
      <button className="mt-1 underline" onClick={() => setPagi(!pagi)}>Lihat dzikir {pagi ? "petang" : "pagi"}</button>
      <p className="mt-2 text-xs">Sumber: <a className="underline" target="_blank" rel="noopener noreferrer" href={pagi ? "https://rumaysho.com/1636-bacaan-dzikir-pagi.html" : "https://rumaysho.com/1638-bacaan-dzikir-petang.html"}>Rumaysho.Com, Dzikir {pagi ? "Pagi" : "Petang"}</a></p>
      <Daftar key={String(pagi)} id={pagi ? "p-pagi" : "p-petang"} isi={harian(pagi)} />
    </>
  );
}
