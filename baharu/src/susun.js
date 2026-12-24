// Susun atur Bilik Disiplin: ukuran, pintu, halangan dan kawasan jejak sama seperti versi asal supaya semua laluan kekal.
const PI = Math.PI;
/** Warna kulit cerah untuk semua watak NPC. */
export const CERAH = '#f3cfae';
export const TINGGI = 3.4, LEBAR_PINTU = 1.9, TINGGI_PINTU = 2.5, LORONG = 0.45;
export const SOFA = [{ x1: -3.9, x2: -2.1, z1: 1.9, z2: 3.1 }, { x1: 2.1, x2: 3.9, z1: 1.9, z2: 3.1 }];
export const BIDANG = [{ id: 'disiplin', nama: 'Guru Disiplin', sub: 'Lima unit disiplin', warna: '#2563eb', x: -6, z: 0, ry: PI / 2 }, { id: 'pengawas', nama: 'Pengawas', sub: 'Lembaga Pengawas', warna: '#b45309', x: 6, z: 0, ry: -PI / 2 }];
export const BILIK = {
  tamu: { id: 'tamu', nama: 'Ruang Tamu', w: 12, d: 10, x: 0, z: 0, ry: 0 }, disiplin: { id: 'disiplin', nama: 'Bilik Guru Disiplin', w: 14, d: 8, x: -13.45, z: 2.2, ry: PI },
  pengawas: { id: 'pengawas', nama: 'Bilik Pengawas', w: 9, d: 6.5, x: 10.95, z: -1.45, ry: 0 } };
export const SUBJEK = { disiplin: ['Unit Rokok', 'Unit Ponteng', 'Unit Gaduh', 'Unit Sahsiah', 'Unit Pengawas'], pengawas: ['Laporan Harian', 'Laporan Mingguan'] };
export const WARNA_UNIT = { 'Unit Rokok': '#dc2626', 'Unit Ponteng': '#ea580c', 'Unit Gaduh': '#be185d', 'Unit Sahsiah': '#16a34a', 'Unit Pengawas': '#2563eb', 'Laporan Harian': '#0891b2', 'Laporan Mingguan': '#7c3aed' };
/** Jarak antara pusat skrin hologram di setiap bilik (m). */
export const JARAK = { disiplin: 2.62, pengawas: 2.05 };
// Dua guru bagi setiap unit, berdiri di kiri dan kanan skrin unit mereka sebagai hologram
const L = (kepala, baju, kulit, o) => ({ k: 'L', jenis: 'lelaki', kepala, baju, kulit, ...o }), W = (jenis, kepala, baju, kulit, o) => ({ k: 'P', jenis, kepala, baju, kulit, ...o });
export const KETUA = [
  ['redzuan', 0, 'Cikgu Redzuan', L('rambut-pendek', 'l-santai', CERAH)], ['daniel', 0, 'Cikgu Daniel', L('rambut-tepi', 'l-formal', CERAH)],
  ['martha', 1, 'Tc Martha', W('rambut', 'rambut-bob-lembut', 'p-martha', CERAH)], ['eliya', 1, 'Miss Eliya', W('tudung', 'tudung-bawal+#9db8c9', 'kurung-songket', CERAH)],
  ['saniy', 2, 'Sir Saniy', L('rambut-pacak', 'l-separuh', CERAH)], ['rusyaidi', 2, 'Cikgu Rusyaidi', L('rambut-pendek', 'l-moden', CERAH)],
  ['erni', 3, 'Cikgu Erni Sawihi', W('tudung', 'tudung-bawal', 'kurung-sulam', CERAH)], ['amyrah', 3, 'Ustazah Amyrah', W('tudung', 'tudung-labuh', 'kurung-labuh', CERAH)],
  ['henry', 4, 'Sir Henry', L('rambut-tepi', 'l-sut', CERAH)], ['nurul', 4, 'Cikgu Nurul', W('tudung', 'tudung-shawl', 'kurung-klasik', CERAH)],
].map(([id, u, nama, watak], i) => ({ id, bilik: 'disiplin', unit: SUBJEK.disiplin[u], nama, peranan: SUBJEK.disiplin[u], watak, pos: { x: (u - 2) * JARAK.disiplin + (i % 2 ? 0.98 : -0.98), z: -3.02 } }));
/** Pengawas bertugas di meja Bilik Pengawas: x, z dan arah setempat bilik. */
export const MEJA_PENGAWAS = { x: 2.05, z: 1.45, l: 2.5, d: 1.15 };
export const PENGAWAS = [['L', 'rambut-pendek', CERAH, -0.8, -1], ['P', 'tudung-bawal', CERAH, 0, -1], ['L', 'rambut-tepi', CERAH, 0.8, -1], ['P', 'tudung-sarung', CERAH, -0.8, 1], ['L', 'rambut-pendek', CERAH, 0, 1], ['P', 'tudung-bawal', CERAH, 0.8, 1]]
  .map(([k, kepala, kulit, x, e]) => ({ watak: { k, jenis: k === 'L' ? 'lelaki' : 'tudung', kepala, baju: k === 'L' ? 'seragam-l-pengawas' : 'seragam-p-pengawas', kulit }, x, e }));
/** Titik setempat bilik -> titik dunia. */
export function keDunia(b, x, z) { const c = Math.cos(b.ry), s = Math.sin(b.ry); return { x: b.x + x * c + z * s, z: b.z - x * s + z * c }; }
export function kotakDunia(b, t) { const p = keDunia(b, t.x1, t.z1), q = keDunia(b, t.x2, t.z2); return { x1: Math.min(p.x, q.x), x2: Math.max(p.x, q.x), z1: Math.min(p.z, q.z), z2: Math.max(p.z, q.z) }; }
/** Petunjuk kawasan: lantai setiap bilik, lorong pintu dan halangan (halang diisi oleh dunia.js). */
const lorong = [];
for (const b of Object.values(BILIK)) { b.halang = []; b.lantaiD = kotakDunia(b, { x1: -b.w / 2, x2: b.w / 2, z1: -b.d / 2, z2: b.d / 2 }); }
for (const d of BIDANG) {
  const s = Math.sin(d.ry), c = Math.cos(d.ry), b = BILIK[d.id], T = [];
  b.luar = { x: d.x + s * 1.2, z: d.z + c * 1.2 }; b.dalam = { x: d.x - s * (LORONG + 1.2), z: d.z - c * (LORONG + 1.2) };
  for (const o of [-LORONG - 0.7, 0.7]) for (const l of [-0.55, 0.55]) T.push([d.x + s * o + c * l, d.z + c * o - s * l]);
  lorong.push({ x1: Math.min(...T.map((p) => p[0])), x2: Math.max(...T.map((p) => p[0])), z1: Math.min(...T.map((p) => p[1])), z2: Math.max(...T.map((p) => p[1])) });
}
const dalam = (k, x, z, tepi = 0) => x >= k.x1 + tepi && x <= k.x2 - tepi && z >= k.z1 + tepi && z <= k.z2 - tepi;
export function bilikDi(x, z) {
  for (const b of Object.values(BILIK)) if (b.id !== 'tamu' && dalam(b.lantaiD, x, z)) return b.id; return 'tamu';
}
export function boleh(x, z) {
  return (Object.values(BILIK).some((b) => dalam(b.lantaiD, x, z, 0.4)) || lorong.some((k) => dalam(k, x, z))) && !Object.values(BILIK).some((b) => b.halang.some((h) => x > h.x1 - 0.25 && x < h.x2 + 0.25 && z > h.z1 - 0.25 && z < h.z2 + 0.25));
}
