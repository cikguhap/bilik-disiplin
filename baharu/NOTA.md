# Bilik Disiplin 1.0.0 (grafik baharu, halaman ujian)

- `baharu/index.html` ialah halaman ujian; `index.html` di akar masih versi asal 0.13. Versi asal turut disimpan dalam cabang `3d-asal`.
- `src/susun.js`: bilik, pintu, unit, guru unit dan tempat duduk pengawas. `src/dunia.js`: semua ruang. `src/dialog.js`: persona dan jawapan kata kunci (kandungan asal). `src/data.js`: pelayan Apps Script, statistik dan senarai murid. `src/orang.js`: penyesuai avatar. `src/bilik.js`: pergerakan, hologram, perbualan, Aksi, sesi.
- Guru unit ialah hologram: muncul apabila skrin unit ditekan (`munculkan`), hilang apabila pemain menjauh.
- Akses: semua peranan boleh masuk ke semua bilik. Skrin dihadkan oleh pelayan dan notis "Tiada akses" dalam `jam-bilik.js` (guru disiplin dan pentadbir: semua; pengawas: Unit Pengawas dan dua laporan).
- Avatar, tarian, pemilih watak dan rakan diimport daripada `/virtual-school/baharu/src/`. Naikkan `?v=` dalam `importmap` setiap kali modul berubah.
- Semasa pelancaran: `lama/` untuk versi asal, gantikan `sembang-sm.js` di akar, kemas kini `VERSI` dan senarai fail dalam `sw.js`.
