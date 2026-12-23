import Link from "next/link";
import { notFound } from "next/navigation";
import { FITUR, type Slug } from "@/lib/fitur";

export default async function Halaman({ params }: { params: Promise<{ fitur: string }> }) {
  const { fitur } = await params;
  if (!(fitur in FITUR)) notFound();
  const f = FITUR[fitur as Slug];
  return (
    <>
      <Link href="/" className="underline">Kembali</Link>
      <h1 className="mt-6 text-3xl font-semibold">{f.nama}</h1>
      <p className="mt-1">{f.ket}</p>
      <p className="mt-8 rounded-2xl border border-arang/20 p-5">Fitur ini belum dibuat. Sebentar lagi, ya.</p>
    </>
  );
}
