"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
export const tgl = (d = new Date()) => d.toLocaleDateString("sv-SE");
export function useSimpan<T>(kunci: string, awal: T) {
  const [v, setV] = useState<T | null>(null);
  useEffect(() => setV(JSON.parse(localStorage.getItem(kunci) ?? "null") ?? awal), []);
  const simpan = (b: T) => { localStorage.setItem(kunci, JSON.stringify(b)); setV(b); };
  return [v, simpan] as const;
}
export const Kepala = ({ judul }: { judul: string }) => (
  <><Link href="/" className="underline">Kembali</Link><h1 className="my-4 text-3xl font-semibold">{judul}</h1></>
);
export const garis = "w-full rounded-xl border border-arang/30 p-3";
export const tombol = "rounded-full border border-arang px-4 py-2";
