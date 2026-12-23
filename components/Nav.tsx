"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
const NAV = [["/", "beranda", "Beranda"], ["/kiblat", "kiblat", "Kiblat"], ["/al-quran", "quran-nav", "Al-Qur’an"], ["/notifikasi", "notifikasi", "Notifikasi"], ["/profil", "profil", "Profil"]];
export default function Nav() {
  const p = usePathname();
  return (
    <nav className="fixed inset-x-0 bottom-0 z-20 border-t border-arang/10 bg-white pb-[env(safe-area-inset-bottom)] text-arang">
      <div className="mx-auto grid max-w-md grid-cols-5">
        {NAV.map(([href, ikon, nama]) => (
          <Link key={href} href={href} aria-current={p === href ? "page" : undefined} className={`flex flex-col items-center py-2 text-xs ${p === href ? "border-t-4 border-oranye font-semibold" : "border-t-4 border-transparent opacity-60"}`}>
            <img src={`/menu/${ikon}.png`} alt="" className="h-6 w-6 object-contain" />{nama}
          </Link>
        ))}
      </div>
    </nav>
  );
}
