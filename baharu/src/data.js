import { WARNA_UNIT } from './susun.js';
// Pelayan Apps Script dan panel data MyDisiplin (statistik dan senarai murid). Data dan akses dikawal oleh pelayan.
const BULAN = ['Jan', 'Feb', 'Mac', 'Apr', 'Mei', 'Jun', 'Jul', 'Ogo', 'Sep', 'Okt', 'Nov', 'Dis'];
const buat = (tag, kelas, teks) => { const s = document.createElement(tag); if (kelas) s.className = kelas; if (teks != null) s.textContent = teks; return s; };
const tarikh = (f) => { const m = /^(\d{4})-(\d\d)-(\d\d)/.exec(f || ''); return m ? `${m[3]}/${m[2]}/${m[1]}` : ''; };

/** Data contoh untuk mod demo (tetapan.js tanpa API_URL). */
function contoh(fn, unit) {
  const K = ['2A', '2B', '3C', '3E', '4B', '4C', '4D', '4F', '4G', '5C', '5G'], S = { rokok: ['SALAH LAKU ROKOK ELEKTRONIK', 'SALAH LAKU ROKOK', 'HISAP ROKOK'], ponteng: ['PONTENG', 'SALAH LAKU PONTENG'], gaduh: ['SALAH LAKU BULI (SPI 12)'], sahsiah: ['TINGKAH LAKU LUCAH', 'KEKEMASAN DIRI', 'SALAH LAKU TELEFON BIMBIT'] }[unit] || ['KES'], y = { rokok: 18, ponteng: 7, gaduh: 9, sahsiah: 12 }[unit] || 8;
  if (fn === 'senaraiUnit') return { demo: true, unit, jumlah: y, senarai: Array.from({ length: y }, (_, v) => ({ nama: `MURID CONTOH ${v + 1}`, kelas: K[(v * 3) % K.length], kes: v % 5 === 0 ? 2 : 1, terakhir: `2026-0${4 + (v % 6)}-1${v % 9}`, kategori: [S[v % S.length]] })) };
  const A = (N) => N.map((k, d) => ({ k, n: Math.max(1, y - d * 2 - 3) }));
  return { demo: true, unit, jumlah: y + 4, murid: y, ulang: 3, bulanIni: 2, ikutBulan: [4, 5, 6, 7, 8, 9].map((n, c) => ({ k: `2026-0${n}`, n: 2 + ((c * 3 + y) % 7) })), ikutKategori: A(S), ikutTingkatan: [3, 4, 9, 5].map((n, i) => ({ k: `Tingkatan ${i + 2}`, n })), ikutKelas: A(K.slice(0, 6)), ikutTempat: A(['Tandas sekolah', 'Belakang kantin', 'Bilik kosong']), ikutTindakan: A(['SESI DISIPLIN', 'PANGGILAN IBUBAPA', 'SURAT AMARAN 1']), kemaskini: 'contoh' };
}
export async function api(fn, args) {
  if (!window.API_URL) {
    if (fn === 'statistikUnit' || fn === 'senaraiUnit') return contoh(fn, args[1]);
    if (fn === 'logMasuk') { const y = { guru1: { nama: 'Cikgu Demo', peranan: 'guru' }, pengawas1: { nama: 'Pengawas Demo', peranan: 'pengawas' } }[String(args[0] || '').toLowerCase().replace(/\s+/g, '')]; if (y) return { token: '', ...y, pautan: {} }; throw new Error('Mod demo: guna ID guru1 atau pengawas1, dengan apa-apa kata laluan.'); }
    if (fn === 'logKeluar') return {}; throw new Error('SESI_TAMAT');
  }
  let j; try { j = await fetch(window.API_URL, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ fn, args }) }); } catch { throw new Error('Tidak dapat menghubungi pelayan. Semak sambungan Internet.'); }
  const x = await j.json(); if (!x.ok) throw new Error(x.ralat); return x.data;
}

