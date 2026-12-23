"use client";
import { useEffect, useState } from "react";
import PengaturanWaktu, { Baris, Saklar, kartu, useSetelan } from "@/components/Waktu";

const KUNCI = ["doa", "catatan", "lokasi", "muhasabah", "kisah", "sedekah", "kartu", "skor", "quran-tanda", "quran-terakhir", "quran-ukuran", "setelan"];
const OBJEK = ["lokasi", "muhasabah", "skor", "quran-terakhir", "quran-ukuran", "setelan"];
const QARI = { "01": "Abdullah Al-Juhany", "02": "Abdul Muhsin Al-Qasim", "03": "Abdurrahman As-Sudais", "04": "Ibrahim Al-Dossari", "05": "Misyari Rasyid Al-Afasy" };
const INFO = [
  ["Pusat Bantuan", "Jadwal tidak pas: cek lokasi atau atur koreksi menit. Notifikasi tidak muncul: izinkan di browser dan biarkan website terbuka. Untuk bantuan lain, hubungi pembuat Imanify."],
  ["Kebijakan Privasi & Ketentuan", "Catatan, doa, dan setelan disimpan di browser HP ini. Lokasi dipakai di HP untuk menghitung jadwal dan kiblat. Data Al-Qur’an dan audio diambil dari equran.id, gambar video dari YouTube, dan website dihosting di Vercel; layanan itu bisa mencatat alamat IP. PIN hanya mengunci tampilan, bukan enkripsi. Jadwal dan isi ibadah sebaiknya dicocokkan dengan sumber resmi."],
  ["Tentang Aplikasi", "Imanify versi 1.3. Teman kecil untuk pulang ke hati."],
];

