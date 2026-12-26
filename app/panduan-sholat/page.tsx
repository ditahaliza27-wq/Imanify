"use client";
import { useState } from "react";
import { Ayat, Teks } from "@/components/Bacaan";

type T = [string, string, string];
type L = [judul: string, gerak: string, isi: T[] | number | null];

const takbir: T = ["اللَّهُ أَكْبَرُ", "Allahu akbar", "Allah Maha Besar."];
const wajjahtu: T = ["اللَّهُ أَكْبَرُ كَبِيرًا وَالْحَمْدُ لِلَّهِ كَثِيرًا وَسُبْحَانَ اللَّهِ بُكْرَةً وَأَصِيلًا، إِنِّي وَجَّهْتُ وَجْهِيَ لِلَّذِي فَطَرَ السَّمَاوَاتِ وَالْأَرْضَ حَنِيفًا مُسْلِمًا وَمَا أَنَا مِنَ الْمُشْرِكِينَ، إِنَّ صَلَاتِي وَنُسُكِي وَمَحْيَايَ وَمَمَاتِي لِلَّهِ رَبِّ الْعَالَمِينَ، لَا شَرِيكَ لَهُ وَبِذَلِكَ أُمِرْتُ وَأَنَا مِنَ الْمُسْلِمِينَ", "Allaahu akbaru kabiiraw walhamdu lillaahi katsiraw wa subhaanallaahi bukrataw wa ashiilaa. Innii wajjahtu wajhiya lilladzii fatharas samaawaati wal ardha haniifam musliman wa maa ana minal musyrikiin. Inna shalaatii wa nusukii wa mahyaaya wa mamaatii lillaahi rabbil 'aalamiin. Laa syariika lahu wa bidzaalika umirtu wa ana minal muslimiin.", "Allah Maha Besar, segala puji bagi Allah, Maha Suci Allah pagi dan petang. Kuhadapkan wajahku kepada Pencipta langit dan bumi. Salatku, ibadahku, hidup dan matiku hanya untuk Allah, tidak ada sekutu bagi-Nya."];
const baid: T = ["اللَّهُمَّ بَاعِدْ بَيْنِي وَبَيْنَ خَطَايَايَ كَمَا بَاعَدْتَ بَيْنَ الْمَشْرِقِ وَالْمَغْرِبِ اللَّهُمَّ نَقِّنِي مِنْ خَطَايَايَ كَمَا يُنَقَّى الثَّوْبُ الْأَبْيَضُ مِنْ الدَّنَسِ اللَّهُمَّ اغْسِلْنِي مِنْ خَطَايَايَ بِالْمَاءِ وَالثَّلْجِ وَالْبَرَدِ", "Allaahumma baa'id bainii wa baina khathaayaaya kamaa baa'adta bainal masyriqi wal maghrib. Allaahumma naqqinii minal khathaayaa kamaa yunaqqats tsaubul abyadlu minad danas. Allaahummaghsil khathaayaaya bil maa-i wats tsalji wal barad.", "Ya Allah, jauhkan aku dari dosa-dosaku seperti timur dan barat, bersihkan aku seperti kain putih dari kotoran, dan cucilah dosaku dengan air, salju, dan embun."];
const ruku: T = ["سُبْحَانَ رَبِّيَ الْعَظِيْمِ وَبِحَمْدِهِ", "Subhaana rabbiyal 'azhiimi wa bihamdih (3x)", "Maha Suci Tuhanku yang Maha Agung dan segala puji bagi-Nya."];
const sami: T = ["سَمِعَ اللَّهُ لِمَنْ حَمِدَهُ", "Sami'allaahu liman hamidah", "Allah mendengar orang yang memuji-Nya."];
const rabbana: T = ["رَبَّنَا لَكَ الْحَمْدُ مِلْءَ السَّمَاوَاتِ وَمِلْءَ الْأَرْضِ وَمِلْءَ مَا شِئْتَ مِنْ شَيْءٍ بَعْدُ", "Rabbanaa lakal hamdu mil'us samaawaati wa mil'ul ardhi wa mil'u maa syi'ta min syai'in ba'du", "Ya Tuhan kami, bagi-Mu segala puji sepenuh langit, bumi, dan apa yang Engkau kehendaki."];
const pendek: T = ["رَبَّنَا لَكَ الْحَمْدُ", "Rabbanaa lakal hamdu", "Wahai Tuhan kami, bagi-Mu segala puji."];
const sujud: T = ["سُبْحَانَ رَبِّيَ الْأَعْلَى وَبِحَمْدِهِ", "Subhaana rabbiyal a'laa wa bihamdih (3x)", "Maha Suci Tuhanku Yang Maha Tinggi dan segala puji bagi-Nya."];
const duduk: T = ["رَبِّ اغْفِرْ لِي وَارْحَمْنِي وَاجْبُرْنِي وَارْفَعْنِي وَارْزُقْنِي وَاهْدِنِي وَعَافِنِي وَاعْفُ عَنِّي", "Rabbighfirlii warhamnii wajburnii warfa'nii warzuqnii wahdinii wa 'aafinii wa'fu 'annii", "Ya Tuhanku, ampuni, rahmati, cukupkan, angkat derajatku, beri rezeki, petunjuk, kesehatan, dan maafkan aku."];
const salam: T = ["السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ", "Assalaamu 'alaikum wa rahmatullaah", "Semoga keselamatan dan rahmat Allah tercurah kepada kalian."];

