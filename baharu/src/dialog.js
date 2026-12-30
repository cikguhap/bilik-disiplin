// Perbualan guru unit disiplin: persona, jawapan kata kunci dan pautan setiap unit (kandungan asal Bilik Disiplin).
import { SUBJEK, KETUA } from './susun.js';
function rawakTanpaUlang(i) {
  let n = -1;
  return () => {
    let r = Math.floor(Math.random() * i.length);
    return (i.length > 1 && r === n && (r = (r + 1 + Math.floor(Math.random() * (i.length - 1))) % i.length), (n = r), i[r]);
  };
}
function cariUnit(i) {
  let n = null,
    r = 0;
  for (let [l, h] of Object.entries(SINONIM)) for (let d of h) d.length > r && i.includes(' ' + d + ' ') && ((n = l), (r = d.length));
  return n;
}
var TUGAS = {
    'Unit Rokok': 'Unit Rokok merekod dan memantau kes merokok dan vape dalam kalangan murid, termasuk tindakan susulan, panggilan ibu bapa dan rujukan kepada kaunselor.',
    'Unit Ponteng': 'Unit Ponteng memantau kehadiran: ponteng sekolah, ponteng kelas dan datang lewat. Kami menghubungi ibu bapa apabila corak ponteng mula kelihatan.',
    'Unit Gaduh': 'Unit Gaduh mengendalikan kes pergaduhan, buli dan salah laku yang melibatkan keselamatan murid. Setiap kes direkod bersama saksi dan tindakan yang diambil.',
    'Unit Sahsiah': 'Unit Sahsiah membimbing akhlak dan kekemasan murid: pakaian seragam, rambut, adab dan tingkah laku harian.',
    'Unit Pengawas': 'Unit Pengawas menyelaras Lembaga Pengawas. Notis Salah Laku, Laporan Harian dan Laporan Mingguan dari Bilik Pengawas digabungkan menjadi Laporan pengawas di sini.',
  },
  SIFAT = { redzuan: 'tegas', daniel: 'kelakar', martha: 'mesra', eliya: 'semangat', saniy: 'tegas', rusyaidi: 'tenang', erni: 'mesra', amyrah: 'tenang', henry: 'semangat', nurul: 'kelakar' },
  KHAS = {
    tegas: {
      label: 'Tips disiplin',
      senarai: [
        'Tegas tidak bermaksud garang. Nyatakan peraturan dengan jelas, kemudian ikut dengan konsisten.',
        'Rekod setiap kes pada hari yang sama. Ingatan kita cepat pudar, laporan tidak.',
        'Tegur kesalahan, bukan orangnya. Murid lebih mudah berubah apabila maruahnya dijaga.',
        'Satu panggilan awal kepada ibu bapa selalunya mengelakkan sepuluh kes kemudian.',
      ],
    },
    kelakar: {
      label: 'Cerita kelakar',
      senarai: [
        'Murid tanya, "Cikgu, kenapa pengawas selalu berdiri di pagar?" Saya jawab, "Sebab pagar tak reti berdiri sendiri." 😄',
        'Ada murid lewat kata jamnya "ikut zon masa Semporna Timur". Saya pun tak tahu zon itu wujud! 😆',
        'Seorang murid kata rambutnya panjang sebab "sedang dalam proses kreatif". Proses itu tamat di kedai gunting. 😄',
        'Saya pernah cari wisel saya setengah jam. Rupa-rupanya tergantung di leher sendiri. 😅',
      ],
    },
    mesra: {
      label: 'Kata semangat',
      senarai: [
        'Setiap murid yang ditegur dengan kasih akan ingat cikgunya sampai dewasa.',
        'Disiplin ialah jambatan antara matlamat dan pencapaian. Terima kasih kerana membina jambatan itu.',
        'Murid yang kemas hari ini ialah pemimpin yang tersusun esok.',
        'Sedikit kemajuan setiap hari tetap kemajuan. Teruskan, cikgu!',
      ],
    },
    semangat: {
      label: 'Kata semangat',
      senarai: [
        'Kepimpinan bermula dengan teladan. Murid melihat apa yang kita buat, bukan hanya apa yang kita kata!',
        'Pengawas yang hebat lahir daripada guru yang percaya kepada mereka. Anda salah seorangnya!',
        'Hari ini satu kes selesai, esok satu lagi murid berubah. Itulah kemenangan kita!',
        'Bersama kita bina sekolah yang kemas, selamat dan berdisiplin!',
      ],
    },
    tenang: {
      label: 'Tips tenang',
      senarai: [
        'Sebelum menegur, tarik nafas dahulu. Teguran yang tenang lebih didengar.',
        'Jika hari terasa berat, selesaikan satu kes dahulu. Yang lain boleh menunggu.',
        'Dengar cerita murid sehingga habis. Kadang-kadang punca masalahnya bukan di sekolah.',
        'Minum air dan rehat seketika. Fikiran yang tenang membuat keputusan yang adil.',
      ],
    },
  },
  SEMBANG = {
    'Unit Rokok': [
      'Tahukah anda? Vape sekarang kecil seperti pemadam atau pemacu USB. Mata kena tajam semasa pemeriksaan.',
      'Kami cuba gabungkan tindakan dengan pendidikan. Murid yang faham bahaya nikotin lebih mudah berhenti.',
      'Kes rokok banyak berlaku di tandas dan belakang bengkel. Rondaan waktu rehat sangat membantu.',
    ],
    'Unit Ponteng': [
      'Corak ponteng biasanya bermula dengan datang lewat. Sebab itu kami pantau kehadiran setiap pagi.',
      'Kadang-kadang murid ponteng kerana masalah di rumah. Panggilan mesra kepada ibu bapa banyak membantu.',
      'Murid yang hadir setiap hari dapat pujian di perhimpunan. Pujian pun motivasi juga!',
    ],
    'Unit Gaduh': [
      'Kebanyakan pergaduhan bermula di media sosial, kemudian dibawa ke sekolah. Kami selalu tanya punca sebenar.',
      'Dalam kes buli, keselamatan mangsa didahulukan. Laporan disusuli pada hari yang sama.',
      'Sesi damai antara murid yang bergaduh selalunya lebih berkesan daripada hukuman semata-mata.',
    ],
    'Unit Sahsiah': [
      'Pemeriksaan kekemasan setiap Isnin membantu murid membina tabiat yang baik sepanjang minggu.',
      'Adab kecil seperti memberi salam dan berterima kasih menjadikan suasana sekolah lebih mesra.',
      'Murid yang berubah ke arah lebih baik patut dipuji. Pujian juga sebahagian daripada sahsiah.',
    ],
    'Unit Pengawas': [
      'Pengawas mengisi Notis Salah Laku, Laporan Harian dan Laporan Mingguan di Bilik Pengawas. Kami semak setiap Jumaat.',
      'Pengawas yang baik bukan yang paling garang, tetapi yang paling boleh dipercayai.',
      'Jadual bertugas pengawas dikemas kini setiap bulan dalam senarai petugas pengawas.',
    ],
  };
