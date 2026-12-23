"use client";
import { useEffect, useState } from "react";
import { createClient, type Session } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const anon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const db = url && anon ? createClient(url, anon) : null;
const KUNCI = ["doa", "catatan", "lokasi", "muhasabah", "kisah", "sedekah", "kartu", "skor"];
const bersihkan = () => [...KUNCI, ...KUNCI.map((k) => "sync:" + k), "pemilik", "pin"].forEach((k) => localStorage.removeItem(k));

async function kirim(uid: string) {
  for (const k of KUNCI) {
    const v = localStorage.getItem(k);
    if (v === null || v === localStorage.getItem("sync:" + k)) continue;
    const { error } = await db!.from("data_pengguna").upsert({ user_id: uid, kunci: k, isi: v });
    if (!error) localStorage.setItem("sync:" + k, v);
  }
}

async function ambil(uid: string) {
  const pemilik = localStorage.getItem("pemilik");
  if (pemilik && pemilik !== uid) bersihkan();
  const { data, error } = await db!.from("data_pengguna").select("kunci, isi");
  if (!error) for (const { kunci, isi } of data) {
    const lokal = localStorage.getItem(kunci);
    const lama = localStorage.getItem("sync:" + kunci);
    // Perubahan di HP yang belum terkirim jangan sampai tertimpa
    if (lokal !== null && lama !== null && lokal !== lama) continue;
    localStorage.setItem(kunci, isi);
    localStorage.setItem("sync:" + kunci, isi);
  }
  localStorage.setItem("pemilik", uid);
  await kirim(uid);
}

export default function Akun({ children }: { children: React.ReactNode }) {
  const [sesi, setSesi] = useState<Session | null | undefined>(undefined);
  const [siap, setSiap] = useState("");
  const uid = sesi?.user.id;

  useEffect(() => {
    if (!db) return;
    const { data } = db.auth.onAuthStateChange((_, s) => setSesi(s));
    return () => data.subscription.unsubscribe();
  }, []);
  useEffect(() => {
    if (!uid) return;
    ambil(uid).finally(() => setSiap(uid));
    const t = setInterval(() => kirim(uid), 3000);
    return () => clearInterval(t);
  }, [uid]);

  if (!db) return <>{children}</>; // Supabase belum diatur
  if (sesi === undefined || (sesi && siap !== uid)) return <p>Sebentar, ya…</p>;
  if (!sesi)
    return (
      <div className="flex min-h-[80vh] flex-col items-center justify-center text-center">
        <img src="/logo.png" alt="Logo Imanify" className="w-44" />
        <h1 className="mt-6 text-4xl font-semibold">Imanify</h1>
        <p className="mt-2">Masuk supaya catatanmu tersimpan di akunmu.</p>
        <button className="mt-8 rounded-full bg-oranye px-8 py-3 font-semibold"
          onClick={() => db.auth.signInWithOAuth({ provider: "google", options: { redirectTo: window.location.origin } })}>Masuk dengan Google</button>
      </div>
    );
  return (
    <>
      {children}
      <button className="mt-10 text-sm underline" onClick={async () => {
        await kirim(uid!);
        const belum = KUNCI.some((k) => localStorage.getItem(k) !== localStorage.getItem("sync:" + k));
        if (belum) return alert("Ada data yang belum tersimpan. Cek internet lalu coba lagi.");
        bersihkan();
        await db.auth.signOut();
        window.location.href = "/";
      }}>Keluar dari akun</button>
    </>
  );
}
