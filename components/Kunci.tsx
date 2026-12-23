"use client";
import { useEffect, useState } from "react";
export default function Kunci({ children }: { children: React.ReactNode }) {
  const [pin, setPin] = useState<string | null>(null);
  const [ketik, setKetik] = useState("");
  useEffect(() => setPin(localStorage.getItem("pin-catatan") ?? ""), []);
  if (pin === null) return null;
  if (!pin || ketik === pin) return <>{children}</>;
  return (
    <div className="text-center">
      <h1 className="text-2xl font-semibold">🔒 Catatan terkunci</h1>
      <input type="password" inputMode="numeric" maxLength={4} aria-label="PIN" placeholder="PIN" value={ketik} onChange={(e) => setKetik(e.target.value)} className="mt-4 w-32 rounded-xl border border-arang/30 p-3 text-center" />
      {ketik.length === 4 && <p className="mt-2">PIN belum tepat.</p>}
    </div>
  );
}