function carta(tajuk, L = []) {
  const S = buat('section', 'd-kad'), y = Math.max(1, ...L.map((w) => w.n)); S.append(buat('h3', '', tajuk)); if (!L.length) S.append(buat('p', 'd-kosong', 'Tiada data.'));
  for (const w of L) { const v = buat('div', 'd-baris'), b = buat('div', 'd-bar'), a = buat('i'); a.style.width = `${Math.max(4, (w.n / y) * 100)}%`; b.append(a); v.append(buat('span', 'd-label', w.k), b, buat('b', '', String(w.n))); S.append(v); } return S;
}
function statistik(f, M) {
  const x = buat('div', 'd-ubin'); for (const [t, n] of [['Jumlah kes', f.jumlah], ['Murid terlibat', f.murid], ['Murid berulang', f.ulang], ['Kes bulan ini', f.bulanIni]]) { const b = buat('div', 'd-u'); b.append(buat('b', '', String(n)), buat('span', '', t)); x.append(b); }
  const S = buat('section', 'd-kad'), L = f.ikutBulan || [], y = Math.max(1, ...L.map((v) => v.n)), w = buat('div', 'd-tiang'); S.append(buat('h3', '', 'Kes mengikut bulan')); if (!L.length) S.append(buat('p', 'd-kosong', 'Tiada data.'));
  for (const v of L) { const b = buat('div', 'd-t'), a = buat('i'); a.style.height = `${Math.max(6, (v.n / y) * 100)}%`; b.append(buat('b', '', String(v.n)), a, buat('span', '', BULAN[Number(v.k.slice(5, 7)) - 1] || v.k)); w.append(b); }
  S.append(w); M.append(x, S, carta('Kategori kes', f.ikutKategori), carta('Tingkatan', f.ikutTingkatan), carta('Kelas (10 teratas)', f.ikutKelas), carta('Tempat kejadian', f.ikutTempat), carta('Tindakan diambil', f.ikutTindakan));
}
function senarai(f, M) {
  const x = buat('div', 'd-alat'), cari = buat('input'), pilih = buat('select'), w = buat('p', 'd-ringkas'), v = buat('div', 'd-jadual'); cari.type = 'search'; cari.placeholder = 'Cari nama atau kelas'; cari.setAttribute('aria-label', 'Cari nama atau kelas'); pilih.setAttribute('aria-label', 'Tapis kelas');
  pilih.append(new Option('Semua kelas', ''), ...[...new Set(f.senarai.map((n) => n.kelas).filter(Boolean))].sort().map((n) => new Option(n, n))); x.append(cari, pilih);
  const lukis = () => {
    const N = cari.value.trim().toUpperCase(), C = pilih.value, D = f.senarai.filter((g) => (!C || g.kelas === C) && (!N || g.nama.toUpperCase().includes(N) || g.kelas.includes(N))), T = buat('table'), h = buat('tr'); let kes = 0; for (const g of ['Bil', 'Nama murid', 'Kelas', 'Kes', 'Terakhir', 'Kategori']) h.append(buat('th', '', g)); T.append(h);
    D.forEach((g, r) => { const l = buat('tr'); kes += g.kes; [String(r + 1), g.nama, g.kelas, String(g.kes), tarikh(g.terakhir), g.kategori.join(', ')].forEach((o, i) => l.append(buat('td', i === 3 ? 'd-n' : i === 5 ? 'd-kat' : '', o))); T.append(l); });
    w.textContent = `${D.length} murid · ${kes} kes`; v.replaceChildren(D.length ? T : buat('p', 'd-kosong', 'Tiada murid dijumpai.'));
  }; cari.oninput = lukis; pilih.onchange = lukis; M.append(x, w, v); lukis();
}
/** Sediakan panel data; memulangkan fungsi paparData(kod, 'statistik' | 'senarai', unit). */
export function sediaData({ el, bukaPanel, tutupPanel, token, tamat }) {
  el('dataX').onclick = () => tutupPanel('data');
  return async (kod, jenis, unit) => {
    const S = el('dataIsi'), st = jenis === 'statistik'; document.querySelector('#data .kad-data').style.setProperty('--warna', WARNA_UNIT[unit] || '#1d4e89'); el('dataUnit').textContent = unit; el('dataTajuk').textContent = st ? `Statistik kes ${kod}` : 'Senarai murid dan kelas'; el('dataNota').textContent = 'Memuatkan data…'; S.replaceChildren(); bukaPanel('data', el('dataX'));
    try { const w = await api(st ? 'statistikUnit' : 'senaraiUnit', [token(), kod]); el('dataNota').textContent = `${w.demo ? 'DATA CONTOH (mod demo). ' : ''}Sumber: laporan MyDisiplin${w.kemaskini ? ` · dikemas kini ${w.kemaskini}` : ''}. Maklumat sulit untuk guru disiplin.`; (st ? statistik : senarai)(w, S); }
    catch (r) { if (r.message === 'SESI_TAMAT') { tutupPanel('data'); tamat(); } else el('dataNota').textContent = r.message; }
  };
}
