/**
 * Bank Soal Modul 5: Cerita & Teka-Teki Naratif
 * Kategori: "lateral" | "logika" | "misteri" | "intrik"
 * Kesulitan: "mudah" | "sedang" | "sulit"
 */
window.CERITA_BANK = [
  // ================= LATERAL (5) =================
  {
    id: 'bk-lat-1',
    title: 'Penjaga dan Lampu Mati',
    category: 'lateral',
    difficulty: 'mudah',
    text: 'Seorang penjaga pantai mematikan lampu mercusuar lalu tidur tenang. Paginya ia membaca berita sebuah kapal karam di karang dekat situ. Ia tidak terkejut, tetapi menangis menyesal.',
    question: 'Mengapa ia mematikan lampu?',
    options: [
      'Ia mengira tidak ada kapal karena jadwal pelayaran kosong.',
      'Ia ingin menyabotase kapal.',
      'Generator terbakar.'
    ],
    correctOption: 0,
    keywords: ['jadwal', 'kosong', 'tidak ada kapal', 'mengira'],
    solution: 'Ia mengira laut kosong karena jadwal pelayaran dibatalkan, lalu mematikan lampu untuk menghemat bahan bakar.',
    explanation: 'Tangisannya menunjukkan penyesalan atas kelalaian informasi, bukan niat jahat.',
    clues: ['Tidur tenang setelah mematikan lampu.', 'Menangis menyesal di pagi hari.'],
    lateralQA: [
      { q: 'Apakah ia berniat mencelakai?', a: 'Tidak.' },
      { q: 'Apakah ia tahu ada kapal?', a: 'Tidak.' },
      { q: 'Apakah lampunya rusak?', a: 'Tidak.' }
    ]
  },
  {
    id: 'bk-lat-2',
    title: 'Kamar Berlantai Basah',
    category: 'lateral',
    difficulty: 'sedang',
    text: 'Di ruangan tertutup terdapat genangan air, pecahan kaca, dan dua tokoh bernama Dara dan Riko yang tidak bernyawa. Tidak ada jejak kaki lain.',
    question: 'Apa yang terjadi pada Dara dan Riko?',
    options: [
      'Dara dan Riko adalah dua ekor ikan di akuarium yang pecah.',
      'Mereka keracunan gelas minum.',
      'Atap ruangan bocor.'
    ],
    correctOption: 0,
    keywords: ['ikan', 'akuarium', 'kaca', 'air'],
    solution: 'Keduanya adalah ikan hias; akuariumnya jatuh dan pecah.',
    explanation: 'Melepaskan asumsi bahwa nama merujuk pada manusia langsung menyelesaikan kontradiksi ruangan tertutup.',
    clues: ['Tidak disebut kata manusia.', 'Air dan kaca berada di satu titik.'],
    lateralQA: [
      { q: 'Apakah mereka manusia?', a: 'Tidak.' },
      { q: 'Apakah mereka butuh air untuk hidup?', a: 'Ya.' }
    ]
  },
  {
    id: 'bk-lat-3',
    title: 'Pria di Lantai Dua Belas',
    category: 'lateral',
    difficulty: 'sulit',
    text: 'Setiap kerja seorang pria turun lift dari lantai 12 ke lobi. Saat pulang, ia naik sampai lantai 7 lalu jalan kaki, kecuali saat hujan atau ada orang lain di lift.',
    question: 'Mengapa ia berhenti di lantai 7?',
    options: [
      'Ia bertubuh pendek sehingga tidak sampai ke tombol 12 tanpa payung atau orang lain.',
      'Ia suka olahraga 5 lantai.',
      'Lift rusak di atas lantai 7.'
    ],
    correctOption: 0,
    keywords: ['pendek', 'tombol', 'payung', 'menjangkau'],
    solution: 'Ia tidak bisa menjangkau tombol lantai 12 dengan tangannya sendiri.',
    explanation: 'Dua pengecualian (hujan/payung dan orang lain) sama-sama membantu menekan tombol tinggi.',
    clues: ['Selalu bisa turun ke lobi.', 'Pengecualian spesifik saat hujan atau ramai.'],
    lateralQA: [
      { q: 'Apakah karena olahraga?', a: 'Tidak.' },
      { q: 'Apakah tinggi badannya berpengaruh?', a: 'Ya.' }
    ]
  },
  {
    id: 'bk-lat-4',
    title: 'Dua Gelas Es Teh',
    category: 'lateral',
    difficulty: 'mudah',
    text: 'Dua orang teman memesan es teh yang sama persis di sebuah kafe. Raka meminum miliknya sangat cepat, lalu pergi dengan sehat. Gilang meminumnya perlahan selama satu jam, lalu dilarikan ke rumah sakit karena keracunan.',
    question: 'Mengapa hanya Gilang yang keracunan?',
    options: [
      'Racunnya berada di dalam es batu yang baru mencair saat diminum perlahan.',
      'Alergi dingin.',
      'Pelayan menukar gelas.'
    ],
    correctOption: 0,
    keywords: ['es', 'es batu', 'mencair', 'lambat'],
    solution: 'Racunnya dibekukan di dalam es batu. Raka menghabiskan teh sebelum es mencair, sedangkan Gilang membiarkan es mencair sepenuhnya.',
    explanation: 'Perbedaan utama antara keduanya hanya kecepatan minum (waktu kontak dengan es).',
    clues: ['Minuman yang dipesan sama persis.', 'Raka minum cepat, Gilang minum perlahan.'],
    lateralQA: [
      { q: 'Apakah racunnya ada di teh cairnya sejak awal?', a: 'Tidak.' },
      { q: 'Apakah es batu berpengaruh?', a: 'Ya.' }
    ]
  },
  {
    id: 'bk-lat-5',
    title: 'Mobil Hitam Tanpa Lampu',
    category: 'lateral',
    difficulty: 'sedang',
    text: 'Di jalanan yang sepi dan seluruh lampu jalannya padam, sebuah mobil hitam tanpa lampu depan melaju kencang. Seekor kucing hitam tiba-tiba menyeberang tepat di depannya, tetapi pengemudi langsung mengerem tepat waktu.',
    question: 'Bagaimana pengemudi bisa melihat kucing hitam itu?',
    options: [
      'Kejadiannya berlangsung pada siang hari.',
      'Kucing itu memakai kalung menyala.',
      'Pengemudi memakai kacamata inframerah.'
    ],
    correctOption: 0,
    keywords: ['siang', 'terang', 'pagi', 'matahari'],
    solution: 'Kejadiannya terjadi di siang hari saat matahari terang.',
    explanation: 'Cerita sengaja menyebut lampu jalan padam dan warna hitam untuk memicu asumsi malam hari.',
    clues: ['Tidak pernah disebutkan bahwa hari sudah malam.'],
    lateralQA: [
      { q: 'Apakah kejadiannya malam hari?', a: 'Tidak.' },
      { q: 'Apakah pengemudi punya alat bantu penglihatan khusus?', a: 'Tidak.' }
    ]
  },

  // ================= LOGIKA (5) =================
  {
    id: 'bk-log-1',
    title: 'Tiga Kotak Kopi Salah Label',
    category: 'logika',
    difficulty: 'mudah',
    text: 'Ada tiga kotak buram berlabel "Arabika", "Robusta", dan "Campuran". Semua label pasti SALAH. Anda boleh mengambil satu biji dari satu kotak.',
    question: 'Dari kotak mana Anda mengambil biji?',
    options: ['Dari kotak berlabel "Campuran".', 'Dari "Arabika".', 'Dari "Robusta".'],
    correctOption: 0,
    keywords: ['campuran', 'semua salah', 'murni'],
    solution: 'Ambil dari kotak "Campuran" karena pasti berisi murni satu jenis.',
    explanation: 'Satu kepastian di kotak "Campuran" langsung mengunci dua kotak sisanya.',
    clues: ['Semua label salah.']
  },
  {
    id: 'bk-log-2',
    title: 'Urutan Meja Rapat',
    category: 'logika',
    difficulty: 'sedang',
    text: 'Ardi, Bela, Citra, dan Dani duduk kursi 1 (kiri) sampai 4 (kanan). Bela tidak di ujung. Dani tepat di kanan Ardi. Citra tidak di sebelah Ardi.',
    question: 'Siapa di kursi 4?',
    options: ['Citra', 'Dani', 'Bela'],
    correctOption: 0,
    keywords: ['citra', '4', 'kanan'],
    solution: 'Urutan: Ardi (1), Dani (2), Bela (3), Citra (4).',
    explanation: 'Pasangan Ardi-Dani di 1-2 memaksa Bela di 3 dan Citra di 4.',
    clues: ['Bela bukan 1 atau 4.', 'Ardi dan Dani menempel.']
  },
  {
    id: 'bk-log-3',
    title: 'Kebenaran di Pos Jaga',
    category: 'logika',
    difficulty: 'sulit',
    text: 'Hadi: "Bukan saya." Indra: "Hadi berbohong." Jaya: "Indra jujur, dan kunci ada pada saya." Satu selalu jujur, satu selalu bohong, satu bergantian.',
    question: 'Mengapa pernyataan Jaya mustahil benar?',
    options: [
      'Jika Indra jujur, berarti Hadi berbohong sehingga kunci di Hadi, bukan Jaya.',
      'Hadi dan Indra sama-sama jujur.',
      'Indra tidak punya kunci.'
    ],
    correctOption: 0,
    keywords: ['indra', 'hadi', 'kontradiksi', 'bohong'],
    solution: 'Klaim Jaya memuat kontradiksi langsung di antara dua bagiannya.',
    explanation: 'Dalam kalimat majemuk "A dan B", jika A memaksa B salah, seluruh kalimat pasti bohong.',
    clues: ['Kalimat majemuk Jaya.']
  },
  {
    id: 'bk-log-4',
    title: 'Sembilan Koin Satu Palsu',
    category: 'logika',
    difficulty: 'sedang',
    text: 'Ada 9 koin yang tampak identik, tetapi tepat 1 koin sedikit lebih ringan dari 8 koin lainnya. Anda memiliki neraca dua lengan tanpa anak timbangan.',
    question: 'Berapa kali penimbangan minimum yang pasti cukup untuk menemukan koin palsu itu?',
    options: ['2 kali penimbangan.', '3 kali penimbangan.', '4 kali penimbangan.'],
    correctOption: 0,
    keywords: ['2', 'dua', 'tiga kelompok', 'bagi tiga'],
    solution: 'Cukup 2 kali penimbangan dengan membagi koin menjadi tiga kelompok berisi 3 koin.',
    explanation: 'Timbang kelompok A (3) vs B (3). Jika seimbang, koin palsu di C; jika berat sebelah, ambil kelompok yang lebih ringan. Ulangi pada 3 koin tersisa (1 vs 1) untuk menemukan koin ringan.',
    clues: ['Neraca punya 3 kemungkinan hasil: kiri ringan, kanan ringan, atau seimbang.']
  },
  {
    id: 'bk-log-5',
    title: 'Tiga Sakelar Lampu',
    category: 'logika',
    difficulty: 'mudah',
    text: 'Di luar ruangan tertutup ada 3 sakelar (1, 2, 3). Di dalam ruangan ada 1 lampu pijar biasa. Anda hanya boleh masuk ruangan sekali untuk memastikan sakelar mana yang menghidupkan lampu.',
    question: 'Cara apa yang bisa memastikan sakelar yang benar hanya dalam sekali masuk?',
    options: [
      'Nyalakan sakelar 1 selama beberapa menit lalu matikan, nyalakan sakelar 2, lalu masuk dan rasakan suhu bohlam.',
      'Nyalakan semua sakelar bersamaan lalu masuk.',
      'Tebak acak salah satu sakelar.'
    ],
    correctOption: 0,
    keywords: ['panas', 'suhu', 'hangat', 'sentuh'],
    solution: 'Manfaatkan dua sinyal berbeda: cahaya dan panas. Bohlam menyala = sakelar 2; mati tapi hangat = sakelar 1; mati dan dingin = sakelar 3.',
    explanation: 'Ketika satu indra (penglihatan) hanya memberi 2 keadaan (nyala/mati), tambahkan keadaan fisik kedua (panas/dingin).',
    clues: ['Lampu pijar menghasilkan panas saat menyala.']
  },

  // ================= MISTERI 2 MENIT (5) =================
  {
    id: 'bk-mis-1',
    title: 'Jam Tangan di Ruang Arsip',
    category: 'misteri',
    difficulty: 'mudah',
    text: 'Pukul 20.15 lampu ruang arsip padam 10 menit. Berkas tender hilang. Pak Bima berkata ia melihat jam tangannya menunjukkan 20.18 di koridor. Ruangan dan koridor tidak punya jendela maupun lampu darurat.',
    question: 'Apa kesalahan kesaksian Pak Bima?',
    options: [
      'Ia mengaku melihat jam di tempat gelap total tanpa cahaya.',
      'Ia pulang terlalu malam.',
      'Ia tidak mengejar suara langkah.'
    ],
    correctOption: 0,
    keywords: ['gelap', 'jam', '20.18', 'cahaya'],
    solution: 'Ia tidak mungkin membaca jam 20.18 tanpa sumber cahaya.',
    explanation: 'Cocokkan klaim visual saksi dengan kondisi pencahayaan lingkungan.',
    clues: ['Tidak ada jendela atau lampu darurat.']
  },
  {
    id: 'bk-mis-2',
    title: 'Kopi Panas di Meja Direktur',
    category: 'misteri',
    difficulty: 'sedang',
    text: 'Tono masuk pukul 13.45 mengantar kopi panas lalu langsung keluar. Sarti masuk pukul 14.30 dan berkata kopi masih sangat panas seperti baru dituang. Suhu AC ruangan 19°C.',
    question: 'Apa kejanggalan utamanya?',
    options: [
      'Kopi tidak mungkin masih sangat panas setelah 45 menit di ruang AC 19°C.',
      'Tono hanya masuk 30 detik.',
      'Sarti terlalu rajin.'
    ],
    correctOption: 0,
    keywords: ['kopi', 'panas', '45 menit', '19'],
    solution: 'Terdapat ketidaksesuaian waktu antara pengantaran 13.45 dan suhu kopi pukul 14.30.',
    explanation: 'Detail suhu (19°C) dan durasi (45 menit) membongkar klaim waktu palsu.',
    clues: ['Selisih 45 menit.', 'Suhu ruangan dingin.']
  },
  {
    id: 'bk-mis-3',
    title: 'Kaca Pintu yang Pecah dari Luar',
    category: 'misteri',
    difficulty: 'sedang',
    text: 'Pemilik galeri mengklaim pencuri melempar batu dari trotoar luar. Polisi melihat hampir seluruh pecahan kaca berada di trotoar luar, bukan di lantai dalam toko.',
    question: 'Mengapa pemilik galeri dicurigai?',
    options: [
      'Pecahan kaca berada di luar, artinya kaca dipukul dari dalam.',
      'Lukisannya terlalu kecil.',
      'Tidak ada batu ditemukan.'
    ],
    correctOption: 0,
    keywords: ['pecahan', 'luar', 'dalam', 'rekayasa'],
    solution: 'Arah serpihan mengikuti arah gaya benturan.',
    explanation: 'Lemparan dari luar mendorong kaca ke dalam toko.',
    clues: ['Pecahan hampir semua di luar.']
  },
  {
    id: 'bk-mis-4',
    title: 'Pesan Terakhir di Draf Email',
    category: 'misteri',
    difficulty: 'sulit',
    text: 'Draf email perpisahan diketik pukul 08.42. Namun riwayat komputer menunjukkan file spreadsheet cabang barat baru ditutup manual pukul 08.46, lalu korban ditemukan pingsan pukul 08.50.',
    question: 'Mengapa ini diduga jebakan?',
    options: [
      'Ada aktivitas manual menutup spreadsheet pukul 08.46 setelah draf ditulis.',
      'Draf seharusnya terkirim otomatis.',
      'Jam 08.50 terlalu pagi.'
    ],
    correctOption: 0,
    keywords: ['08.46', '08.42', 'spreadsheet', 'urutan'],
    solution: 'Urutan 08.42 ke 08.46 menandakan ada aktivitas menghapus jejak setelah surat ditulis.',
    explanation: 'Periksa kronologi menit per menit untuk mendeteksi tindakan yang tidak selaras.',
    clues: ['08.42 draf.', '08.46 tutup file manual.']
  },
  {
    id: 'bk-mis-5',
    title: 'Payung Kering di Teras',
    category: 'misteri',
    difficulty: 'mudah',
    text: 'Hujan deras turun dari pukul 17.00 hingga 19.00. Saat dompet manajer hilang dari ruang rapat pukul 18.30, satpam berkata ia baru saja melihat Deni berlari masuk dari parkiran terbuka pukul 18.20 tanpa payung. Namun pakaian dan sepatu Deni kering sempurna.',
    question: 'Apa kesimpulan paling masuk akal?',
    options: [
      'Satpam berbohong atau salah orang karena siapa pun dari parkiran terbuka pukul 18.20 pasti basah kuyup.',
      'Deni sangat cepat berlari sehingga tidak kena hujan.',
      'Dompet hilang sejak pagi.'
    ],
    correctOption: 0,
    keywords: ['kering', 'hujan', 'basah', 'satpam'],
    solution: 'Kesaksian satpam bertentangan dengan fakta hujan deras pukul 17.00–19.00.',
    explanation: 'Bukti fisik (pakaian kering) mengalahkan klaim lisan saksi.',
    clues: ['Hujan deras 17.00–19.00.', 'Pakaian Deni kering.']
  },

  // ================= INTRIK (5) =================
  {
    id: 'bk-int-1',
    title: 'Tawaran Cepat di Meja Negosiasi',
    category: 'intrik',
    difficulty: 'sedang',
    text: 'Vendor lama mendadak memberi diskon 35% jika kontrak 3 tahun diteken sebelum jam 17.00 hari ini. Semenit sebelumnya, manajer Anda tahu startup lokal baru mengirim proposal uji coba gratis.',
    question: 'Apa niat sebenarnya vendor lama?',
    options: [
      'Mengunci kontrak sebelum direksi membaca penawaran pesaing baru.',
      'Murni membantu efisiensi.',
      'Sedang kejar target biasa.'
    ],
    correctOption: 0,
    keywords: ['mengunci', 'kontrak', 'pesaing', 'tiga tahun'],
    solution: 'Taktik urgensi buatan dipakai untuk menutup ruang evaluasi pembeli.',
    explanation: 'Diskon besar + tenggat sempit + kontrak panjang = sinyal menghalangi perbandingan.',
    clues: ['Batas waktu 17.00 hari ini.', 'Ada proposal pesaing.']
  },
  {
    id: 'bk-int-2',
    title: 'Pujian yang Terlalu Spesifik',
    category: 'intrik',
    difficulty: 'sulit',
    text: 'Di depan wakil direktur, Yoga memuji saingannya Mira sebagai "eksekutor patuh tanpa banyak debat", lalu berharap Mira tidak kewalahan mengambil keputusan strategis seperti kuartal lalu (padahal laporan resmi membantahnya).',
    question: 'Apa strategi yang dimainkan Yoga?',
    options: [
      'Menanamkan keraguan halus tentang kapasitas strategis Mira lewat pujian.',
      'Benar-benar mendukung Mira.',
      'Lupa isi laporan.'
    ],
    correctOption: 0,
    keywords: ['keraguan', 'halus', 'pujian', 'strategis'],
    solution: 'Ia memakai pujian beracun untuk membingkai Mira tidak cocok memimpin.',
    explanation: 'Pisahkan nada ramah di permukaan dari citra yang tertinggal di benak pendengar.',
    clues: ['Klaim negatif bertentangan dengan laporan resmi.']
  },
  {
    id: 'bk-int-3',
    title: 'Rapat Mendadak Sebelum Presentasi',
    category: 'intrik',
    difficulty: 'mudah',
    text: 'Lima belas menit sebelum Anda mempresentasikan proyek unggulan ke klien besar, seorang rekan dari tim lain meminta Anda meninjau 40 halaman lampiran kontraknya yang ia sebut "darurat dan tidak bisa ditunda".',
    question: 'Apa tindakan paling strategis sebelum menuruti permintaannya?',
    options: [
      'Menunda tinjauan lampiran hingga selesai presentasi agar fokus utama tidak terpecah.',
      'Langsung membaca seluruh 40 halaman sambil terburu-buru.',
      'Membatalkan presentasi klien.'
    ],
    correctOption: 0,
    keywords: ['tunda', 'fokus', 'prioritas', 'setelah presentasi'],
    solution: 'Lindungi fokus presentasi utama Anda dan tawarkan waktu khusus setelah rapat klien selesai.',
    explanation: 'Melempar "tugas darurat" tepat sebelum momen krusial sering menjadi taktik pengalih perhatian atau kesalahan manajemen prioritas.',
    clues: ['Tenggat sangat dekat (15 menit).', 'Dokumen terlalu panjang (40 halaman).']
  },
  {
    id: 'bk-int-4',
    title: 'Dua Pilihan yang Sama-Sama Berat',
    category: 'intrik',
    difficulty: 'sedang',
    text: 'Seorang negosiator berkata: "Kami hanya punya dua opsi untuk proyek ini: kurangi kualitas keamanan agar selesai bulan depan, atau bayar biaya tambahan 50% agar jadwal tetap aman." Ia tidak menyebutkan opsi memperpanjang jadwal.',
    question: 'Teknik manipulasi argumen apa yang sedang digunakan?',
    options: [
      'Dilema palsu (false dilemma) — menyembunyikan opsi ketiga yang lebih masuk akal.',
      'Argumen ad hominem.',
      'Generalisasi terburu-buru.'
    ],
    correctOption: 0,
    keywords: ['dilema palsu', 'opsi ketiga', 'perpanjang', 'tersembunyi'],
    solution: 'Ia membatasi pilihan menjadi dua ekstrem yang menguntungkannya agar Anda tidak meminta opsi perpanjangan jadwal.',
    explanation: 'Saat lawan bicara memaksa "pilih A atau B", langkah pertama selalu mencari opsi C yang tidak disebutkan.',
    clues: ['Opsi perpanjangan waktu tidak disebutkan sama sekali.']
  },
  {
    id: 'bk-int-5',
    title: 'Tukar Informasi Tanpa Risiko',
    category: 'intrik',
    difficulty: 'sulit',
    text: 'Dalam diskusi kemitraan, pihak lawan sangat antusias meminta Anda membuka seluruh data margin keuntungan dan daftar pemasok terlebih dahulu "demi membangun rasa saling percaya", sambil berkata data mereka baru siap minggu depan.',
    question: 'Apa risiko strategis terbesar jika Anda langsung menuruti permintaan tersebut?',
    options: [
      'Anda kehilangan daya tawar karena mereka bisa memotong harga atau menghubungi pemasok langsung tanpa komitmen apa pun.',
      'Rapat menjadi terlalu cepat selesai.',
      'Tidak ada risiko karena mereka terlihat ramah.'
    ],
    correctOption: 0,
    keywords: ['daya tawar', 'pemasok', 'asimetri', 'timbal balik'],
    solution: 'Pertukaran informasi asimetris menguras posisi tawar Anda; selalu terapkan prinsip pertukaran bertahap (quid pro quo).',
    explanation: 'Rasa percaya dalam negosiasi dibangun lewat keterbukaan yang seimbang dan bertahap, bukan penyerahan sepihak.',
    clues: ['Diminta membuka data sensitif duluan.', 'Pihak lawan menunda data mereka minggu depan.']
  }
];
