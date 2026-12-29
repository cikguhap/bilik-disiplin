# Bilik Disiplin 1.2.0 (grafik baharu)

- `src/susun.js`: bilik, pintu, unit, guru unit dan tempat duduk pengawas. `src/dunia.js`: semua ruang. `src/dialog.js`: persona dan jawapan kata kunci (kandungan asal). `src/data.js`: pelayan Apps Script, statistik dan senarai murid. `src/orang.js`: penyesuai avatar. `src/bilik.js`: pergerakan, hologram, perbualan, Aksi, sesi.
- Guru unit ialah hologram: muncul apabila skrin unit ditekan (`munculkan`), hilang apabila pemain menjauh.
- Akses: semua peranan boleh masuk ke semua bilik. Skrin dihadkan oleh pelayan dan notis "Tiada akses" dalam `jam-bilik.js` (guru disiplin dan pentadbir: semua; pengawas: Unit Pengawas dan dua laporan).
- Avatar, tarian, pemilih watak dan rakan diimport daripada `/virtual-school/baharu/src/`. Naikkan `?v=` dalam `importmap` setiap kali modul berubah.

## 1.0.1
- Berjalan 2.5 m/s tanpa joging; butang **Lari** di skrin (atau Shift) untuk berlari 4.4 m/s.
- Semua NPC berkulit cerah (`CERAH` dalam `susun.js`, `cerahkan` dalam `orang.js`); NPC wanita bertudung kecuali Teacher Martha.
- Petak lantai bercahaya semasa berjalan dibuang.
- Pengawas bertugas menggunakan butiran penuh; tersembunyi apabila kamera terlalu dekat.

## 1.2.0

- Tangan mencapai: jari terbuka semula jadi, sebaris dengan lengan (`R.capai`: buka, ikut, sebaris, siku dalam avatar.js).
- Duduk: gaya rawak tanpa gerakan berbual (lelaki 4, perempuan 4; `DUDUK` dan `gayaDuduk` dalam avatar.js). `R.sandaran` = ada penyandar, `R.meja` = duduk bekerja.
- Kamera beralih ke hadapan semasa duduk di sofa.

## 1.1.0 (dilancarkan)
- Halaman utama (`index.html`) kini menggunakan grafik baharu; `baharu/` hanya mengalih ke halaman utama. Modul kekal dalam `baharu/src/`.
- Versi asal 0.13 disimpan di `lama/` (dan pada cabang `3d-asal`). Jangan dipadam; `watak-bilik.js`, `rakan-bilik.js` dan `lagu/` masih digunakannya.
- Untuk kembali ke versi asal: salin `lama/index.html` ke `index.html` dan buang dua baris `<base>` serta `noindex`.
- Naikkan `?v=` dalam peta import dan `VERSI` dalam `sw.js` setiap kali modul berubah.

## 1.3.0 (menyentuh skrin dan fail)

- Menyentuh skrin dengan telunjuk, siku bengkok; avatar melangkah sedikit ke depan.

## 1.4.0 (paparan hologram)

- Panel daripada skrin hologram menggunakan gaya hologram (index.html) dengan garisan imbasan dan pancaran (`gaya.css`); jangan timpa `#fail .kertas` dengan gaya gelap biasa.

## 1.11.0
- Daun pokok pasu dikurung di dalam bilik (`kurungDaun`).
- Buku dan fail lebih realistik (`rupa.js`).
- NPC boleh bersuara: klip MP3 dalam `virtual-school/baharu/suara/` (ElevenLabs, dijana awal; tiada kunci API di laman).
- Avatar berdiri lebih jauh dari skrin hologram dan menghulur tangan; zum skrin dikurangkan.
