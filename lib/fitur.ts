export const FITUR = {
  waktu: { nama: "Waktu", ket: "Jadwal sholat dan pengingat" },
  doa: { nama: "Doa", ket: "Doa yang sedang kamu langitkan" },
  "catatan-hati": { nama: "Catatan Hati", ket: "Buku tadabbur pribadimu" },
  tenang: { nama: "Tenang", ket: "Dzikir sesuai isi hati" },
  "tutup-hari": { nama: "Tutup Hari", ket: "Muhasabah sebelum tidur" },
  kisah: { nama: "Kisah", ket: "Bacaan singkat penuh teladan" },
  sedekah: { nama: "Sedekah", ket: "Kebaikan diam-diam" },
  ingat: { nama: "Ingat", ket: "Ulangi ayat yang kamu pelajari" },
} as const;

export type Slug = keyof typeof FITUR;
