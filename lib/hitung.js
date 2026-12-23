// Perhitungan jadwal sholat (metode Kemenag: Subuh 20°, Isya 18°, ihtiyat 2 menit)
export const KOTA = {
  Bandung: [-6.9175, 107.6191, "Asia/Jakarta"], Jakarta: [-6.2088, 106.8456, "Asia/Jakarta"],
  Yogyakarta: [-7.7956, 110.3695, "Asia/Jakarta"], Surabaya: [-7.2575, 112.7521, "Asia/Jakarta"],
  Medan: [3.5952, 98.6722, "Asia/Jakarta"], Makassar: [-5.1477, 119.4327, "Asia/Makassar"],
};
/** @param {number} lat @param {number} lng @param {Date} tgl @returns {[string, Date][]} */
export function jadwal(lat, lng, tgl) {
  const r = Math.PI / 180;
  const nol = Date.UTC(tgl.getFullYear(), tgl.getMonth(), tgl.getDate());
  const d = (nol + 43200000) / 86400000 + 2440587.5 - lng / 360 - 2451545;
  const g = (357.529 + 0.98560028 * d) * r;
  const q = (((280.459 + 0.98564736 * d) % 360) + 360) % 360;
  const L = (q + 1.915 * Math.sin(g) + 0.02 * Math.sin(2 * g)) * r;
  const e = (23.439 - 0.00000036 * d) * r;
  const ra = ((Math.atan2(Math.cos(e) * Math.sin(L), Math.cos(L)) / r / 15) + 24) % 24;
  const dek = Math.asin(Math.sin(e) * Math.sin(L));
  let eq = q / 15 - ra;
  if (eq > 12) eq -= 24;
  if (eq < -12) eq += 24;
  const zuhur = 12 - lng / 15 - eq;
  const sudut = (/** @type {number} */ a) =>
    Math.acos((Math.sin(a) - Math.sin(lat * r) * Math.sin(dek)) / (Math.cos(lat * r) * Math.cos(dek))) / r / 15;
  const asar = Math.atan(1 / (1 + Math.tan(Math.abs(lat * r - dek))));
  const koreksi = typeof localStorage === "undefined" ? 0 : Number(JSON.parse(localStorage.getItem("setelan") || "{}").koreksi) || 0;
  const w = (/** @type {number} */ jam) => new Date(Math.ceil((nol + jam * 3600000) / 60000 + 2 + koreksi) * 60000);
  return [
    ["Subuh", w(zuhur - sudut(-20 * r))], ["Terbit", w(zuhur - sudut(-0.833 * r) - 4 / 60)], ["Dzuhur", w(zuhur)], ["Ashar", w(zuhur + sudut(asar))],
    ["Maghrib", w(zuhur + sudut(-0.833 * r))], ["Isya", w(zuhur + sudut(-18 * r))],
  ];
}
