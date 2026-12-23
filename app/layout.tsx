import type { Metadata, Viewport } from "next";
import { Lora, Amiri } from "next/font/google";
import "./globals.css";
import Akun from "@/components/Akun";
import Nav from "@/components/Nav";
import Pengingat from "@/components/Pengingat";

const lora = Lora({ subsets: ["latin"], variable: "--font-lora" });
const amiri = Amiri({ subsets: ["arabic"], weight: ["400", "700"], variable: "--font-amiri" });

export const metadata: Metadata = {
  title: "Imanify",
  description: "Teman ibadah harianmu",
  appleWebApp: { capable: true, title: "Imanify" },
  icons: { apple: "/icon-192.png" },
};
export const viewport: Viewport = { themeColor: "#FFF3E2" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`${lora.variable} ${amiri.variable}`}>
      <body>
        <Pengingat />
        <main className="mx-auto max-w-md px-5 pt-6 pb-28"><Akun>{children}</Akun></main>
        <Nav />
      </body>
    </html>
  );
}
