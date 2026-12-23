"use client";
import Link from "next/link";
import { useEffect, useState } from "react";

type Doa = { id: number; isi: string; mulai: string; malam: string[]; terkabul?: string; cerita?: string };
// Sebelum jam 5 pagi masih dihitung malam sebelumnya
const tanggal = () => new Date(Date.now() - 5 * 3600000).toLocaleDateString("sv-SE");

export default function HalamanDoa() {
  const [daftar, setDaftar] = useState<Doa[] | null>(null);
  const [isi, setIsi] = useState("");
  const [mulai, setMulai] = useState("");

  useEffect(() => {
    setDaftar(JSON.parse(localStorage.getItem("doa") || "[]"));
    setMulai(tanggal());
  }, []);
  if (!daftar) return null;

  const simpan = (baru: Doa[]) => {
    localStorage.setItem("doa", JSON.stringify(baru));
    setDaftar(baru);
  };
  const ubah = (id: number, data: Partial<Doa>) => simpan(daftar.map((d) => (d.id === id ? { ...d, ...data } : d)));
  const hari = tanggal();
  const garis = "w-full rounded-xl border border-arang/30 p-3";

  return (
    <>
      <Link href="/" className="underline">Kembali</Link>
      <h1 className="mt-4 text-3xl font-semibold">Doa</h1>
      <p className="mt-1 text-sm">Kun fayakun: “Jadilah, maka jadilah ia.” (QS Yasin: 82)</p>

      <div className="mt-4 space-y-2">
        <textarea className={garis} aria-label="Isi doa" placeholder="Tulis doamu" value={isi} onChange={(e) => setIsi(e.target.value)} />
        <label className="block text-sm">Mulai berdoa
          <input type="date" className={garis} value={mulai} onChange={(e) => setMulai(e.target.value)} />
        </label>
        <button className="rounded-full bg-oranye px-6 py-2 font-semibold" onClick={() => {
          if (!isi.trim()) return;
          simpan([{ id: Date.now(), isi: isi.trim(), mulai, malam: [] }, ...daftar]);
          setIsi("");
        }}>Simpan doa</button>
      </div>

      {daftar.filter((d) => !d.terkabul).map((d) => (
        <div key={d.id} className="mt-4 rounded-2xl border border-arang/20 p-4">
          <p className="whitespace-pre-wrap">{d.isi}</p>
          <p className="mt-1 text-sm">Sejak {d.mulai}, sudah didoakan {d.malam.length} malam</p>
          <label className="mt-3 flex gap-2">
            <input type="checkbox" className="accent-oranye" checked={d.malam.includes(hari)}
              onChange={(e) => ubah(d.id, { malam: e.target.checked ? [...d.malam, hari] : d.malam.filter((x) => x !== hari) })} />
            Sudah didoakan malam ini
          </label>
          <button className="mt-3 rounded-full border border-arang px-4 py-1" onClick={() => ubah(d.id, { terkabul: hari })}>Fayakun</button>
        </div>
      ))}

      <h2 className="mt-8 text-xl font-semibold">Jurnal Syukur</h2>
      {daftar.filter((d) => d.terkabul).map((d) => (
        <div key={d.id} className="mt-3 rounded-2xl bg-aprikot p-4">
          <p className="whitespace-pre-wrap">{d.isi}</p>
          <p className="text-sm">Terkabul {d.terkabul}, setelah {d.malam.length} malam didoakan</p>
          <textarea className={`${garis} mt-2 bg-krem`} aria-label="Cerita terkabulnya" placeholder="Ceritakan bagaimana doa ini terkabul"
            value={d.cerita ?? ""} onChange={(e) => ubah(d.id, { cerita: e.target.value })} />
          <button className="text-sm underline" onClick={() => ubah(d.id, { terkabul: undefined })}>Kembalikan ke daftar doa</button>
        </div>
      ))}
    </>
  );
}
