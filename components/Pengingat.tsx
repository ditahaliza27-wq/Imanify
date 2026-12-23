"use client";
import { useEffect } from "react";
import { setelan } from "@/lib/setelan";
import { jadwal } from "@/lib/hitung.js";
import { beriTahu, lokasi } from "@/lib/alarm";

export default function Pengingat() {
  useEffect(() => {
    navigator.serviceWorker?.register("/sw.js");
    const cek = () => {
      if (localStorage.getItem("notif") !== "1") return;
      // Pengingat muhasabah mulai jam 20.30, sekali semalam
      const kini = new Date(), hari = kini.toLocaleDateString("sv-SE");
      if (kini.getHours() * 60 + kini.getMinutes() >= 1230 && localStorage.getItem("malam") !== hari && !JSON.parse(localStorage.getItem("muhasabah") || "{}")[hari]) {
        localStorage.setItem("malam", hari);
        beriTahu("Sebelum tidur, yuk Tutup Hari");
      }
      const s = setelan(), jam = kini.toTimeString().slice(0, 5);
      for (const [waktu, jamnya] of [["pagi", s.pagi], ["petang", s.petang]]) {
        if (s.dzikir && jam === jamnya && localStorage.getItem("dzikir-" + waktu) !== hari) {
          localStorage.setItem("dzikir-" + waktu, hari);
          beriTahu(`Waktunya dzikir ${waktu}`);
        }
      }
      const l = lokasi();
      for (const [nama, w] of jadwal(l.lat, l.lng, new Date())) {
        if (nama === "Terbit" || !setelan().adzan[nama]) continue;
        const lewat = Date.now() - w.getTime();
        const kunci = w.toISOString();
        if (lewat >= 0 && lewat < 60000 && localStorage.getItem("terakhir") !== kunci) {
          localStorage.setItem("terakhir", kunci);
          beriTahu(`Sudah masuk waktu ${nama}`);
        }
      }
    };
    const t = setInterval(cek, 10000);
    return () => clearInterval(t);
  }, []);
  return null;
}
