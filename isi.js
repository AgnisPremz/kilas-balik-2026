// SEMUA ISI WEBSITE ADA DI SINI.
// Ganti teks di antara tanda kutip, simpan, lalu buka ulang index.html.
// Kalau teksmu memakai tanda petik satu ('), biarkan diapit backtick (`) seperti di bawah.

const ISI = {
  contoh: false, // true menampilkan tulisan "isi contoh" di sampul

  tahun: 2026,
  untuk: `Gek`, // nama pasanganmu
  dari: `Jung`, // namamu
  tanggalJadian: `2024-12-28`, // tahun-bulan-tanggal; jumlah hari dihitung otomatis

  // Kosongkan untuk memakai musik bawaan, atau taruh file MP3 di folder ini lalu tulis namanya: `lagu.mp3`
  musik: ``,

  // Pilihan sampul: bintang, panah, angin, tatap, bingkai
  lagu: [
    // urut dari yang paling sering; boleh ditambah jumlah putar, misalnya: artis: `Hindia`, putar: 120
    { judul: `Everything U Are`, artis: `Hindia`, sampul: `bintang` },
    { judul: `Menghujam Jantungku`, artis: `Tompi`, sampul: `panah` },
    { judul: `Negoro Angin`, artis: `Denny Caknan`, sampul: `angin` },
    { judul: `Pandangan Pertama`, artis: `RAN`, sampul: `tatap` },
    { judul: `Dia`, artis: `MALIQ & D'Essentials`, sampul: `bingkai` },
  ],

  kuis: {
    tanya: `Siapa yang paling sering minta istirahat waktu mendaki?`,
    pilihan: [`Kamu`, `Aku`, `Dua-duanya`],
    benar: 2, // nomor pilihan yang benar, dihitung mulai dari 0
    jawab: `Yang penting sampai puncaknya tetap bareng.`,
  },

  genre: [`Makan`, `Pelukan`, `Jalan-Jalan`, `Video Call`],

  foto: [
    // Foto dari folder "foto", paling banyak 6. Empat pertama tampil di halaman kenangan (paling pas tegak 4:5), foto ke-5 dan ke-6 hanya muncul di game kartu.
    { file: `foto/1.jpg`, teks: `Mendaki Lawu` },
    { file: `foto/2.jpg`, teks: `Malang Trip` },
    { file: `foto/3.jpg`, teks: `Mendaki Mongkrang` },
    { file: `foto/4.jpg`, teks: `Birthday Trip to Solo` },
    { file: `foto/5.jpg`, teks: `Meet Up with Capybara` },
    { file: `foto/6.jpg`, teks: `Simposium Kupang` },
  ],

  // Game mencocokkan kartu. Gambarnya otomatis dari 6 foto di atas; kalau fotonya kurang dari 6, sisanya sampul lagu teratas.
  game: {
    judul: `Cari pasangannya`,
    pesan: `Dari semua yang bisa dipasangkan, aku paling cocok sama kamu.`, // muncul setelah menang
  },

  kepribadian: {
    nama: `Si Rumah`,
    arti: `Di mana pun kita berada, begitu ada kamu rasanya sudah sampai. Kamu tenang waktu aku panik, dan selalu ingat hal kecil yang aku lupa.`,
  },

  surat: [
    `Terima kasih sudah menemani tahun ini. Bagian yang seru, yang capek, dan hari-hari biasa yang ternyata paling aku ingat.`,
    `Kalau tahun ini bisa diputar ulang, aku tetap mau memutarnya sama kamu.`,
    `Tahun depan lagi, ya?`,
  ],
};