const AWAL = "التَّحِيَّاتُ الْمُبَارَكَاتُ الصَّلَوَاتُ الطَّيِّبَاتُ لِلَّهِ، السَّلَامُ عَلَيْكَ أَيُّهَا النَّبِيُّ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ، السَّلَامُ عَلَيْنَا وَعَلَى عِبَادِ اللَّهِ الصَّالِحِينَ، أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا رَسُولُ اللَّهِ";
const LAWAL = "Attahiyyaatul mubaarakaatush shalawaatuth thayyibaatu lillaah. Assalaamu 'alaika ayyuhan nabiyyu wa rahmatullaahi wa barakaatuh. Assalaamu 'alainaa wa 'alaa 'ibaadillaahish shaalihiin. Asyhadu allaa ilaaha illallaah wa asyhadu anna muhammadar rasuulullaah.";
const AARTI = "Segala penghormatan, keberkahan, dan kebaikan milik Allah. Keselamatan, rahmat, dan berkah untuk Nabi. Keselamatan untuk kami dan hamba Allah yang saleh. Aku bersaksi tiada Tuhan selain Allah dan Muhammad utusan Allah.";
const awal: T = [AWAL, LAWAL, AARTI];
const SARTI = "Ya Allah, limpahkan rahmat dan berkah kepada Nabi Muhammad dan keluarganya, sebagaimana kepada Nabi Ibrahim dan keluarganya. Sesungguhnya Engkau Maha Terpuji lagi Maha Mulia.";

