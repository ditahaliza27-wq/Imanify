"use client";
import { useRef, useState } from "react";

export const MODE = [
  { nama: "Pagi", file: "pagi", sapaan: "Selamat pagi. Yuk, mulai dengan satu ayat." },
  { nama: "Siang", file: "siang", sapaan: "Selamat siang. Istirahat sebentar, dzikir dulu yuk." },
  { nama: "Malam", file: "malam", sapaan: "Selamat malam. Waktunya Tutup Hari dan muhasabah." },
];
const UCAPAN = ["Assalamualaikum!", "Semangat ya hari ini", "Yuk dzikir sebentar", "Allah sayang kamu"];

export default function Banner({ mode, pilih }: { mode: number; pilih: (i: number) => void }) {
  const [klik, setKlik] = useState(0);
  const [balon, setBalon] = useState("");
  const [gagal, setGagal] = useState("");
  const jeda = useRef<ReturnType<typeof setTimeout>>(undefined);
  const m = MODE[mode];
  const sentuh = () => {
    const daftar = mode === 2 ? [...UCAPAN, "Waktunya istirahat"] : UCAPAN;
    setBalon(daftar[klik % daftar.length]);
    setKlik(klik + 1);
    clearTimeout(jeda.current);
    jeda.current = setTimeout(() => setBalon(""), 2000);
  };
  return (
    <header className="banner">
      <div className="teks">
        <h1>Imanify</h1>
        <p>{m.sapaan}</p>
        <div className="mode">{MODE.map((x, i) => <button key={x.nama} aria-pressed={i === mode} onClick={() => pilih(i)}>{x.nama}</button>)}</div>
      </div>
      <button className={`mk ${m.file}`} onClick={sentuh} aria-label="Sapa maskot">
        {balon && <span className="balon" role="status">{balon}</span>}
        <span key={klik} className={`lompat ${klik ? "aktif" : ""}`}>
          <span className="gerak">
            {gagal === m.file ? <span className="bulat" /> : <img src={`/maskot/banner/${m.file}.png`} alt="" onError={() => setGagal(m.file)} />}
          </span>
        </span>
        {mode === 2 && ["b1", "b2", "b3"].map((b) => <i key={b} className={`bintang ${b}`}>✦</i>)}
      </button>
    </header>
  );
}