function persona(i) {
  let n = SIFAT[i.id] || 'mesra',
    r = KHAS[n],
    l = i.unit,
    h = l.replace('Unit ', '').toLowerCase(),
    d = KETUA.filter((t) => t.unit === l && t.id !== i.id).map((t) => t.nama)[0] || 'rakan saya',
    e = n === 'kelakar' ? ' 😄' : n === 'semangat' ? ' 💪' : '';
  return {
    sapaan: (t) =>
      n === 'tegas'
        ? `Selamat datang ke ${l}, ${t}. Saya ${i.nama}. Ada kes yang perlu disemak?`
        : n === 'kelakar'
          ? `Hai ${t}! Saya ${i.nama} dari ${l}. Jangan risau, saya tak gigit, cuma tegur sikit-sikit.${e}`
          : n === 'semangat'
            ? `Selamat datang, ${t}! Saya ${i.nama}, ${l}. Hari ini kita bina disiplin bersama!${e}`
            : n === 'tenang'
              ? `Selamat datang, ${t}. Saya ${i.nama} dari ${l}. Ambil masa anda. Apa yang boleh saya bantu?`
              : `Selamat datang ke ${l}, ${t}. Saya ${i.nama}. Gembira jumpa anda. Apa yang boleh saya bantu?`,
    gelembung: rawakTanpaUlang([`Selamat datang ke ${l}!`, 'Hai, cikgu!', n === 'kelakar' ? 'Masuk, masuk! 😄' : 'Ada kes baharu?']),
    tepuk: rawakTanpaUlang(['Wah, bertenaga!', 'Bagus! 👏', 'Hebat!']),
    khas: { label: r.label, ambil: rawakTanpaUlang(r.senarai) },
    sembang: rawakTanpaUlang(SEMBANG[l] || ['Disiplin ialah tanggungjawab kita bersama.']),
    tugas: TUGAS[l] + ' Tekan **Buka hologram ' + l + '** untuk melihat pautannya.',
    statistik: `Statistik kes ${h} dan senarai murid mengikut kelas diambil daripada laporan MyDisiplin, kemudian disusun semula untuk ${l}. Tekan hologram di belakang kami untuk membukanya.`,
    pilihSubjek: 'Bilik Guru Disiplin ada lima unit. Pilih satu, saya bawa anda ke hologramnya.',
    subjek: (t) => `${t}? Tekan butang di bawah, saya bawa anda ke hologramnya.`,
    lainUnit: (t, a) => `Itu tugas ${t}, bersama ${a}. Tekan butang di bawah, saya bawa anda ke hologram mereka.`,
    bantuan: `Caranya mudah: jalan ke skrin hologram ${l} di belakang kami dan tekan skrin itu. Ia akan zum dan menunjukkan pautan statistik serta senarai murid.`,
    keluar: 'Untuk keluar, tekan **Log keluar** di penjuru kanan atas. Jumpa lagi!',
    khabar: n === 'kelakar' ? 'Sihat walafiat, cuma suara sedikit serak sebab banyak menegur! 😄 Anda pula?' : 'Alhamdulillah, baik. Terima kasih bertanya. Anda pula bagaimana?',
    terima: 'Sama-sama. Terima kasih kerana menjaga disiplin sekolah kita.',
    siapa: `Saya ${i.nama} dari ${l}, bersama ${d}. ${TUGAS[l]}`,
    tiada: 'Maaf, saya kurang faham. Cuba taip kata kunci seperti **tugas**, **statistik**, **ponteng** atau **pengawas**.',
    kataKhas: n === 'kelakar' ? /kelakar|lawak|lucu|cerita lucu/ : n === 'tenang' ? /tenang|stres|stress|penat|letih|risau/ : /tips|nasihat|semangat|motivasi/,
  };
}
function jawabGuru(i, n, r) {
  let l = DIALOG[i],
    h = KETUA.find((s) => s.id === i),
    d = normal(n),
    e = (s) => s.test(d),
    t = cariUnit(d),
    a = (s) => [{ label: 'Buka hologram ' + s, subjek: s, bilik: Object.keys(SUBJEK).find((o) => SUBJEK[o].includes(s)) }];
  return t
    ? t === h.unit
      ? { teks: l.tugas, butang: a(t) }
      : {
          teks: KETUA.find((s) => s.unit === t)
            ? l.lainUnit(
                t,
                KETUA.filter((s) => s.unit === t)
                  .map((s) => s.nama)
                  .join(' dan '),
              )
            : l.subjek(t),
          butang: [{ label: 'Pergi ke hologram ' + t, subjek: t, bilik: Object.keys(SUBJEK).find((s) => SUBJEK[s].includes(t)) }],
        }
    : e(l.kataKhas)
      ? { teks: l.khas.ambil(), butang: [] }
      : e(/ tugas| kerja| fungsi| peranan| buat apa/)
        ? { teks: l.tugas, butang: a(h.unit) }
        : e(/ statistik| data| mydisiplin| senarai| kes | rekod| laporan/)
          ? { teks: l.statistik, butang: a(h.unit) }
          : e(/ log keluar| keluar| logout/)
            ? { teks: l.keluar, butang: [] }
            : e(/ hologram| cara| bagaimana| macam mana| guna| tolong| bantu/)
              ? { teks: l.bantuan, butang: [] }
              : e(/ terima kasih| tq | thank/)
                ? { teks: l.terima, butang: [] }
                : e(/ apa khabar| sihat| hai | hi | hello| helo| assalamualaikum| salam /)
                  ? { teks: l.khabar, butang: [] }
                  : e(/ siapa| nama /)
                    ? { teks: l.siapa, butang: [] }
                    : e(/ sembang| borak| cerita| tahu/)
                      ? { teks: l.sembang(), butang: [] }
                      : { teks: l.tiada, butang: [] };
}
const SINONIM = {
  'Unit Rokok': ['unit rokok', 'rokok', 'merokok', 'vape', 'vap', 'rokok elektronik'],
  'Unit Ponteng': ['unit ponteng', 'ponteng', 'kehadiran', 'hadir', 'lewat', 'datang lewat'],
  'Unit Gaduh': ['unit gaduh', 'gaduh', 'bergaduh', 'pergaduhan', 'buli', 'membuli', 'bertumbuk'],
  'Unit Sahsiah': ['unit sahsiah', 'sahsiah', 'akhlak', 'adab', 'kemas', 'kekemasan', 'rambut', 'pakaian', 'uniform'],
  'Unit Pengawas': ['unit pengawas', 'pengawas', 'lembaga pengawas', 'ketua pengawas'],
  'Notis Salah Laku': ['notis salah laku', 'salah laku', 'notis'],
  'Laporan Harian': ['laporan harian', 'harian'],
  'Laporan Mingguan': ['laporan mingguan', 'mingguan'],
};
const normal = (i) =>
  ' ' +
  String(i)
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim() +
  ' ';