export default function Profil() {
  const [s, ubah] = useSetelan();
  const [nama, setNama] = useState("");
  const [edit, setEdit] = useState(false);
  const [sejak, setSejak] = useState("");
  const [ukuran, setUkuran] = useState(30);
  const [pin, setPin] = useState("");
  const [ketik, setKetik] = useState("");
  const [pesan, setPesan] = useState("");
  useEffect(() => {
    const p = localStorage.getItem("pertama") || new Date().toISOString();
    localStorage.setItem("pertama", p);
    setSejak(new Date(p).toLocaleDateString("id-ID", { dateStyle: "long" }));
    setNama(localStorage.getItem("nama") || "");
    setPin(localStorage.getItem("pin-catatan") || "");
    setUkuran(+(localStorage.getItem("quran-ukuran") || 30));
  }, []);

  const aturPin = () => {
    if (pin) {
      if (ketik !== pin) return setPesan("Masukkan PIN lama dengan benar untuk mematikan kunci.");
      localStorage.removeItem("pin-catatan");
      setPin("");
      setPesan("Kunci dimatikan.");
    } else {
      if (!/^\d{4}$/.test(ketik)) return setPesan("PIN harus 4 angka.");
      localStorage.setItem("pin-catatan", ketik);
      setPin(ketik);
      setPesan("Kunci aktif. Ingat baik-baik, PIN tidak bisa dipulihkan.");
    }
    setKetik("");
  };
  const ekspor = () => {
    const kunci = pin || JSON.parse(localStorage.getItem("pin") || '""');
    if (kunci && window.prompt("Masukkan PIN untuk mengekspor") !== kunci) return setPesan("PIN belum tepat.");
    const data = Object.fromEntries(KUNCI.map((k) => [k, localStorage.getItem(k)]).filter(([, v]) => v !== null));
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([JSON.stringify({ imanify: 1, data })], { type: "application/json" }));
    a.download = "imanify-backup.json";
    a.click();
  };
  const impor = async (file?: File) => {
    if (!file) return;
    try {
      const x = JSON.parse(await file.text());
      if (x.imanify !== 1) throw new Error();
      const isi = KUNCI.filter((k) => typeof x.data[k] === "string").map((k) => {
        const v = JSON.parse(x.data[k]);
        if (!v && v !== 0) throw new Error();
        if (!OBJEK.includes(k) && !Array.isArray(v)) throw new Error();
        return [k, x.data[k]];
      });
      if (!window.confirm("Data di HP ini akan ditimpa isi file. Lanjutkan?")) return;
      isi.forEach(([k, v]) => localStorage.setItem(k, v));
      window.location.reload();
    } catch { setPesan("File cadangan tidak bisa dibaca."); }
  };

  return (
    <>
      <h1 className="text-center text-2xl font-semibold">Setelan</h1>
      <div className={`${kartu} mt-4 flex items-center gap-3 p-3`}>
        <img src="/maskot/banner/pagi.png" alt="" className="h-16 w-16 rounded-full bg-arang object-contain p-1" />
        <div className="min-w-0 flex-1">
          {edit ? <input autoFocus aria-label="Nama" maxLength={30} value={nama} onChange={(e) => { setNama(e.target.value); localStorage.setItem("nama", e.target.value); }} className="w-full rounded-lg border p-1" /> : <p className="font-semibold">{nama || "Pengguna Imanify"}</p>}
          <p className="text-xs">Pertama dibuka {sejak}</p>
        </div>
        <button className="rounded-lg border border-oranye px-2 py-1 text-sm" onClick={() => setEdit(!edit)}>{edit ? "Selesai" : "Edit Profil"}</button>
      </div>

      <PengaturanWaktu />

      <h2 className="mb-2 mt-5 font-semibold">PREFERENSI FITUR & IBADAH</h2>
      <div className={kartu}>
        <Baris judul="Al-Qur’an & Audio" ket="Terjemahan Kemenag RI"><select aria-label="Qari" className="w-36" value={s.qari} onChange={(e) => ubah({ qari: e.target.value })}>{Object.entries(QARI).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></Baris>
        <Baris judul="Ukuran tulisan Arab"><input type="range" aria-label="Ukuran Arab" min={22} max={48} value={ukuran} className="accent-oranye" onChange={(e) => { setUkuran(+e.target.value); localStorage.setItem("quran-ukuran", e.target.value); }} /></Baris>
        <Baris judul="Pengingat Dzikir Pagi Petang" ket="Perlu pengingat di atas aktif"><Saklar nama="Dzikir" on={s.dzikir} ubah={() => ubah({ dzikir: !s.dzikir })} /></Baris>
        {s.dzikir && <Baris judul="Jam pagi & petang"><div className="flex flex-col gap-1">{(["pagi", "petang"] as const).map((k) => <input key={k} type="time" aria-label={k} value={s[k]} onChange={(e) => ubah({ [k]: e.target.value })} />)}</div></Baris>}
        <Baris judul="Tasbih Digital: getar"><Saklar nama="Getar" on={s.getar} ubah={() => ubah({ getar: !s.getar })} /></Baris>
        <Baris judul="Tasbih Digital: suara ketukan"><Saklar nama="Suara" on={s.suara} ubah={() => ubah({ suara: !s.suara })} /></Baris>
        <Baris judul="Catatan Hati (Privasi)" ket={pin ? "Terkunci PIN" : "Pasang PIN 4 angka"}>
          <div className="flex gap-1"><input type="password" inputMode="numeric" maxLength={4} aria-label="PIN" placeholder="PIN" value={ketik} onChange={(e) => setKetik(e.target.value)} className="w-16 rounded-lg border p-1 text-center" /><button className="rounded-lg bg-aprikot px-2" onClick={aturPin}>{pin ? "Matikan" : "Pasang"}</button></div>
        </Baris>
        <Baris judul="Persiapan Ramadhan" ket="Segera hadir">🔒</Baris>
      </div>
      <p role="status" className="mt-2 text-sm">{pesan}</p>

      <h2 className="mb-2 mt-5 font-semibold">UMUM & APLIKASI</h2>
      <div className={kartu}>
        <Baris judul="Tema & Tampilan" ket="Mode Terang Oranye Imanify (satu-satunya tema saat ini)" />
        <Baris judul="Bahasa" ket="Bahasa Indonesia" />
        <Baris judul="Backup Data" ket="File tidak terenkripsi, simpan baik-baik"><button className="rounded-lg bg-aprikot px-3 py-1" onClick={ekspor}>Export</button></Baris>
        <label className="block p-3 text-sm">Import file cadangan<input type="file" accept=".json,application/json" className="mt-1 block w-full" onChange={(e) => impor(e.target.files?.[0])} /></label>
      </div>

      <h2 className="mb-2 mt-5 font-semibold">BANTUAN & INFORMASI</h2>
      <div className={kartu}>{INFO.map(([j, t]) => <details key={j} className="border-b border-arang/10 p-3"><summary className="font-semibold">{j}</summary><p className="mt-2 text-sm">{t}</p></details>)}</div>
    </>
  );
}