const sDzuhur: T = ["اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا صَلَّيْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ، وَبَارِكْ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا بَارَكْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ فِي الْعَالَمِينَ إِنَّكَ حَمِيدٌ مَجِيدٌ", "Allaahumma shalli 'alaa muhammadin wa 'alaa aali muhammad, kamaa shallaita 'alaa ibraahiima wa 'alaa aali ibraahiim. Wa baarik 'alaa muhammadin wa 'alaa aali muhammad, kamaa baarakta 'alaa ibraahiima wa 'alaa aali ibraahiima fil 'aalamiina innaka hamiidum majiid.", SARTI];
const sIsya: T = ["اللَّهُمَّ صَلِّ عَلَى سَيِّدِنَا مُحَمَّدٍ وَعَلَى آلِ سَيِّدِنَا مُحَمَّدٍ كَمَا صَلَّيْتَ عَلَى سَيِّدِنَا إِبْرَاهِيمَ وَعَلَى آلِ سَيِّدِنَا إِبْرَاهِيمَ، وَبَارِكْ عَلَى سَيِّدِنَا مُحَمَّدٍ وَعَلَى آلِ سَيِّدِنَا مُحَمَّدٍ كَمَا بَارَكْتَ عَلَى سَيِّدِنَا إِبْرَاهِيمَ وَعَلَى آلِ سَيِّدِنَا إِبْرَاهِيمَ فِي الْعَالَمِينَ إِنَّكَ حَمِيدٌ مَجِيدٌ", "Allaahumma shalli 'alaa sayyidinaa Muhammad wa 'alaa aali sayyidinaa Muhammad, kamaa shallaita 'alaa sayyidinaa Ibraahiim wa 'alaa aali sayyidinaa Ibraahiim. Wa baarik 'alaa sayyidinaa Muhammad wa 'alaa aali sayyidinaa Muhammad, kamaa baarakta 'alaa sayyidinaa Ibraahiim wa 'alaa aali sayyidinaa Ibraahiim fil 'aalamiina innaka hamiidum majiid.", SARTI];
const sMaghrib: T = ["وَعَلَىٰ آلِ مُحَمَّدٍ، كَمَا صَلَّيْتَ عَلَىٰ سَيِّدِنَا إِبْرَاهِيمَ وَعَلَىٰ آلِ سَيِّدِنَا إِبْرَاهِيمَ، وَبَارِكْ عَلَىٰ مُحَمَّدٍ وَعَلَىٰ آلِ سَيِّدِنَا مُحَمَّدٍ، كَمَا بَارَكْتَ عَلَىٰ سَيِّدِنَا إِبْرَاهِيمَ وَعَلَىٰ آلِ سَيِّدِنَا إِبْرَاهِيمَ، فِي الْعَالَمِينَ إِنَّكَ حَمِيدٌ مَجِيدٌ", "Wa 'alaa aali sayyidinaa Muhammad. Kamaa shallaita 'alaa sayyidinaa Ibraahiim wa 'alaa aali sayyidinaa Ibraahiim. Wa baarik 'alaa Muhammad wa 'alaa aali sayyidinaa Muhammad. Kamaa baarakta 'alaa sayyidinaa Ibraahiim wa 'alaa aali sayyidinaa Ibraahiim. Fil 'aalamiina innaka hamiidum majiid.", SARTI];

const sSubuh: T = [sDzuhur[0].replace(" فِي الْعَالَمِينَ", ""), "Allaahumma shalli 'alaa muhammadin wa 'alaa aali muhammad, kamaa shallaita 'alaa ibraahiima wa 'alaa aali ibraahiim, wa baarik 'alaa muhammadin wa 'alaa aali muhammad, kamaa baarakta 'alaa ibraahiima wa 'alaa aali ibraahiim, innaka hamiidum majiid", SARTI];
const tSubuh: T = ["التَّحِيَّاتُ الْمُبَارَكَاتُ الصَّلَوَاتُ وَالطَّيِّبَاتُ لِلَّهِ السَّلَامُ عَلَيْكَ أَيُّهَا النَّبِيُّ وَرَحْمَةُ اللهِ وَبَرَكَاتُهُ السَّلَامُ عَلَيْنَا وَعَلَى عِبَادِ اللَّهِ الصَّالِحِينَ، أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ", "Attahiyyatul mubaarakaatush sholawatuth thayyibaatus lillaahi asalaamu 'alaika ayyuhan nabiyyu wa rahmatullahi wabarakaatuhu, Assalaamu 'alainaa wa 'alaa 'ibaadillaahish shaalihiin, asyhadu an laa ilaaha illa Allah wa asyhadu anna muhammadan 'abduhu wa rasuuluhu", "Segala penghormatan, keberkahan, shalawat dan kebaikan hanya milik Allah. Semoga keselamatan, rahmat dan berkah-Nya untukmu wahai Nabi, juga untuk kami dan hamba-hamba Allah yang baik. Aku bersaksi tiada Tuhan selain Allah yang Maha Esa dan tiada sekutu bagi-Nya. Aku bersaksi Muhammad adalah hamba dan utusan-Nya."];
const qunut: T = ["اللَّهُمَّ اهْدِنِي فِيمَنْ هَدَيْتَ وَعَافِنِي فِيمَنْ عَافَيْتَ وَتَوَلَّنِي فِيمَنْ تَوَلَّيْتَ وَبَارِكْ لِي فِيمَا أَعْطَيْتَ وَقِنِي شَرَّ مَا قَضَيْتَ إِنَّكَ تَقْضِي وَلَا يُقْضَى عَلَيْكَ وَإِنَّهُ لَا يَذِلُّ مَنْ وَالَيْتَ وَلَا يَعِزُّ مَنْ عَادَيْتَ تَبَارَكْتَ رَبَّنَا وَتَعَالَيْتَ", "Allahummah dinii fiiman hadait wa 'aafinii fiiman 'aafait wa tawallanii fiiman tawallait wa baarik lii fiima a'thait wa qinii maa qadhait innaka taqdhii wa laa yuqdhaa 'alaika wa innahu laa yadzillu man waalait wa laa ya'izzu man 'aadait tabaarakta rabbanaa wa ta'aalait", "Ya Allah, berilah aku petunjuk, kesehatan, dan perlindungan bersama orang yang Engkau beri. Berkahilah pemberian-Mu dan lindungi aku dari keburukan ketetapan-Mu. Engkaulah yang memutuskan. Tidak hina orang yang Engkau lindungi, tidak mulia orang yang Engkau musuhi. Maha Berkah dan Maha Tinggi Engkau."];

