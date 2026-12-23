"use client";
import { Ayat, Teks } from "@/components/Bacaan";
type L = { judul: string; gerak: string; sumber: string; t?: [string, string, string]; q?: number };
const L: L[] = [
  { judul: "Niat dan Takbiratul Ihram", gerak: "Berdiri menghadap kiblat, niat di hati, angkat tangan sejajar bahu atau telinga, lalu bersedekap.", sumber: "HR Bukhari no. 757, Muslim no. 397", t: ["اللَّهُ أَكْبَرُ", "Allahu akbar", "Allah Mahabesar."] },
  { judul: "Doa Iftitah", gerak: "Dibaca pelan sebelum Al-Fatihah.", sumber: "HR Bukhari no. 744, Muslim no. 598", t: ["اللَّهُمَّ بَاعِدْ بَيْنِي وَبَيْنَ خَطَايَايَ كَمَا بَاعَدْتَ بَيْنَ الْمَشْرِقِ وَالْمَغْرِبِ، اللَّهُمَّ نَقِّنِي مِنَ الْخَطَايَا كَمَا يُنَقَّى الثَّوْبُ الْأَبْيَضُ مِنَ الدَّنَسِ، اللَّهُمَّ اغْسِلْ خَطَايَايَ بِالْمَاءِ وَالثَّلْجِ وَالْبَرَدِ", "Allahumma ba'id baini wa baina khathayaya kama ba'adta bainal masyriqi wal maghrib. Allahumma naqqini minal khathaya kama yunaqqats tsaubul abyadhu minad danas. Allahummaghsil khathayaya bil ma'i wats tsalji wal barad", "Ya Allah, jauhkan aku dari kesalahanku sejauh timur dan barat, bersihkan aku seperti kain putih dari kotoran, dan cucilah kesalahanku dengan air, salju, dan embun."] },
  { judul: "Al-Fatihah", gerak: "Baca ta'awudz, lalu Al-Fatihah. Pada dua rakaat pertama, lanjutkan dengan surah atau ayat lain.", sumber: "HR Bukhari no. 756, Muslim no. 394", q: 1 },
  { judul: "Ruku' (3x)", gerak: "Takbir, bungkukkan badan dengan punggung rata, tangan di lutut.", sumber: "HR Muslim no. 772", t: ["سُبْحَانَ رَبِّيَ الْعَظِيمِ", "Subhana rabbiyal 'azhim", "Mahasuci Tuhanku Yang Mahaagung."] },
  { judul: "I'tidal", gerak: "Bangkit sampai berdiri tegak.", sumber: "HR Bukhari no. 789, Muslim no. 392", t: ["سَمِعَ اللَّهُ لِمَنْ حَمِدَهُ، رَبَّنَا وَلَكَ الْحَمْدُ", "Sami'allahu liman hamidah, rabbana wa lakal hamd", "Allah mendengar orang yang memuji-Nya. Ya Tuhan kami, bagi-Mu segala puji."] },
  { judul: "Sujud (3x)", gerak: "Takbir, sujud pada dahi dan hidung, dua telapak tangan, dua lutut, dan ujung kedua kaki.", sumber: "HR Muslim no. 772, Bukhari no. 812", t: ["سُبْحَانَ رَبِّيَ الْأَعْلَى", "Subhana rabbiyal a'la", "Mahasuci Tuhanku Yang Mahatinggi."] },
  { judul: "Duduk di antara dua sujud", gerak: "Duduk tenang, lalu sujud kedua seperti sebelumnya. Setelah itu bangkit ke rakaat berikutnya.", sumber: "HR Abu Dawud no. 874, Ibnu Majah no. 897", t: ["رَبِّ اغْفِرْ لِي، رَبِّ اغْفِرْ لِي", "Rabbighfirli, rabbighfirli", "Ya Tuhanku, ampunilah aku."] },
  { judul: "Tasyahud", gerak: "Duduk setelah rakaat kedua dan pada rakaat terakhir.", sumber: "HR Bukhari no. 831, Muslim no. 402", t: ["التَّحِيَّاتُ لِلَّهِ وَالصَّلَوَاتُ وَالطَّيِّبَاتُ، السَّلَامُ عَلَيْكَ أَيُّهَا النَّبِيُّ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ، السَّلَامُ عَلَيْنَا وَعَلَى عِبَادِ اللَّهِ الصَّالِحِينَ، أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ", "Attahiyyatu lillahi wash shalawatu wath thayyibat. Assalamu 'alaika ayyuhan nabiyyu wa rahmatullahi wa barakatuh. Assalamu 'alaina wa 'ala 'ibadillahish shalihin. Asyhadu alla ilaha illallah wa asyhadu anna Muhammadan 'abduhu wa rasuluh", "Segala penghormatan, sholat, dan kebaikan milik Allah. Keselamatan, rahmat, dan berkah untuk Nabi. Keselamatan untuk kami dan hamba Allah yang saleh. Aku bersaksi tiada Tuhan selain Allah, dan Muhammad hamba serta utusan-Nya."] },
  { judul: "Shalawat", gerak: "Dibaca setelah tasyahud akhir.", sumber: "HR Bukhari no. 3370", t: ["اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا صَلَّيْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ، اللَّهُمَّ بَارِكْ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا بَارَكْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ", "Allahumma shalli 'ala Muhammad wa 'ala ali Muhammad kama shallaita 'ala Ibrahim wa 'ala ali Ibrahim, innaka hamidum majid. Allahumma barik 'ala Muhammad wa 'ala ali Muhammad kama barakta 'ala Ibrahim wa 'ala ali Ibrahim, innaka hamidum majid", "Ya Allah, limpahkan shalawat dan berkah kepada Muhammad dan keluarganya, sebagaimana kepada Ibrahim dan keluarganya. Sungguh Engkau Maha Terpuji, Mahamulia."] },
  { judul: "Salam", gerak: "Menoleh ke kanan, lalu ke kiri.", sumber: "HR Abu Dawud no. 996", t: ["السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ", "Assalamu'alaikum wa rahmatullah", "Semoga keselamatan dan rahmat Allah untuk kalian."] },
];
export default function Panduan() {
  return (
    <>
      <h1 className="text-3xl font-semibold">Panduan Sholat</h1>
      <p className="text-sm">Ada beberapa versi bacaan yang sah, dan urusan seperti qunut berbeda antar mazhab. Ikuti bimbingan gurumu. Teks selain Al-Fatihah belum dicocokkan dengan sumber tertulis.</p>
      {L.map((l, i) => (
        <article key={l.judul} className="mt-4 rounded-2xl border border-aprikot bg-white p-4 text-arang">
          <h2 className="font-semibold">{i + 1}. {l.judul}</h2>
          <p className="mb-2 text-sm">{l.gerak}</p>
          {l.q ? <Ayat s={l.q} /> : <Teks arab={l.t![0]} latin={l.t![1]} arti={l.t![2]} />}
          <p className="mt-1 text-xs">Sumber: {l.sumber}</p>
        </article>
      ))}
    </>
  );
}
