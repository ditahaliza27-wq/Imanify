"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

type Catatan = { id: number; judul?: string; label?: string; link?: string; html?: string; teks: string; penanda?: string; tgl: string; surah?: string; ayat?: string };
const LABEL = ["Podcast", "Kajian", "Lainnya"];
const STABILO = { Kuning: "#fff176", Oranye: "#ffc078", Pink: "#ffb3d1", Hijau: "#b9f6a5" };
const PENANDA: Record<string, string> = { kuning: "#ffd93d", pink: "#ff8fbf", hijau: "#7ed37a", biru: "#7ab8ff" };
const hariIni = () => new Date().toLocaleDateString("sv-SE");
const judulDari = (c: Catatan) => c.judul ?? `${c.surah ?? ""} ${c.ayat ?? ""}`.trim();
const aman = (t: string) => t.replace(/[&<>]/g, (h) => `&#${h.charCodeAt(0)};`);

// Hanya teks, baris baru, dan warna stabilo yang disimpan
function bersih(html: string) {
  const jalan = (n: Node): string => {
    if (n.nodeType === 3) return aman(n.textContent ?? "");
    const el = n as HTMLElement;
    const isi = Array.from(el.childNodes).map(jalan).join("");
    if (el.tagName === "BR") return "<br>";
    if (el.tagName === "DIV" || el.tagName === "P") return `<div>${isi}</div>`;
    const warna = el.style?.backgroundColor;
    return warna && warna !== "transparent" && /^(rgb|#)[\w(), .]+$/.test(warna) ? `<span style="background-color:${warna}">${isi}</span>` : isi;
  };
  return Array.from(new DOMParser().parseFromString(html, "text/html").body.childNodes).map(jalan).join("");
}
const alamat = (l: string) => (!l ? "" : /^https?:\/\//i.test(l) ? l : `https://${l}`);
const youtube = (l: string) => l.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|live\/|embed\/))([\w-]{11})/)?.[1];
const kosong = { id: 0, link: "", judul: "", label: "Kajian", penanda: "" };