const niat = (ar: string, lt: string, siapa = "Sendiri"): T => [ar, lt, siapa];
const n = (fardu: string, rakaat: string, ekor: string) => `أُصَلِّي فَرْضَ ${fardu} ${rakaat} مُسْتَقْبِلَ الْقِبْلَةِ ${ekor} لِلَّهِ تَعَالَى`;
const E2 = "رَكْعَتَيْنِ", E3 = "ثَلَاثَ رَكَعَاتٍ", E4 = "أَرْبَعَ رَكَعَاتٍ";
const NIAT: Record<string, T[]> = {
  Subuh: [niat(n("الصُّبْحِ", E2, "أَدَاءً"), "Ushalli fardhash shubhi rak'ataini mustaqbilal qiblati adaa'an lillaahi ta'aala"), niat(n("الصُّبْحِ", E2, "أَدَاءً إِمَامًا"), "Usholli fardhos subhi rok'ataini mustaqbilal qiblati adaa-an imaaman lillaahi ta'aala", "Imam"), niat(n("الصُّبْحِ", E2, "أَدَاءً مَأْمُومًا"), "Usholli fardhos subhi rok'ataini mustaqbilal qiblati adaa-an ma'muman lillaahi ta'aala", "Makmum")],
  Dzuhur: [niat(n("الظُّهْرِ", E4, "أَدَاءً"), "Ushallii fardhazh zhuhri arba'a raka'aatin mustaqbilal qiblati adaa'an lillaahi ta'aalaa"), niat(n("الظُّهْرِ", E4, "إِمَامًا"), "Ushallii fardhazh zhuhri arba'a raka'aatin mustaqbilal qiblati imaaman lillaahi ta'aalaa", "Imam"), niat(n("الظُّهْرِ", E4, "مَأْمُومًا"), "Ushallii fardhazh zhuhri arba'a raka'aatin mustaqbilal qiblati ma'muuman lillaahi ta'aalaa", "Makmum")],
  Ashar: [niat(n("الْعَصْرِ", E4, "أَدَاءً"), "Ushalli fardhal 'ashri arba'a raka'atin mustaqbilal qiblati adaa-an lillaahi ta'aala"), niat(n("الْعَصْرِ", E4, "أَدَاءً إِمَامًا"), "Ushalli fardhal 'ashri arba'a raka'atin mustaqbilal qiblati adaa-an imaaman lillaahi ta'aala", "Imam"), niat(n("الْعَصْرِ", E4, "أَدَاءً مَأْمُومًا"), "Ushalli fardhal 'ashri arba'a raka'atin mustaqbilal qiblati adaa-an ma'muuman lillaahi ta'aala", "Makmum")],
  Maghrib: [niat(n("الْمَغْرِبِ", E3, "أَدَاءً"), "Usholli fardlol maghribi tsalaatsa roka'aatin mustaqbilal qiblati adaa-an lillahi ta'aala")],
  Isya: [niat(n("الْعِشَاءِ", E4, "أَدَاءً"), "Ushalli fardhal 'isyaa'i arba'a raka'aatin mustaqbilal qiblati adaa-an lillaahi ta'aalaa")],
};

