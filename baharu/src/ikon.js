// Ikon garis untuk hologram unit disiplin dan skrin bilik.
export function ikonLukis(c, n, x, y, s, w) {
  c.save(); c.translate(x, y); c.lineCap = c.lineJoin = 'round'; c.strokeStyle = '#eef6ff';
  const isi = (a) => { c.save(); c.globalAlpha = a; c.fillStyle = w; c.fill(); c.restore(); };
  const G = (a, tutup, f) => { c.beginPath(); for (let k = 0; k < a.length; k += 2) k ? c.lineTo(a[k] * s, a[k + 1] * s) : c.moveTo(a[k] * s, a[k + 1] * s); if (tutup) c.closePath(); if (f) isi(0.45); c.stroke(); };
  const O = (a, b, r, f) => { c.beginPath(); c.arc(a * s, b * s, r * s, 0, 7); if (f) isi(0.55); c.stroke(); };
  const P = (a, b, d, e, r, f) => { c.beginPath(); c.roundRect(a * s, b * s, d * s, e * s, r * s); if (f) isi(0.45); c.stroke(); };
  const perisai = (k) => { c.beginPath(); c.moveTo(0, -0.95 * k * s); c.bezierCurveTo(0.3 * k * s, -0.72 * k * s, 0.6 * k * s, -0.66 * k * s, 0.8 * k * s, -0.66 * k * s); c.bezierCurveTo(0.84 * k * s, 0.1 * k * s, 0.6 * k * s, 0.68 * k * s, 0, 0.98 * k * s); c.bezierCurveTo(-0.6 * k * s, 0.68 * k * s, -0.84 * k * s, 0.1 * k * s, -0.8 * k * s, -0.66 * k * s); c.bezierCurveTo(-0.6 * k * s, -0.66 * k * s, -0.3 * k * s, -0.72 * k * s, 0, -0.95 * k * s); c.closePath(); };
  switch (n) {
    case 'rokok': O(0, 0, 0.95); P(-0.58, 0.04, 0.86, 0.24, 0.03, 1); G([0.42, 0.04, 0.42, 0.28]); G([0.56, 0.04, 0.56, 0.28]);
      c.beginPath(); c.moveTo(0.42 * s, -0.12 * s); c.bezierCurveTo(0.42 * s, -0.34 * s, 0.16 * s, -0.24 * s, 0.16 * s, -0.46 * s); c.stroke(); G([-0.67, -0.67, 0.67, 0.67]); break;
    case 'ponteng': P(-0.82, -0.7, 1.64, 1.55, 0.14); G([-0.82, -0.28, 0.82, -0.28]); G([-0.42, -0.92, -0.42, -0.54]); G([0.42, -0.92, 0.42, -0.54]); G([-0.3, 0.02, 0.3, 0.56]); G([0.3, 0.02, -0.3, 0.56]); break;
    case 'gaduh': G([0, -0.88, 0.98, 0.82, -0.98, 0.82], 1, 1); G([0, -0.28, 0, 0.3]); O(0, 0.55, 0.045); break;
    case 'sahsiah': G([-0.34, -0.82, -0.92, -0.48, -0.7, 0.02, -0.52, -0.08, -0.52, 0.9, 0.52, 0.9, 0.52, -0.08, 0.7, 0.02, 0.92, -0.48, 0.34, -0.82], 1); G([-0.34, -0.82, 0, -0.5, 0.34, -0.82]); G([-0.1, -0.42, 0.1, -0.42, 0.16, 0.36, 0, 0.56, -0.16, 0.36], 1, 1); break;
    case 'pengawas': { perisai(1); c.stroke(); const q = []; for (let k = 0; k < 10; k++) { const a = k * Math.PI / 5 - Math.PI / 2, r = k % 2 ? 0.17 : 0.42; q.push(Math.cos(a) * r, Math.sin(a) * r - 0.06); } G(q, 1, 1); break; }
    case 'notis': P(-0.68, -0.76, 1.36, 1.68, 0.12); P(-0.3, -0.94, 0.6, 0.32, 0.08, 1); G([0, -0.34, 0, 0.24]); O(0, 0.54, 0.05); break;
    case 'harian': P(-0.68, -0.76, 1.36, 1.68, 0.12); P(-0.3, -0.94, 0.6, 0.32, 0.08, 1); for (const y of [-0.2, 0.2, 0.6]) { G([-0.42, y, -0.33, y + 0.09, -0.17, y - 0.12]); G([0.04, y, 0.42, y]); } break;
    case 'mingguan': P(-0.86, -0.7, 1.72, 1.58, 0.14); G([-0.86, -0.28, 0.86, -0.28]); G([-0.42, -0.92, -0.42, -0.54]); G([0.42, -0.92, 0.42, -0.54]); for (const y of [0.04, 0.5]) for (const x of [-0.5, 0, 0.5]) P(x - 0.13, y - 0.12, 0.26, 0.24, 0.04, y < 0.3 || x < 0); break;
    default: perisai(1); isi(0.35); c.stroke(); G([-0.36, 0.02, -0.08, 0.3, 0.4, -0.28]);
  }
  c.restore();
}
