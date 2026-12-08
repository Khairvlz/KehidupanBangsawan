/* ==========================================================
   data.js
   Semua isi konten ada di sini. Mau ubah teks? Cukup edit file ini.
   ========================================================== */

const TYPING_LINES = [
  'Laporan Pertanggungjawaban periode April 2026 – Januari 2027.',
  'Lima dari enam program kerja <b>terlaksana</b>.',
  'Siap dipresentasikan di sidang pleno.',
];

const FLOW_STEPS = [
  { title: 'Pembukaan',      text: 'Moderator atau pimpinan sidang membuka forum.' },
  { title: 'Presentasi LPJ', text: 'Ketua Sekbid menjelaskan laporan.' },
  { title: 'Tanya Jawab',    text: 'Peserta bertanya soal program, hasil, kendala, anggaran.' },
  { title: 'Tanggapan',      text: 'Peserta memberi masukan dan evaluasi.' },
  { title: 'Keputusan',      text: 'Laporan ditanggapi atau diterima sesuai mekanisme.' },
];

const PROGRAMS = [
  { freq: 'Setiap Senin',      title: 'Pengawasan Upacara',   desc: 'Mengawasi siswa yang tidak menggunakan atribut lengkap.',               done: true },
  { freq: 'Tiap 2 minggu',     title: 'Quiz di Instagram',    desc: 'Menambah wawasan siswa dengan cara yang santai.',                       done: true },
  { freq: 'Setiap bulan',      title: 'Video Edukasi',        desc: 'Mengenalkan tugas Sekbid Kehidupan Berbangsa.',                         done: true },
  { freq: 'Setiap Jumat',      title: 'Latihan Upacara',      desc: 'Mengajar dan mengawasi, membantu menertibkan petugas upacara.',         done: true },
  { freq: 'Acara kemerdekaan', title: 'Poster Kemerdekaan',   desc: 'Edukasi tentang Pancasila, persatuan, dan toleransi.',                  done: true },
  { freq: 'Hari Pramuka',      title: 'Poster Hari Pramuka',  desc: 'Tidak terlaksana karena kesalahan penempatan tanggal sehingga persiapan terlambat.', done: false },
];

const EVALUATION = [
  {
    type: 'good',
    title: '✅ Berjalan baik',
    items: [
      'Koordinasi antaranggota lancar.',
      'Anggaran digunakan sesuai kebutuhan.',
      'Peserta antusias mengikuti kegiatan.',
    ],
  },
  {
    type: 'problem',
    title: '⚠️ Kendala',
    items: [
      'Jadwal berbenturan dengan kegiatan sekolah.',
      'Anggaran terbatas.',
      'Komunikasi antaranggota terkadang kurang cepat.',
    ],
  },
  {
    type: 'advice',
    title: '💡 Saran',
    items: [
      'Membuat timeline lebih awal.',
      'Membuat rincian anggaran.',
      'Membagi tugas dengan jelas.',
      'Memperbaiki dokumentasi kegiatan.',
    ],
  },
];

const QA_LIST = [
  {
    question: 'Kenapa program Poster Hari Pramuka tidak terlaksana?',
    answer: '“Karena kami mengalami kesalahan dalam penempatan tanggal, sehingga persiapan poster menjadi terlambat. Hal ini menjadi evaluasi bagi kami agar ke depannya penyusunan timeline dan pengecekan tanggal kegiatan dilakukan lebih awal.”',
  },
  {
    question: 'Apa hasil nyata dari program quiz?',
    answer: '“Melalui program quiz, siswa mendapatkan tambahan wawasan dan pengetahuan. Kami juga melihat adanya antusiasme siswa melalui partisipasi mereka dalam menjawab quiz di Instagram OSIS.”',
  },
  {
    question: 'Apa kendala terbesar selama menjalankan program kerja?',
    answer: '“Salah satu kendala yang kami hadapi adalah bentroknya jadwal kegiatan dengan aktivitas sekolah, keterbatasan anggaran, dan komunikasi antaranggota yang terkadang kurang cepat saat persiapan.”',
  },
  {
    question: 'Apa yang akan diperbaiki oleh kepengurusan berikutnya?',
    answer: '“Kami menyarankan agar timeline dibuat lebih awal, pembagian tugas diperjelas, serta koordinasi dan dokumentasi kegiatan ditingkatkan agar program kerja bisa berjalan lebih maksimal.”',
  },
  {
    question: 'Bagaimana pertanggungjawaban anggarannya?',
    answer: 'Siapkan nominal dan bukti pengeluaran yang sebenarnya. Jangan mengarang angka. Di dokumen saat ini belum terlihat rincian nominal anggaran maupun struk pengeluaran, jadi lengkapi dulu sebelum sidang.',
  },
];

const CHECKLIST = [
  {
    title: 'Lengkapi Bagian D',
    text: 'Judulnya bukti anggaran dan dokumentasi kegiatan, tetapi halaman 5–6 lebih terlihat sebagai dokumentasi desain/poster. Pastikan bukti kegiatan dan anggaran tersedia.',
  },
  {
    title: 'Periksa periode LPJ',
    text: 'Tertulis April 2026–Januari 2027, sedangkan tanggal penyusunan 20 November 2026. Pastikan sesuai arahan sekolah.',
  },
  {
    title: 'Siapkan screenshot quiz',
    text: 'Bukti partisipasi dan pelaksanaan quiz di Instagram OSIS.',
  },
  {
    title: 'Siapkan video edukasi & poster',
    text: 'Arsip video edukasi bulanan dan poster yang sudah dibuat.',
  },
  {
    title: 'Dokumentasi pengawasan upacara',
    text: 'Foto kegiatan pengawasan dan latihan upacara.',
  },
  {
    title: 'Bukti anggaran',
    text: 'Rincian nominal dan struk pengeluaran yang sebenarnya.',
  },
];