function urutan(w: string): L[] {
  const subuh = w === "Subuh", isya = w === "Isya", maghrib = w === "Maghrib";
  const akhir = subuh ? [tSubuh, sSubuh] : [maghrib ? [AWAL + " اللَّهُمَّ صَلِّ عَلَىٰ مُحَمَّدٍ", LAWAL + " Allahumma shalli 'alaa Muhammad.", AARTI] as T : awal, maghrib ? sMaghrib : isya ? sIsya : sDzuhur];
  const L: (L | false)[] = [
    ["Niat", "Niat di dalam hati, boleh dilafalkan.", NIAT[w]],
    ["Takbiratul Ihram", "Berdiri menghadap kiblat, angkat tangan sejajar bahu atau telinga.", [takbir]],
    ["Doa Iftitah", "Sunnah, hanya di rakaat pertama." + (maghrib ? " Pilih salah satu versi." : ""), maghrib ? [baid, wajjahtu] : [wajjahtu]],
    ["Al-Fatihah", "Wajib di setiap rakaat.", 1],
    ["Surah pendek", "Di rakaat pertama dan kedua, surah yang kamu hafal, misalnya Al-Ikhlas, Al-Falaq, An-Nas, atau Al-Kausar.", null],
    ["Ruku'", "Takbir, bungkuk dengan punggung lurus, tangan di lutut." + (subuh ? " Boleh juga tanpa \"wa bihamdih\"." : ""), [ruku]],
    ["I'tidal", "Bangkit sampai tegak.", isya ? [sami, pendek] : subuh ? [sami, rabbana, pendek] : [sami, rabbana]],
    ["Sujud", "Dahi, hidung, dua telapak tangan, dua lutut, dan ujung kaki menempel." + (subuh ? " Boleh juga tanpa \"wa bihamdih\"." : ""), [sujud]],
    ["Duduk di antara dua sujud", "Duduk iftirasy, lalu sujud kedua dengan bacaan yang sama.", [duduk]],
    subuh && ["Doa Qunut", "Di rakaat kedua saat i'tidal. Sunnah muakkad, salat tetap sah tanpanya.", [qunut]],
    !subuh && ["Tasyahud Awal", "Setelah rakaat kedua, lalu berdiri lagi.", [akhir[0]]],
    !subuh && ["Rakaat selanjutnya", `Kerjakan sampai rakaat ke-${maghrib ? 3 : 4}, cukup Al-Fatihah tanpa surah pendek.`, null],
    ["Tasyahud Akhir", "Duduk tawarruk. Baca tasyahud lalu shalawat.", akhir],
    ["Salam", "Menoleh ke kanan lalu ke kiri.", subuh ? [["السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللهِ وَبَرَكَاتُهُ", "Assalaamu 'alaikum warahmatullaahi wabarakaatuh", "Keselamatan, rahmat, dan berkah Allah semoga menyertai kalian."]] : [salam]],
  ];
  return L.filter(Boolean) as L[];
}

export default function Panduan() {
  const [w, setW] = useState("");
  const buka = (x: string) => { setW(x); window.scrollTo(0, 0); };
  if (!w)
    return (
      <>
        <h1 className="text-3xl font-semibold">Panduan Sholat</h1>
        {Object.keys(NIAT).map((k) => (
          <button key={k} onClick={() => buka(k)} className="mt-3 flex w-full justify-between rounded-2xl border border-aprikot bg-white p-4 font-semibold text-arang">
            <span>Sholat {k}</span><span>{k === "Subuh" ? 2 : k === "Maghrib" ? 3 : 4} rakaat ›</span>
          </button>
        ))}
      </>
    );
  return (
    <>
      <button className="underline" onClick={() => buka("")}>Daftar sholat</button>
      <h1 className="mt-2 text-3xl font-semibold">Sholat {w}</h1>
      {urutan(w).map(([judul, gerak, isi], i) => (
        <article key={w + judul} className="mt-4 rounded-2xl border border-aprikot bg-white p-4 text-arang">
          <h2 className="font-semibold">{i + 1}. {judul}</h2>
          <p className="mb-2 text-sm">{gerak}</p>
          {typeof isi === "number" ? <Ayat s={isi} /> : isi?.map(([a, b, c], j) => (
            <div key={j} className="mb-3">
              {judul === "Niat" && <p className="text-sm font-semibold">{c}</p>}
              <Teks arab={a} latin={b} arti={judul === "Niat" ? "" : c} />
            </div>
          ))}
        </article>
      ))}
    </>
  );
}