const DIALOG = Object.fromEntries(KETUA.map((i) => [i.id, persona(i)]));
export const PAUTAN = {
  'Unit Rokok': [
    { kod: 'rokok-statistik', tajuk: 'Statistik kes rokok' },
    { kod: 'rokok-senarai', tajuk: 'Senarai murid dan kelas' },
  ],
  'Unit Ponteng': [
    { kod: 'ponteng-statistik', tajuk: 'Statistik kes ponteng' },
    { kod: 'ponteng-senarai', tajuk: 'Senarai murid dan kelas' },
  ],
  'Unit Gaduh': [
    { kod: 'gaduh-statistik', tajuk: 'Statistik kes gaduh' },
    { kod: 'gaduh-senarai', tajuk: 'Senarai murid dan kelas' },
  ],
  'Unit Sahsiah': [
    { kod: 'sahsiah-statistik', tajuk: 'Statistik kes sahsiah' },
    { kod: 'sahsiah-senarai', tajuk: 'Senarai murid dan kelas' },
  ],
  'Unit Pengawas': [
    { kod: 'pengawas-laporan', tajuk: 'Laporan pengawas' },
    { kod: 'pengawas-petugas', tajuk: 'Senarai petugas pengawas dan unit pengawas' },
  ],
  'Notis Salah Laku': [{ kod: 'pengawas-notis', tajuk: 'Isi notis salah laku' }],
  'Laporan Harian': [{ kod: 'pengawas-harian', tajuk: 'Isi laporan harian' }],
  'Laporan Mingguan': [{ kod: 'pengawas-mingguan', tajuk: 'Isi laporan mingguan' }],
};
export { DIALOG, jawabGuru, normal };
