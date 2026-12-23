"use client";
import { useEffect, useState } from "react";
import { setelan } from "@/lib/setelan";

const API = "https://equran.id/api/v2/surat";
type Surat = { nomor: number; namaLatin: string; nama: string; arti: string; jumlahAyat: number; audioFull: Record<string, string> };
type Ayat = { nomorAyat: number; teksArab: string; teksLatin: string; teksIndonesia: string; audio: Record<string, string> };
const baca = (k: string) => JSON.parse(localStorage.getItem(k) ?? "null");

export default function AlQuran() {
  const QARI = setelan().qari;
  const [daftar, setDaftar] = useState<Surat[]>([]);
  const [surat, setSurat] = useState<(Surat & { ayat: Ayat[] }) | null>(null);
  const [cari, setCari] = useState("");
  const [status, setStatus] = useState("Memuat…");
  const [tanda, setTanda] = useState<string[]>([]);
  const [terakhir, setTerakhir] = useState<{ s: number; a: number; nama: string } | null>(null);
  const [ukuran, setUkuran] = useState(30);
  const [harian, setHarian] = useState<(Ayat & { nama: string }) | null>(null);

  const ambil = async (url: string) => {
    const r = await fetch(url);
    if (!r.ok) throw new Error();
    return (await r.json()).data;
  };
  const muat = () => {
    setStatus("Memuat…");
    ambil(API).then((d: Surat[]) => {
      setDaftar(d);
      setStatus("");
      const h = Math.floor(Date.now() / 86400000);
      const s = d[h % 114];
      ambil(`${API}/${s.nomor}`).then((x) => setHarian({ ...x.ayat[h % x.ayat.length], nama: s.namaLatin })).catch(() => {});
    }).catch(() => setStatus("gagal"));
  };
  useEffect(() => {
    muat();
    setTanda(baca("quran-tanda") ?? []);
    setTerakhir(baca("quran-terakhir"));
    setUkuran(baca("quran-ukuran") ?? 30);
  }, []);
  const buka = async (n: number, a?: number) => {
    setStatus("Memuat…");
    try {
      setSurat(await ambil(`${API}/${n}`));
      setStatus("");
      setTimeout(() => (a ? document.getElementById(`a${a}`)?.scrollIntoView() : window.scrollTo(0, 0)), 50);
    } catch { setStatus("gagal"); }
  };
  const simpan = (k: string, v: unknown) => localStorage.setItem(k, JSON.stringify(v));

  return (
    <>
      <h1 className="text-3xl font-semibold">Al-Qur’an</h1>
      <p className="text-xs">Terjemahan: Kemenag RI, data melalui equran.id</p>
      {status === "gagal" ? (
        <p className="mt-4">Belum bisa mengambil data. Cek internetmu, ya. <button className="underline" onClick={() => { setSurat(null); muat(); }}>Coba lagi</button></p>
      ) : status && <p className="mt-4">{status}</p>}

      {surat ? (
        <>
          <button className="mt-3 underline" onClick={() => setSurat(null)}>Daftar surah</button>
          <h2 className="mt-2 text-xl font-semibold">{surat.namaLatin} • {surat.arti}</h2>
          <audio controls preload="none" className="mt-2 w-full" src={surat.audioFull[QARI]} />
          <label className="mt-2 block text-sm">Ukuran tulisan Arab
            <input type="range" min={22} max={48} value={ukuran} className="w-full accent-oranye" onChange={(e) => { setUkuran(+e.target.value); simpan("quran-ukuran", +e.target.value); }} />
          </label>
          {surat.ayat.map((a) => {
            const id = `${surat.nomor}:${a.nomorAyat}`;
            return (
              <article key={id} id={`a${a.nomorAyat}`} className="border-b border-arang/15 py-4">
                <p dir="rtl" lang="ar" className="font-arab leading-[2.2]" style={{ fontSize: ukuran }}>{a.teksArab}</p>
                <p className="mt-2 text-sm italic">{a.teksLatin}</p>
                <p className="mt-1">{a.nomorAyat}. {a.teksIndonesia}</p>
                <audio controls preload="none" className="mt-2 h-8 w-full" src={a.audio[QARI]} />
                <div className="mt-2 flex gap-4 text-sm underline">
                  <button onClick={() => { const b = tanda.includes(id) ? tanda.filter((x) => x !== id) : [...tanda, id]; setTanda(b); simpan("quran-tanda", b); }}>{tanda.includes(id) ? "★ Tersimpan" : "☆ Bookmark"}</button>
                  <button onClick={() => { const t = { s: surat.nomor, a: a.nomorAyat, nama: surat.namaLatin }; setTerakhir(t); simpan("quran-terakhir", t); }}>{terakhir?.s === surat.nomor && terakhir.a === a.nomorAyat ? "✓ Terakhir dibaca" : "Tandai terakhir dibaca"}</button>
                </div>
              </article>
            );
          })}
        </>
      ) : daftar.length > 0 && (
        <>
          {terakhir && <button className="mt-3 w-full rounded-2xl bg-oranye p-4 text-left" onClick={() => buka(terakhir.s, terakhir.a)}>Lanjut Baca: {terakhir.nama} ayat {terakhir.a}</button>}
          {harian && (
            <div className="mt-3 rounded-2xl border border-aprikot p-4">
              <b>Ayat Hari Ini: {harian.nama} {harian.nomorAyat}</b>
              <p dir="rtl" lang="ar" className="font-arab text-2xl leading-loose">{harian.teksArab}</p>
              <p className="text-sm">{harian.teksIndonesia}</p>
            </div>
          )}
          {tanda.length > 0 && <div className="mt-3 flex flex-wrap gap-2">{tanda.map((t) => { const [s, a] = t.split(":").map(Number); return <button key={t} className="rounded-full bg-aprikot px-3 py-1 text-sm" onClick={() => buka(s, a)}>★ {daftar[s - 1].namaLatin} {a}</button>; })}</div>}
          <input type="search" aria-label="Cari surah" placeholder="Cari surah" className="mt-4 w-full rounded-xl border border-arang/30 p-3" value={cari} onChange={(e) => setCari(e.target.value)} />
          {daftar.filter((d) => `${d.nomor} ${d.namaLatin} ${d.arti}`.toLowerCase().includes(cari.toLowerCase())).map((d) => (
            <button key={d.nomor} onClick={() => buka(d.nomor)} className="flex w-full items-center justify-between border-b border-arang/15 py-3 text-left">
              <span>{d.nomor}. {d.namaLatin}<span className="block text-xs">{d.arti} • {d.jumlahAyat} ayat</span></span>
              <span dir="rtl" lang="ar" className="font-arab text-xl">{d.nama}</span>
            </button>
          ))}
        </>
      )}
    </>
  );
}
