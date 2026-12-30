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
export const SUBJEK = { disiplin: ['Unit Rokok', 'Unit Ponteng', 'Unit Gaduh', 'Unit Sahsiah', 'Unit Pengawas'], pengawas: ['Notis Salah Laku', 'Laporan Harian', 'Laporan Mingguan'] };
export const WARNA_UNIT = { 'Unit Rokok': '#dc2626', 'Unit Ponteng': '#ea580c', 'Unit Gaduh': '#be185d', 'Unit Sahsiah': '#16a34a', 'Unit Pengawas': '#2563eb', 'Notis Salah Laku': '#d97706', 'Laporan Harian': '#0891b2', 'Laporan Mingguan': '#7c3aed' };
/** Jarak antara pusat skrin hologram di setiap bilik (m). */
export const JARAK = { disiplin: 2.62, pengawas: 2.05 };
// Wajah setiap NPC (baharu/src/wajah.js di Virtual School): lelaki 0-7, perempuan 0-7; tiada dua NPC sejantina berkongsi wajah.
const WAJAH_GURU = [1, 2, 7, 0, 3, 4, 1, 2, 5, 3], WAJAH_PENGAWAS = [0, 4, 6, 5, 7, 6];
// Dua guru bagi setiap unit, berdiri di kiri dan kanan skrin unit mereka sebagai hologram
const L = (kepala, baju, kulit, o) => ({ k: 'L', jenis: 'lelaki', kepala, baju, kulit, ...o }), W = (jenis, kepala, baju, kulit, o) => ({ k: 'P', jenis, kepala, baju, kulit, ...o });
export const KETUA = [
  ['redzuan', 0, 'Cikgu Redzuan', L('rambut-pendek', 'l-santai', CERAH)], ['daniel', 0, 'Cikgu Daniel', L('rambut-tepi', 'l-formal', CERAH)],
  ['martha', 1, 'Tc Martha', W('rambut', 'rambut-bob-lembut', 'p-martha', CERAH)], ['eliya', 1, 'Miss Eliya', W('tudung', 'tudung-bawal+#9db8c9', 'kurung-songket', CERAH)],
  ['saniy', 2, 'Sir Saniy', L('rambut-pacak', 'l-separuh', CERAH)], ['rusyaidi', 2, 'Cikgu Rusyaidi', L('rambut-pendek', 'l-moden', CERAH)],
  ['erni', 3, 'Cikgu Erni Sawihi', W('tudung', 'tudung-bawal', 'kurung-sulam', CERAH)], ['amyrah', 3, 'Ustazah Amyrah', W('tudung', 'tudung-labuh', 'kurung-labuh', CERAH, { kasut: 'loaferP#4a3a34' })],
  ['henry', 4, 'Sir Henry', L('rambut-tepi', 'l-sut', CERAH, { kasut: 'monk#33201a' })], ['nurul', 4, 'Cikgu Nurul', W('tudung', 'tudung-shawl', 'kurung-klasik', CERAH)],
].map(([id, u, nama, w], i) => ({ id, nama, watak: { ...w, wajah: WAJAH_GURU[i] }, u })).map(({ id, nama, watak, u }, i) => ({ id, bilik: 'disiplin', unit: SUBJEK.disiplin[u], nama, peranan: SUBJEK.disiplin[u], watak, pos: { x: (u - 2) * JARAK.disiplin + (i % 2 ? 0.98 : -0.98), z: -3.02 } }));
/** Pengawas bertugas di meja Bilik Pengawas: x, z dan arah setempat bilik. */
export const MEJA_PENGAWAS = { x: 2.05, z: 1.45, l: 2.5, d: 1.15 };
export const PENGAWAS = [['L', 'rambut-pendek', CERAH, -0.8, -1], ['P', 'tudung-bawal', CERAH, 0, -1], ['L', 'rambut-tepi', CERAH, 0.8, -1], ['P', 'tudung-sarung', CERAH, -0.8, 1], ['L', 'rambut-pacak', CERAH, 0, 1], ['P', 'tudung-bawal', CERAH, 0.8, 1]]
  .map(([k, kepala, kulit, x, e], i) => ({ watak: { wajah: WAJAH_PENGAWAS[i], k, jenis: k === 'L' ? 'lelaki' : 'tudung', kepala, baju: k === 'L' ? 'seragam-l-pengawas' : 'seragam-p-pengawas', kulit }, x, e }));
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
// ---------- Pencari laluan: grid halus supaya avatar mengelilingi perabot dan melalui pintu tanpa tersangkut ----------
const S = 0.14, GX = Math.min(...Object.values(BILIK).map((b) => b.lantaiD.x1)), GZ = Math.min(...Object.values(BILIK).map((b) => b.lantaiD.z1)), NX = Math.ceil((Math.max(...Object.values(BILIK).map((b) => b.lantaiD.x2)) - GX) / S) + 1, NZ = Math.ceil((Math.max(...Object.values(BILIK).map((b) => b.lantaiD.z2)) - GZ) / S) + 1; let peta = null;
/** Jarak lega kecil dari tiang dan perabot supaya avatar tidak tersangkut semasa membelok. */
const lega = (x, z) => boleh(x, z) && boleh(x + 0.09, z) && boleh(x - 0.09, z) && boleh(x, z + 0.09) && boleh(x, z - 0.09);
const bina = () => { peta = new Uint8Array(NX * NZ); for (let j = 0; j < NZ; j++) for (let i = 0; i < NX; i++) peta[j * NX + i] = lega(GX + i * S, GZ + j * S) ? 1 : 0; };
export function lurus(a, b) { const n = Math.ceil(Math.hypot(b.x - a.x, b.z - a.z) / 0.1); for (let i = 1; i <= n; i++) if (!lega(a.x + (b.x - a.x) * i / n, a.z + (b.z - a.z) * i / n)) return false; return true; }
function petak(p) { const i0 = Math.round((p.x - GX) / S), j0 = Math.round((p.z - GZ) / S); for (let r = 0; r < 12; r++) { let baik = -1, d = 1e9; for (let j = j0 - r; j <= j0 + r; j++) for (let i = i0 - r; i <= i0 + r; i++) if (i >= 0 && j >= 0 && i < NX && j < NZ && peta[j * NX + i]) { const q = Math.hypot(GX + i * S - p.x, GZ + j * S - p.z); if (q < d) { d = q; baik = j * NX + i; } } if (baik >= 0) return baik; } return -1; }
/** Titik laluan dari a ke b (termasuk b); b yang terhalang diganti dengan titik bebas terdekat. */
export function laluanKe(a, b) {
  if (!peta) bina(); if (lurus(a, b)) return [{ x: b.x, z: b.z }]; const m = petak(a); let t = petak(b); if (m < 0 || t < 0) return [{ x: b.x, z: b.z }];
  const jauh = new Float32Array(NX * NZ).fill(1e9), dari = new Int32Array(NX * NZ).fill(-1), baldi = [[m]]; jauh[m] = 0;      // Dijkstra berbaldi (kos 5 lurus, 7 serong)
  cari: for (let k = 0; k < baldi.length; k++) for (const c of baldi[k] || []) { if (jauh[c] !== k) continue; if (c === t) break cari; const i = c % NX, j = (c / NX) | 0; for (let y = -1; y <= 1; y++) for (let x = -1; x <= 1; x++) { const u = i + x, v = j + y, n = v * NX + u; if ((!x && !y) || u < 0 || v < 0 || u >= NX || v >= NZ || !peta[n] || (x && y && (!peta[j * NX + u] || !peta[v * NX + i]))) continue; const d = k + (x && y ? 7 : 5); if (d < jauh[n]) { jauh[n] = d; dari[n] = c; (baldi[d] ??= []).push(n); } } }
  if (jauh[t] > 1e8) { let d = 1e9; for (let c = 0; c < jauh.length; c++) if (jauh[c] < 1e8) { const q = Math.hypot(GX + (c % NX) * S - b.x, GZ + ((c / NX) | 0) * S - b.z); if (q < d) { d = q; t = c; } } b = { x: GX + (t % NX) * S, z: GZ + ((t / NX) | 0) * S }; }      // sasaran terkurung: titik terdekat yang boleh dicapai
  const L = []; for (let c = t; c >= 0; c = dari[c]) L.unshift({ x: GX + (c % NX) * S, z: GZ + ((c / NX) | 0) * S }); if (boleh(b.x, b.z)) L.push({ x: b.x, z: b.z });
  const o = []; let kini = a, i = 0; while (i < L.length) { let j = L.length - 1; while (j > i && !lurus(kini, L[j])) j--; o.push(L[j]); kini = L[j]; i = j + 1; } return o;
}