export default function CatatanHati() {
  const [daftar, setDaftar] = useState<Catatan[] | null>(null);
  const [f, setF] = useState(kosong);
  const [cari, setCari] = useState("");
  const [saring, setSaring] = useState("");
  const [terbuka, setTerbuka] = useState(0);
  const [hapus, setHapus] = useState(0);
  const [pesan, setPesan] = useState("");
  const editor = useRef<HTMLDivElement>(null);

  useEffect(() => setDaftar(JSON.parse(localStorage.getItem("catatan") || "[]")), []);
  if (!daftar) return null;

  const simpan = (b: Catatan[]) => {
    localStorage.setItem("catatan", JSON.stringify(b));
    setDaftar(b);
  };
  const warnai = (warna: string) => {
    if (!editor.current?.contains(window.getSelection()?.anchorNode ?? null)) return setPesan("Blok dulu tulisannya, lalu ketuk warna.");
    document.execCommand("styleWithCSS", false, "true");
    document.execCommand("hiliteColor", false, warna);
    setPesan("");
  };
  const kirim = () => {
    const el = editor.current!;
    const teks = el.innerText.trim();
    if (!teks && !f.judul.trim()) return setPesan("Isi judul atau catatan dulu.");
    const lama = daftar.find((c) => c.id === f.id);
    const judul = f.judul.trim() || "Tanpa judul";
    // surah dan ayat tetap diisi supaya fitur Ingat bisa membaca catatan ini
    const baru: Catatan = { ...lama, ...f, id: f.id || Date.now(), judul, link: f.link.trim(), html: bersih(el.innerHTML), teks, tgl: lama?.tgl ?? hariIni(), surah: judul, ayat: "" };
    simpan(lama ? daftar.map((c) => (c.id === f.id ? baru : c)) : [baru, ...daftar]);
    el.innerHTML = "";
    setF(kosong);
    setPesan("Tersimpan.");
  };
  const ubah = (c: Catatan) => {
    setF({ id: c.id, link: c.link ?? "", judul: judulDari(c), label: c.label ?? "Lainnya", penanda: c.penanda ?? "" });
    editor.current!.innerHTML = c.html ? bersih(c.html) : aman(c.teks).replace(/\n/g, "<br>");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const lompat = (id: number) => {
    setCari("");
    setSaring("");
    setTerbuka(id);
    setTimeout(() => document.getElementById(`c${id}`)?.scrollIntoView({ behavior: "smooth", block: "center" }), 80);
  };

  const urut = [...daftar].sort((a, b) => b.id - a.id);
  const hasil = urut.filter((c) => `${judulDari(c)} ${c.teks}`.toLowerCase().includes(cari.toLowerCase()) && (!saring || c.penanda === saring));
  const lama = urut.filter((c) => c.tgl < hariIni());
  const acak = lama[[...hariIni()].reduce((n, h) => (n * 31 + h.charCodeAt(0)) % 100003, 0) % (lama.length || 1)];
  const garis = "w-full rounded-xl border border-arang/30 bg-white p-3 text-arang";
  const titik = (dipilih: string, pilih: (w: string) => void) => (
    <div className="flex flex-wrap items-center gap-2 text-sm">
      Penanda:
      {Object.entries(PENANDA).map(([n, w]) => (
        <button key={n} aria-label={n} aria-pressed={dipilih === n} onClick={() => pilih(n)} className={`h-8 w-8 rounded-full ${dipilih === n ? "ring-2 ring-arang" : ""}`} style={{ background: w }} />
      ))}
      <button className={dipilih ? "underline" : "font-semibold"} onClick={() => pilih("")}>Tanpa</button>
    </div>
  );

  return (
    <div className="pr-4">
      <Link href="/" className="underline">Kembali</Link>
      <h1 className="my-3 text-3xl font-semibold">Catatan Hati</h1>
      <div className="space-y-2">
        <input className={garis} aria-label="Link" placeholder="Tempel link podcast / kajian di sini" value={f.link} onChange={(e) => setF({ ...f, link: e.target.value })} />
        <input className={garis} aria-label="Judul" placeholder="Judul kajian atau nama ustadz" value={f.judul} onChange={(e) => setF({ ...f, judul: e.target.value })} />
        <div className="flex flex-wrap gap-2" onPointerDown={(e) => e.preventDefault()} onMouseDown={(e) => e.preventDefault()}>
          {Object.entries(STABILO).map(([n, w]) => <button key={n} className="rounded-lg px-2 py-1 text-sm text-arang" style={{ background: w }} onClick={() => warnai(w)}>{n}</button>)}
          <button className="rounded-lg border border-arang px-2 py-1 text-sm" onClick={() => warnai("transparent")}>Hapus stabilo</button>
        </div>
        <div ref={editor} contentEditable suppressContentEditableWarning role="textbox" aria-multiline="true" aria-label="Catatan" data-isi="Tulis catatanmu dari kajian ini..."
          className={`${garis} min-h-40 whitespace-pre-wrap empty:before:text-arang/50 empty:before:content-[attr(data-isi)]`}
          onPaste={(e) => { e.preventDefault(); document.execCommand("insertText", false, e.clipboardData.getData("text/plain")); }} />
        <div className="flex gap-2">{LABEL.map((l) => <button key={l} onClick={() => setF({ ...f, label: l })} className={`rounded-full border border-arang px-3 py-1 ${f.label === l ? "bg-oranye text-arang" : ""}`}>{l}</button>)}</div>
        {titik(f.penanda, (w) => setF({ ...f, penanda: w }))}
        <button className="rounded-full bg-oranye px-6 py-2 font-semibold" onClick={kirim}>Simpan Catatan</button>
        {f.id !== 0 && <button className="ml-3 underline" onClick={() => { setF(kosong); editor.current!.innerHTML = ""; }}>Batal edit</button>}
        <p role="status" className="text-sm">{pesan}</p>
      </div>

      {acak && <button onClick={() => lompat(acak.id)} className="mt-3 w-full rounded-2xl bg-aprikot p-4 text-left text-arang">Baca ulang hari ini: <b>{judulDari(acak)}</b></button>}
      <input type="search" className={`${garis} mt-4`} aria-label="Cari catatan" placeholder="Cari judul atau isi" value={cari} onChange={(e) => setCari(e.target.value)} />
      <div className="mt-2 flex flex-wrap gap-2 text-sm">
        {["", ...Object.keys(PENANDA)].map((n) => <button key={n} onClick={() => setSaring(n)} className={`rounded-full border px-3 py-1 ${saring === n ? "border-arang font-semibold" : "border-arang/20"}`} style={{ background: PENANDA[n], color: n ? "#222" : undefined }}>{n || "Semua"}</button>)}
      </div>

      {hasil.map((c) => {
        const buka = terbuka === c.id, url = alamat(c.link ?? ""), yt = youtube(url);
        return (
          <article id={`c${c.id}`} key={c.id} className="relative mt-4 rounded-2xl border border-aprikot bg-white p-4 text-arang">
            {c.penanda && <span aria-hidden className="absolute -right-3 top-4 h-10 w-6 rounded-r-md shadow" style={{ background: PENANDA[c.penanda] }} />}
            <h2 className="pr-3 font-semibold">{judulDari(c)}</h2>
            <p className="text-xs">{c.label ?? "Lainnya"} • {c.tgl}</p>
            {yt && <img src={`https://img.youtube.com/vi/${yt}/mqdefault.jpg`} alt="" className="mt-2 w-full rounded-xl" onError={(e) => (e.currentTarget.style.display = "none")} />}
            {url && <a href={url} target="_blank" rel="noopener noreferrer" className="mt-1 block break-all text-sm underline">{c.link}</a>}
            <div className={`mt-2 whitespace-pre-wrap ${buka ? "" : "max-h-20 overflow-hidden"}`} dangerouslySetInnerHTML={{ __html: c.html ? bersih(c.html) : aman(c.teks) }} />
            <div className="mt-2 flex gap-4 text-sm underline">
              <button onClick={() => setTerbuka(buka ? 0 : c.id)}>{buka ? "Tutup" : "Buka"}</button>
              <button onClick={() => ubah(c)}>Edit</button>
              <button onClick={() => (hapus === c.id ? simpan(daftar.filter((x) => x.id !== c.id)) : setHapus(c.id))}>{hapus === c.id ? "Ketuk lagi untuk menghapus" : "Hapus"}</button>
            </div>
            {buka && <div className="mt-3">{titik(c.penanda ?? "", (w) => simpan(daftar.map((x) => (x.id === c.id ? { ...x, penanda: w } : x))))}</div>}
          </article>
        );
      })}

      <div className="fixed right-0 top-1/4 z-10 flex max-h-[50vh] flex-col gap-1 overflow-y-auto">
        {urut.filter((c) => c.penanda).map((c) => <button key={c.id} aria-label={`Buka ${judulDari(c)}`} title={judulDari(c)} onClick={() => lompat(c.id)} className="h-9 w-5 shrink-0 rounded-l-md shadow" style={{ background: PENANDA[c.penanda!] }} />)}
      </div>
    </div>
  );
}
