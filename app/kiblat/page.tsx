"use client";
import { useEffect, useState } from "react";
import { lokasi } from "@/lib/alarm";

export default function Kiblat() {
  const [arah, setArah] = useState<number | null>(null);
  const [hadap, setHadap] = useState<number | null>(null);
  const [nama, setNama] = useState("");
  useEffect(() => {
    const l = lokasi(), r = Math.PI / 180, d = (39.8262 - l.lng) * r;
    setNama(l.nama);
    setArah((Math.atan2(Math.sin(d), Math.cos(l.lat * r) * Math.tan(21.4225 * r) - Math.sin(l.lat * r) * Math.cos(d)) / r + 360) % 360);
  }, []);
  const sensor = (e: DeviceOrientationEvent) => {
    const ios = (e as DeviceOrientationEvent & { webkitCompassHeading?: number }).webkitCompassHeading;
    if (ios !== undefined) setHadap(ios);
    else if (e.absolute && e.alpha !== null) setHadap(360 - e.alpha);
  };
  const mulai = async () => {
    const D = window.DeviceOrientationEvent as unknown as { requestPermission?: () => Promise<string> };
    if (D?.requestPermission && (await D.requestPermission()) !== "granted") return;
    window.addEventListener("deviceorientationabsolute" as "deviceorientation", sensor);
    window.addEventListener("deviceorientation", sensor);
  };
  if (arah === null) return null;
  return (
    <div className="text-center">
      <h1 className="text-3xl font-semibold">Kiblat</h1>
      <p>{nama}: {Math.round(arah)}° dari utara</p>
      <div className="mx-auto mt-6 flex h-60 w-60 items-center justify-center rounded-full border-8 border-aprikot">
        <span className="text-8xl text-oranye transition-transform" style={{ transform: `rotate(${arah - (hadap ?? 0)}deg)` }}>↑</span>
      </div>
      <button className="mt-6 rounded-full bg-oranye px-6 py-3 font-semibold" onClick={mulai}>Nyalakan kompas</button>
      <p className="mt-3 text-sm">{hadap === null ? "Kalau panah belum ikut bergerak, sensor kompas belum tersedia. Pakai derajat di atas dengan aplikasi kompas." : "Letakkan HP mendatar, jauh dari benda logam."}</p>
    </div>
  );
}
