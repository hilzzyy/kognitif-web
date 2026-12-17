/**
 * Bank Soal Modul 5: Cerita & Teka-Teki Naratif (104 Cerita)
 * Kategori: "lateral" (26) | "logika" (26) | "misteri" (26) | "intrik" (26)
 * Kesulitan: "mudah" | "sedang" | "sulit"
 */
window.CERITA_BANK = [
  {
    "id": "bk-lat-1",
    "title": "Penjaga dan Lampu Mati",
    "category": "lateral",
    "difficulty": "mudah",
    "text": "Seorang penjaga pantai mematikan lampu mercusuar lalu tidur tenang. Paginya ia membaca berita sebuah kapal karam di karang dekat situ. Ia tidak terkejut, tetapi menangis menyesal.",
    "question": "Mengapa ia mematikan lampu?",
    "options": [
      "Ia mengira tidak ada kapal karena jadwal pelayaran kosong.",
      "Ia ingin menyabotase kapal.",
      "Generator terbakar."
    ],
    "correctOption": 0,
    "keywords": [
      "jadwal",
      "kosong",
      "tidak ada kapal",
      "mengira"
    ],
    "solution": "Ia mengira laut kosong karena jadwal pelayaran dibatalkan, lalu mematikan lampu untuk menghemat bahan bakar.",
    "explanation": "Tangisannya menunjukkan penyesalan atas kelalaian informasi, bukan niat jahat.",
    "clues": [
      "Tidur tenang setelah mematikan lampu.",
      "Menangis menyesal di pagi hari."
    ],
    "lateralQA": [
      {
        "q": "Apakah ia berniat mencelakai?",
        "a": "Tidak."
      },
      {
        "q": "Apakah ia tahu ada kapal?",
        "a": "Tidak."
      },
      {
        "q": "Apakah lampunya rusak?",
        "a": "Tidak."
      }
    ]
  },
  {
    "id": "bk-lat-2",
    "title": "Kamar Berlantai Basah",
    "category": "lateral",
    "difficulty": "sedang",
    "text": "Di ruangan tertutup terdapat genangan air, pecahan kaca, dan dua tokoh bernama Dara dan Riko yang tidak bernyawa. Tidak ada jejak kaki lain.",
    "question": "Apa yang terjadi pada Dara dan Riko?",
    "options": [
      "Dara dan Riko adalah dua ekor ikan di akuarium yang pecah.",
      "Mereka keracunan gelas minum.",
      "Atap ruangan bocor."
    ],
    "correctOption": 0,
    "keywords": [
      "ikan",
      "akuarium",
      "kaca",
      "air"
    ],
    "solution": "Keduanya adalah ikan hias; akuariumnya jatuh dan pecah.",
    "explanation": "Melepaskan asumsi bahwa nama merujuk pada manusia langsung menyelesaikan kontradiksi ruangan tertutup.",
    "clues": [
      "Tidak disebut kata manusia.",
      "Air dan kaca berada di satu titik."
    ],
    "lateralQA": [
      {
        "q": "Apakah mereka manusia?",
        "a": "Tidak."
      },
      {
        "q": "Apakah mereka butuh air untuk hidup?",
        "a": "Ya."
      }
    ]
  },
  {
    "id": "bk-lat-3",
    "title": "Pria di Lantai Dua Belas",
    "category": "lateral",
    "difficulty": "sulit",
    "text": "Setiap kerja seorang pria turun lift dari lantai 12 ke lobi. Saat pulang, ia naik sampai lantai 7 lalu jalan kaki, kecuali saat hujan atau ada orang lain di lift.",
    "question": "Mengapa ia berhenti di lantai 7?",
    "options": [
      "Ia bertubuh pendek sehingga tidak sampai ke tombol 12 tanpa payung atau orang lain.",
      "Ia suka olahraga 5 lantai.",
      "Lift rusak di atas lantai 7."
    ],
    "correctOption": 0,
    "keywords": [
      "pendek",
      "tombol",
      "payung",
      "menjangkau"
    ],
    "solution": "Ia tidak bisa menjangkau tombol lantai 12 dengan tangannya sendiri.",
    "explanation": "Dua pengecualian (hujan/payung dan orang lain) sama-sama membantu menekan tombol tinggi.",
    "clues": [
      "Selalu bisa turun ke lobi.",
      "Pengecualian spesifik saat hujan atau ramai."
    ],
    "lateralQA": [
      {
        "q": "Apakah karena olahraga?",
        "a": "Tidak."
      },
      {
        "q": "Apakah tinggi badannya berpengaruh?",
        "a": "Ya."
      }
    ]
  },
  {
    "id": "bk-lat-4",
    "title": "Dua Gelas Es Teh",
    "category": "lateral",
    "difficulty": "mudah",
    "text": "Dua orang teman memesan es teh yang sama persis di sebuah kafe. Raka meminum miliknya sangat cepat, lalu pergi dengan sehat. Gilang meminumnya perlahan selama satu jam, lalu dilarikan ke rumah sakit karena keracunan.",
    "question": "Mengapa hanya Gilang yang keracunan?",
    "options": [
      "Racunnya berada di dalam es batu yang baru mencair saat diminum perlahan.",
      "Alergi dingin.",
      "Pelayan menukar gelas."
    ],
    "correctOption": 0,
    "keywords": [
      "es",
      "es batu",
      "mencair",
      "lambat"
    ],
    "solution": "Racunnya dibekukan di dalam es batu. Raka menghabiskan teh sebelum es mencair, sedangkan Gilang membiarkan es mencair sepenuhnya.",
    "explanation": "Perbedaan utama antara keduanya hanya kecepatan minum (waktu kontak dengan es).",
    "clues": [
      "Minuman yang dipesan sama persis.",
      "Raka minum cepat, Gilang minum perlahan."
    ],
    "lateralQA": [
      {
        "q": "Apakah racunnya ada di teh cairnya sejak awal?",
        "a": "Tidak."
      },
      {
        "q": "Apakah es batu berpengaruh?",
        "a": "Ya."
      }
    ]
  },
  {
    "id": "bk-lat-5",
    "title": "Mobil Hitam Tanpa Lampu",
    "category": "lateral",
    "difficulty": "sedang",
    "text": "Di jalanan yang sepi dan seluruh lampu jalannya padam, sebuah mobil hitam tanpa lampu depan melaju kencang. Seekor kucing hitam tiba-tiba menyeberang tepat di depannya, tetapi pengemudi langsung mengerem tepat waktu.",
    "question": "Bagaimana pengemudi bisa melihat kucing hitam itu?",
    "options": [
      "Kejadiannya berlangsung pada siang hari.",
      "Kucing itu memakai kalung menyala.",
      "Pengemudi memakai kacamata inframerah."
    ],
    "correctOption": 0,
    "keywords": [
      "siang",
      "terang",
      "pagi",
      "matahari"
    ],
    "solution": "Kejadiannya terjadi di siang hari saat matahari terang.",
    "explanation": "Cerita sengaja menyebut lampu jalan padam dan warna hitam untuk memicu asumsi malam hari.",
    "clues": [
      "Tidak pernah disebutkan bahwa hari sudah malam."
    ],
    "lateralQA": [
      {
        "q": "Apakah kejadiannya malam hari?",
        "a": "Tidak."
      },
      {
        "q": "Apakah pengemudi punya alat bantu penglihatan khusus?",
        "a": "Tidak."
      }
    ]
  },
  {
    "id": "bk-lat-6",
    "title": "Dua Saudara Kembar",
    "category": "lateral",
    "difficulty": "mudah",
    "text": "Dua anak lahir dari ibu yang sama, pada tanggal, bulan, dan tahun yang sama, serta hanya berselang lima menit. Namun mereka bukan anak kembar.",
    "question": "Bagaimana mungkin itu terjadi?",
    "options": [
      "Mereka bagian dari kelahiran kembar tiga (triplet) atau lebih.",
      "Salah satunya diadopsi.",
      "Beda rumah sakit."
    ],
    "correctOption": 0,
    "keywords": [
      "kembar tiga",
      "triplet",
      "tiga",
      "empat"
    ],
    "solution": "Mereka adalah dua dari tiga (atau lebih) bayi yang lahir bersamaan.",
    "explanation": "Istilah 'bukan kembar (dua)' menjebak asumsi jumlah total anak yang dilahirkan.",
    "clues": [
      "Tidak disebutkan hanya ada dua bayi."
    ]
  },
  {
    "id": "bk-lat-7",
    "title": "Cegukan di Kedai",
    "category": "lateral",
    "difficulty": "mudah",
    "text": "Seorang pria masuk ke kedai dan meminta segelas air putih. Penjaga kedai malah membanting nampan logam sangat keras di dekat telinganya hingga ia kaget setengah mati. Pria itu lalu tersenyum, mengucapkan terima kasih, dan pergi tanpa minum air.",
    "question": "Mengapa ia berterima kasih?",
    "options": [
      "Ia sedang cegukan, dan rasa kaget langsung menghilangkan cegukannya.",
      "Ia lupa membawa dompet.",
      "Ia sedang menguji penjaga kedai."
    ],
    "correctOption": 0,
    "keywords": [
      "cegukan",
      "kaget",
      "sembuh"
    ],
    "solution": "Pria itu masuk untuk meminta air karena cegukan; penjaga kedai menyadarinya dan mengagetkannya agar sembuh seketika.",
    "explanation": "Tindakan ekstrem yang tampak bermusuhan ternyata solusi untuk masalah medis ringan.",
    "clues": [
      "Ia meminta air putih lalu tidak meminumnya sama sekali."
    ]
  },
  {
    "id": "bk-lat-8",
    "title": "Balok Es di Tengah Kamar",
    "category": "lateral",
    "difficulty": "sedang",
    "text": "Sebuah gudang kayu terkunci dari dalam. Di tengah lantai hanya ada genangan air dan sisa tali yang terikat di balok langit-langit, tanpa kursi atau tangga di dalam ruangan.",
    "question": "Bagaimana tali itu bisa dipasang di langit-langit tinggi?",
    "options": [
      "Orang itu berdiri di atas balok es besar yang kemudian mencair seluruhnya.",
      "Ia melompat sangat tinggi.",
      "Ia memanjat dinding kayu."
    ],
    "correctOption": 0,
    "keywords": [
      "balok es",
      "es",
      "mencair"
    ],
    "solution": "Pijakan yang dipakai adalah balok es besar; setelah mencair, hanya tersisa genangan air.",
    "explanation": "Benda padat sementara bisa hilang meninggalkan jejak fase cairnya.",
    "clues": [
      "Ada genangan air di bawah tali."
    ]
  },
  {
    "id": "bk-lat-9",
    "title": "Jatuh dari Lantai Lima",
    "category": "lateral",
    "difficulty": "mudah",
    "text": "Seorang tukang cat tergelincir dan jatuh dari jendela gedung bertingkat tinggi langsung ke tanah keras. Namun ia bangun tanpa satu pun luka serius atau patah tulang.",
    "question": "Bagaimana ia bisa selamat tanpa luka?",
    "options": [
      "Ia jatuh dari lantai satu (lantai dasar).",
      "Ada trampolin di bawah.",
      "Ia menangkap kabel."
    ],
    "correctOption": 0,
    "keywords": [
      "lantai satu",
      "dasar",
      "rendah"
    ],
    "solution": "Gedungnya memang bertingkat tinggi, tetapi ia sedang mengecat jendela lantai dasar.",
    "explanation": "Otak sering mengasumsikan 'jatuh dari gedung tinggi' berarti dari puncak gedung.",
    "clues": [
      "Tidak disebutkan ia berada di lantai berapa."
    ]
  },
  {
    "id": "bk-lat-10",
    "title": "Dua Kereta Satu Rel",
    "category": "lateral",
    "difficulty": "mudah",
    "text": "Dua kereta api melaju dengan kecepatan tinggi saling berhadapan di satu jalur rel yang sama persis. Namun keduanya tidak pernah bertabrakan meski tidak ada yang mengerem atau berbelok.",
    "question": "Bagaimana itu bisa terjadi?",
    "options": [
      "Keduanya melintas pada waktu atau hari yang berbeda.",
      "Relnya melingkar.",
      "Salah satunya kereta mainan."
    ],
    "correctOption": 0,
    "keywords": [
      "waktu berbeda",
      "jam berbeda",
      "hari berbeda"
    ],
    "solution": "Cerita tidak pernah menyatakan bahwa kedua kereta berada di rel tersebut pada saat yang bersamaan.",
    "explanation": "Mengasumsikan keserentakan waktu adalah bias umum dalam teka-teki lateral.",
    "clues": [
      "Tidak ada kata 'bersamaan'."
    ]
  },
  {
    "id": "bk-lat-11",
    "title": "Pria Tanpa Payung",
    "category": "lateral",
    "difficulty": "mudah",
    "text": "Seorang pria berjalan kaki di tengah hujan deras tanpa payung, topi, atau jas hujan. Seluruh pakaiannya basah kuyup, tetapi tidak ada sehelai pun rambut di kepalanya yang basah.",
    "question": "Mengapa rambutnya tidak basah?",
    "options": [
      "Pria itu botak.",
      "Rambutnya dilapisi lilin.",
      "Ia berlari sangat cepat."
    ],
    "correctOption": 0,
    "keywords": [
      "botak",
      "tidak punya rambut"
    ],
    "solution": "Pria tersebut memang tidak memiliki rambut (botak).",
    "explanation": "Kalimat negatif 'tidak ada sehelai pun yang basah' benar secara logis ketika himpunannya kosong.",
    "clues": [
      "Fokus pada asumsi kepemilikan rambut."
    ]
  },
  {
    "id": "bk-lat-12",
    "title": "Surat Tanpa Alamat",
    "category": "lateral",
    "difficulty": "sedang",
    "text": "Seorang ahli bedah menolak mengoperasi pasien kecelakaan lalu lintas sambil berkata, 'Saya tidak bisa mengoperasinya, ia adalah anak saya!' Padahal ayah pasien tersebut ada di ruang tunggu dan bukan dokter itu.",
    "question": "Siapa ahli bedah itu sebenarnya?",
    "options": [
      "Ibu kandung pasien.",
      "Kakak pasien.",
      "Paman pasien."
    ],
    "correctOption": 0,
    "keywords": [
      "ibu",
      "perempuan",
      "mama"
    ],
    "solution": "Ahli bedah tersebut adalah ibu dari pasien itu.",
    "explanation": "Teka-teki klasik ini menguji bias gender tidak sadar terhadap profesi ahli bedah.",
    "clues": [
      "Tidak disebutkan bahwa ahli bedah itu laki-laki."
    ]
  },
  {
    "id": "bk-lat-13",
    "title": "Tidur di Pagi Hari",
    "category": "lateral",
    "difficulty": "sedang",
    "text": "Di dalam kamar hotel mewah, seseorang tertidur lelap meski telepon berdering terus-menerus dan jendela menghadap jalan raya bising. Namun begitu tetangga kamarnya mengetuk pelan pintu sebelah, ia langsung terbangun.",
    "question": "Mengapa ia terbangun karena ketukan pelan?",
    "options": [
      "Ia sudah memasang penyumbat telinga tapi merasakan getaran dinding/lantai atau suara alarm yang disetel.",
      "Ia hanya pura-pura tidur.",
      "Dindingnya terbuat dari kaca."
    ],
    "correctOption": 0,
    "keywords": [
      "getaran",
      "sebelah",
      "pura-pura"
    ],
    "solution": "Orang yang tidur lelap dengan telinga tersumbat atau gangguan pendengaran lebih peka terhadap getaran fisik atau alarm getar daripada dering jauh.",
    "explanation": "Saluran sensorik bukan hanya pendengaran, melainkan juga rabaan/getaran.",
    "clues": [
      "Suara keras tidak membangunkannya, tetapi kontak fisik di dinding iya."
    ]
  },
  {
    "id": "bk-lat-14",
    "title": "Kamar Tanpa Jendela",
    "category": "lateral",
    "difficulty": "mudah",
    "text": "Budi berada di dalam sebuah pondok kayu di tengah hutan yang gelap. Ia hanya memiliki satu batang korek api, sebuah lampu minyak, sebuah kompor kayu, dan satu batang lilin.",
    "question": "Apa yang harus ia nyalakan terlebih dahulu?",
    "options": [
      "Batang korek api.",
      "Lampu minyak.",
      "Lilin."
    ],
    "correctOption": 0,
    "keywords": [
      "korek api",
      "korek"
    ],
    "solution": "Ia harus menyalakan batang korek api terlebih dahulu sebelum bisa menyalakan benda lainnya.",
    "explanation": "Fokus berlebihan pada urutan fungsi membuat kita melupakan langkah prasyarat paling dasar.",
    "clues": [
      "Semua sumber cahaya butuh pemantik."
    ]
  },
  {
    "id": "bk-lat-15",
    "title": "Menyalip Posisi Kedua",
    "category": "lateral",
    "difficulty": "mudah",
    "text": "Dalam sebuah lomba lari maraton yang sengit, kamu berhasil mengeluarkan tenaga penuh dan menyalip pelari yang berada di posisi kedua tepat sebelum garis finis.",
    "question": "Di posisi berapa kamu sekarang?",
    "options": [
      "Posisi kedua.",
      "Posisi pertama.",
      "Posisi ketiga."
    ],
    "correctOption": 0,
    "keywords": [
      "kedua",
      "posisi 2"
    ],
    "solution": "Ketika kamu menyalip orang di posisi kedua, kamu mengambil alih posisinya — yaitu posisi kedua.",
    "explanation": "Pelari di posisi pertama masih berada di depanmu.",
    "clues": [
      "Kamu menyalip nomor 2, bukan nomor 1."
    ]
  },
  {
    "id": "bk-lat-16",
    "title": "Uang Logam di Tahun 2030",
    "category": "lateral",
    "difficulty": "sedang",
    "text": "Seorang kolektor menawarkan sebuah koin emas langka bertuliskan '500 SM' kepada kurator museum. Kurator itu langsung tahu koin tersebut palsu tanpa perlu memakai mikroskop atau tes kimia.",
    "question": "Bagaimana kurator bisa langsung tahu?",
    "options": [
      "Orang pada tahun 500 Sebelum Masehi tidak mungkin tahu bahwa era mereka akan disebut 'SM'.",
      "Koin emas selalu mengilap.",
      "Tidak ada angka pada zaman dahulu."
    ],
    "correctOption": 0,
    "keywords": [
      "sm",
      "sebelum masehi",
      "penanggalan"
    ],
    "solution": "Istilah 'Sebelum Masehi' (SM) baru dibuat berabad-abad kemudian, sehingga mustahil terukir pada koin asli zamannya.",
    "explanation": "Anachronism (ketidaksesuaian zaman) sering terlihat dari istilah modern yang disisipkan.",
    "clues": [
      "Perhatikan tulisan tahun pada koin."
    ]
  },
  {
    "id": "bk-lat-17",
    "title": "Ayah dan Anak di Restoran",
    "category": "lateral",
    "difficulty": "mudah",
    "text": "Dua orang ayah dan dua orang anak laki-laki pergi makan malam bersama. Setiap orang memesan satu porsi sate. Ketika makanan tiba, hanya ada tiga porsi sate di atas meja dan semua orang kebagian satu.",
    "question": "Bagaimana mungkin itu cukup?",
    "options": [
      "Mereka terdiri dari kakek, ayah, dan anak (total 3 orang).",
      "Satu porsi dibagi dua.",
      "Pelayan lupa menghitung."
    ],
    "correctOption": 0,
    "keywords": [
      "kakek",
      "tiga orang",
      "3 orang"
    ],
    "solution": "Mereka bertiga: seorang kakek, putranya (yang juga seorang ayah), dan cucunya.",
    "explanation": "Satu individu bisa memegang dua peran hubungan keluarga sekaligus.",
    "clues": [
      "Jumlah peran tidak selalu sama dengan jumlah orang."
    ]
  },
  {
    "id": "bk-lat-18",
    "title": "Jendela yang Selalu Terbuka",
    "category": "lateral",
    "difficulty": "sedang",
    "text": "Sebuah rumah tua memiliki empat dinding yang seluruhnya menghadap ke arah selatan. Suatu pagi, seekor beruang berjalan santai melewati halaman rumah tersebut.",
    "question": "Apa warna bulu beruang tersebut?",
    "options": [
      "Putih (beruang kutub).",
      "Cokelat.",
      "Hitam."
    ],
    "correctOption": 0,
    "keywords": [
      "putih",
      "kutub utara",
      "beruang kutub"
    ],
    "solution": "Satu-satunya titik di Bumi di mana semua arah menghadap ke selatan adalah Kutub Utara, habitat beruang kutub yang berbulu putih.",
    "explanation": "Keterkaitan geometri bola Bumi langsung menentukan lokasi geografis cerita.",
    "clues": [
      "Di mana semua dinding menghadap ke selatan?"
    ]
  },
  {
    "id": "bk-lat-19",
    "title": "Buku yang Tak Bisa Dibaca",
    "category": "lateral",
    "difficulty": "mudah",
    "text": "Seorang pria membeli sebuah barang baru. Siapa pun yang membuatnya tidak ingin memakainya, siapa pun yang membelinya tidak menggunakannya sendiri, dan siapa pun yang memakainya tidak pernah melihat atau merasakannya.",
    "question": "Benda apa yang ia beli?",
    "options": [
      "Peti mati.",
      "Buku harian.",
      "Kacamata hitam."
    ],
    "correctOption": 0,
    "keywords": [
      "peti mati",
      "peti"
    ],
    "solution": "Peti mati dibuat untuk dijual, dibeli oleh kerabat, dan dipakai oleh orang yang sudah meninggal.",
    "explanation": "Tiga kontradiksi penggunaan mengarah pada satu benda yang sangat spesifik.",
    "clues": [
      "Dipakai oleh orang yang sudah tidak merasakan apa pun."
    ]
  },
  {
    "id": "bk-lat-20",
    "title": "Kamar Mandi yang Kering",
    "category": "lateral",
    "difficulty": "sulit",
    "text": "Seorang pria mendorong mobilnya berhenti tepat di depan sebuah hotel. Seketika itu juga ia berteriak, 'Oh tidak, aku bangkrut!' Padahal mobilnya tidak rusak dan ia tidak berutang kepada hotel tersebut.",
    "question": "Mengapa ia bangkrut?",
    "options": [
      "Ia sedang bermain papan Monopoli dan bidak mobilnya mendarat di hotel lawan.",
      "Ia lupa membawa dompet.",
      "Ia adalah pemilik hotel yang terbakar."
    ],
    "correctOption": 0,
    "keywords": [
      "monopoli",
      "permainan",
      "bidak"
    ],
    "solution": "Ia sedang bermain Monopoli menggunakan bidak berbentuk mobil dan harus membayar sewa hotel mahal milik lawan.",
    "explanation": "Konteks dunia nyata sering menjebak teka-teki yang sebenarnya terjadi dalam permainan.",
    "clues": [
      "Bidak dan hotel dalam satu kalimat."
    ]
  },
  {
    "id": "bk-lat-21",
    "title": "Mencukur Setiap Hari",
    "category": "lateral",
    "difficulty": "mudah",
    "text": "Seorang pria di kota kecil mencukur janggutnya lebih dari 15 kali dalam satu hari, namun di akhir hari janggutnya sendiri masih sangat lebat dan panjang.",
    "question": "Bagaimana itu mungkin?",
    "options": [
      "Ia adalah seorang tukang cukur yang mencukur janggut pelanggannya.",
      "Janggutnya tumbuh sangat cepat.",
      "Pisau cukurnya tumpul."
    ],
    "correctOption": 0,
    "keywords": [
      "tukang cukur",
      "pelanggan",
      "barber"
    ],
    "solution": "Pria tersebut berprofesi sebagai tukang cukur rambut dan janggut.",
    "explanation": "Kata 'mencukur' tidak secara otomatis berarti mencukur dirinya sendiri.",
    "clues": [
      "Ia tidak mencukur wajahnya sendiri."
    ]
  },
  {
    "id": "bk-lat-22",
    "title": "Pulang Sebelum Hujan",
    "category": "lateral",
    "difficulty": "sedang",
    "text": "Seorang pendaki gunung selalu membawa dua jam tangan: satu jam digital modern dan satu jam pasir tua. Ketika baterainya habis di tengah badai kabut, bagaimana ia masih bisa menakar jarak aman ke pos bawah?",
    "question": "Langkah apa yang masuk akal?",
    "options": [
      "Ia memakai jam pasir untuk menakar interval waktu jalan dan kecepatan langkahnya.",
      "Ia melempar jam pasir.",
      "Ia menunggu baterai mengisi sendiri."
    ],
    "correctOption": 0,
    "keywords": [
      "jam pasir",
      "interval",
      "waktu"
    ],
    "solution": "Jam pasir tidak membutuhkan listrik dan tetap memberi satuan waktu konsisten selama dihitung dengan kecepatan langkah tetap.",
    "explanation": "Di saat teknologi gagal, alat analog sederhana menjadi penentu.",
    "clues": [
      "Ia membawa dua jenis penunjuk waktu."
    ]
  },
  {
    "id": "bk-lat-23",
    "title": "Kue Ulang Tahun Satu Potong",
    "category": "lateral",
    "difficulty": "sedang",
    "text": "Sari punya satu kue ulang tahun bulat. Ia diminta membagi kue tersebut menjadi 8 potongan yang sama besar, tetapi hanya diperbolehkan melakukan maksimal 3 kali potongan lurus dengan pisau.",
    "question": "Bagaimana cara memotongnya?",
    "options": [
      "Dua potongan silang (+) dari atas menjadi 4 bagian, lalu satu potongan horizontal membelah tengah kue.",
      "Potong 3 kali sejajar.",
      "Lipat kue menjadi dua."
    ],
    "correctOption": 0,
    "keywords": [
      "horizontal",
      "tengah",
      "tiga dimensi",
      "silang"
    ],
    "solution": "Gunakan dimensi ketiga: potong silang menjadi 4 bagian (2 potongan), lalu belah kue secara horizontal menjadi dua lapis (1 potongan) untuk menghasilkan 8 potong.",
    "explanation": "Kebanyakan orang hanya berpikir pada bidang datar 2D.",
    "clues": [
      "Kue memiliki ketebalan (tinggi)."
    ]
  },
  {
    "id": "bk-lat-24",
    "title": "Terjebak di Lift Kosong",
    "category": "lateral",
    "difficulty": "sulit",
    "text": "Seorang pria terbangun di dalam sebuah ruangan persegi tanpa pintu dan tanpa jendela. Di hadapannya hanya ada sebuah meja kayu dan cermin. Ia tidak punya alat apa pun, tetapi berhasil keluar hanya dengan kata-kata.",
    "question": "Ini adalah teka-teki klasik berbasis permainan kata. Apa intinya?",
    "options": [
      "Bentuk teka-teki metafora/permainan kata bahasa Inggris (saw/see, whole/hole) yang tidak boleh diartikan harfiah fisik.",
      "Meja kayu bisa berubah menjadi pintu.",
      "Cermin bisa ditembus."
    ],
    "correctOption": 0,
    "keywords": [
      "permainan kata",
      "metafora",
      "bahasa"
    ],
    "solution": "Dalam versi aslinya, 'lihat cermin → lihat apa yang dilihat (saw/gergaji) → potong meja jadi dua (two halves = whole/hole) → keluar lewat lubang'.",
    "explanation": "Membedakan teka-teki logika fisik dari permainan kata menghindarkan pemikiran buntu.",
    "clues": [
      "Meja dan cermin tidak bisa secara fisik membentuk pintu."
    ]
  },
  {
    "id": "bk-lat-25",
    "title": "Foto di Dinding",
    "category": "lateral",
    "difficulty": "sedang",
    "text": "Seorang pria menunjuk sebuah foto di dinding dan berkata: 'Saudara laki-laki maupun perempuan tidak aku punya, tetapi ayah dari pria dalam foto itu adalah anak dari ayahku.'",
    "question": "Siapa pria di dalam foto tersebut?",
    "options": [
      "Anak laki-lakinya sendiri.",
      "Ayahnya.",
      "Pamannya."
    ],
    "correctOption": 0,
    "keywords": [
      "anak",
      "putranya",
      "dirinya"
    ],
    "solution": "Karena ia tidak punya saudara, 'anak dari ayahku' adalah dirinya sendiri. Jadi ayah pria di foto adalah ia sendiri — berarti foto itu adalah foto anaknya.",
    "explanation": "Ubah kalimat bertingkat menjadi substitusi langsung: [anak dari ayahku] = [aku].",
    "clues": [
      "Ia adalah anak tunggal."
    ]
  },
  {
    "id": "bk-lat-26",
    "title": "Pertemuan Rahasia di Bandara",
    "category": "lateral",
    "difficulty": "sulit",
    "text": "Seorang kurir membawa amplop tersegel melintasi perbatasan setiap minggu. Petugas bea cukai selalu memeriksa amplop itu dengan saksama, mengecek koper, pakaian, hingga isi saku. Mereka yakin ia menyelundupkan sesuatu, tetapi tidak pernah menemukan apa pun di dalam amplop atau barangnya.",
    "question": "Apa yang sebenarnya sedang ia selundupkan?",
    "options": [
      "Sepeda atau koper itu sendiri yang dipakai bolak-balik.",
      "Udara kosong.",
      "Perangko bekas."
    ],
    "correctOption": 0,
    "keywords": [
      "sepeda",
      "koper",
      "wadah",
      "kendaraan"
    ],
    "solution": "Yang diselundupkan adalah koper atau barang besar yang dibawa secara terbuka setiap perjalanan sementara petugas terpaku memeriksa isinya.",
    "explanation": "Perhatian yang terkunci pada 'wadah yang mencurigakan' (amplop) menutupi fakta bahwa barang utamanya tampak sangat biasa.",
    "clues": [
      "Petugas selalu memeriksa isi, bukan benda pembawanya."
    ]
  },
  {
    "id": "bk-log-1",
    "title": "Tiga Kotak Kopi Salah Label",
    "category": "logika",
    "difficulty": "mudah",
    "text": "Ada tiga kotak buram berlabel 'Arabika', 'Robusta', dan 'Campuran'. Semua label pasti SALAH. Anda boleh mengambil satu biji dari satu kotak.",
    "question": "Dari kotak mana Anda mengambil biji?",
    "options": [
      "Dari kotak berlabel 'Campuran'.",
      "Dari 'Arabika'.",
      "Dari 'Robusta'."
    ],
    "correctOption": 0,
    "keywords": [
      "campuran",
      "semua salah",
      "murni"
    ],
    "solution": "Ambil dari kotak 'Campuran' karena pasti berisi murni satu jenis.",
    "explanation": "Satu kepastian di kotak 'Campuran' langsung mengunci dua kotak sisanya.",
    "clues": [
      "Semua label salah."
    ]
  },
  {
    "id": "bk-log-2",
    "title": "Urutan Meja Rapat",
    "category": "logika",
    "difficulty": "sedang",
    "text": "Ardi, Bela, Citra, dan Dani duduk kursi 1 (kiri) sampai 4 (kanan). Bela tidak di ujung. Dani tepat di kanan Ardi. Citra tidak di sebelah Ardi.",
    "question": "Siapa di kursi 4?",
    "options": [
      "Citra",
      "Dani",
      "Bela"
    ],
    "correctOption": 0,
    "keywords": [
      "citra",
      "4",
      "kanan"
    ],
    "solution": "Urutan: Ardi (1), Dani (2), Bela (3), Citra (4).",
    "explanation": "Pasangan Ardi-Dani di 1-2 memaksa Bela di 3 dan Citra di 4.",
    "clues": [
      "Bela bukan 1 atau 4.",
      "Ardi dan Dani menempel."
    ]
  },
  {
    "id": "bk-log-3",
    "title": "Kebenaran di Pos Jaga",
    "category": "logika",
    "difficulty": "sulit",
    "text": "Hadi: 'Bukan saya.' Indra: 'Hadi berbohong.' Jaya: 'Indra jujur, dan kunci ada pada saya.' Satu selalu jujur, satu selalu bohong, satu bergantian.",
    "question": "Mengapa pernyataan Jaya mustahil benar?",
    "options": [
      "Jika Indra jujur, berarti Hadi berbohong sehingga kunci di Hadi, bukan Jaya.",
      "Hadi dan Indra sama-sama jujur.",
      "Indra tidak punya kunci."
    ],
    "correctOption": 0,
    "keywords": [
      "indra",
      "hadi",
      "kontradiksi",
      "bohong"
    ],
    "solution": "Klaim Jaya memuat kontradiksi langsung di antara dua bagiannya.",
    "explanation": "Dalam kalimat majemuk 'A dan B', jika A memaksa B salah, seluruh kalimat pasti bohong.",
    "clues": [
      "Kalimat majemuk Jaya."
    ]
  },
  {
    "id": "bk-log-4",
    "title": "Sembilan Koin Satu Palsu",
    "category": "logika",
    "difficulty": "sedang",
    "text": "Ada 9 koin yang tampak identik, tetapi tepat 1 koin sedikit lebih ringan dari 8 koin lainnya. Anda memiliki neraca dua lengan tanpa anak timbangan.",
    "question": "Berapa kali penimbangan minimum yang pasti cukup untuk menemukan koin palsu itu?",
    "options": [
      "2 kali penimbangan.",
      "3 kali penimbangan.",
      "4 kali penimbangan."
    ],
    "correctOption": 0,
    "keywords": [
      "2",
      "dua",
      "tiga kelompok",
      "bagi tiga"
    ],
    "solution": "Cukup 2 kali penimbangan dengan membagi koin menjadi tiga kelompok berisi 3 koin.",
    "explanation": "Timbang kelompok A (3) vs B (3). Jika seimbang, koin palsu di C; jika berat sebelah, ambil kelompok yang lebih ringan. Ulangi pada 3 koin tersisa (1 vs 1).",
    "clues": [
      "Neraca punya 3 kemungkinan hasil."
    ]
  },
  {
    "id": "bk-log-5",
    "title": "Tiga Sakelar Lampu",
    "category": "logika",
    "difficulty": "mudah",
    "text": "Di luar ruangan tertutup ada 3 sakelar (1, 2, 3). Di dalam ruangan ada 1 lampu pijar biasa. Anda hanya boleh masuk ruangan sekali untuk memastikan sakelar mana yang menghidupkan lampu.",
    "question": "Cara apa yang bisa memastikan sakelar yang benar hanya dalam sekali masuk?",
    "options": [
      "Nyalakan sakelar 1 beberapa menit lalu matikan, nyalakan sakelar 2, lalu masuk dan rasakan suhu bohlam.",
      "Nyalakan semua sakelar bersamaan lalu masuk.",
      "Tebak acak salah satu sakelar."
    ],
    "correctOption": 0,
    "keywords": [
      "panas",
      "suhu",
      "hangat",
      "sentuh"
    ],
    "solution": "Bohlam menyala = sakelar 2; mati tapi hangat = sakelar 1; mati dan dingin = sakelar 3.",
    "explanation": "Tambahkan keadaan fisik kedua (panas/dingin) selain nyala/mati.",
    "clues": [
      "Lampu pijar menghasilkan panas saat menyala."
    ]
  },
  {
    "id": "bk-log-6",
    "title": "Dua Tali Pembakar Waktu",
    "category": "logika",
    "difficulty": "sulit",
    "text": "Anda punya dua tali yang masing-masing habis terbakar tepat dalam 60 menit, tetapi laju bakarnya tidak merata (bisa cepat di tengah, lambat di ujung).",
    "question": "Bagaimana cara mengukur tepat 45 menit?",
    "options": [
      "Bakar tali 1 di kedua ujung & satu ujung tali 2; saat tali 1 habis (30 mnt), bakar ujung lain tali 2 (sisa 15 mnt).",
      "Potong tali menjadi empat bagian sama panjang.",
      "Bakar kedua tali bersamaan."
    ],
    "correctOption": 0,
    "keywords": [
      "kedua ujung",
      "30",
      "15",
      "45"
    ],
    "solution": "Membakar kedua ujung tali 1 membuatnya habis tepat dalam 30 menit meski laju tidak merata. Sisa tali 2 (30 menit) dibakar dari kedua ujungnya akan habis dalam 15 menit.",
    "explanation": "Total waktu: 30 + 15 = 45 menit tepat.",
    "clues": [
      "Membakar dua ujung memotong total waktu menjadi setengahnya."
    ]
  },
  {
    "id": "bk-log-7",
    "title": "Ember 3 dan 5 Liter",
    "category": "logika",
    "difficulty": "mudah",
    "text": "Anda berada di tepi sungai dengan ember berkapasitas 3 liter dan 5 liter tanpa garis ukur.",
    "question": "Bagaimana cara mendapatkan tepat 4 liter air?",
    "options": [
      "Isi 5L → tuang ke 3L (sisa 2L) → kosongkan 3L → pindah 2L ke 3L → isi 5L → tuang ke 3L hingga penuh (sisa 4L di ember 5L).",
      "Perkirakan setengah dari ember 5L.",
      "Isi 3L lalu tambahkan kira-kira 1L."
    ],
    "correctOption": 0,
    "keywords": [
      "5l",
      "3l",
      "sisa 2",
      "sisa 4"
    ],
    "solution": "Gunakan operasi pengurangan kapasitas: 5 - 3 = 2, lalu 5 - (3 - 2) = 4 liter.",
    "explanation": "Setiap langkah menyisakan volume eksak tanpa menebak.",
    "clues": [
      "Buat dulu sisa tepat 2 liter."
    ]
  },
  {
    "id": "bk-log-8",
    "title": "Penyeberangan Malam",
    "category": "logika",
    "difficulty": "sulit",
    "text": "Empat orang (waktu jalan: 1, 2, 5, dan 10 menit) harus menyeberangi jembatan gelap maksimal berdua dengan satu senter. Kecepatan berdua mengikuti yang lebih lambat.",
    "question": "Berapa waktu tercepat mereka semua sampai di seberang?",
    "options": [
      "17 menit.",
      "19 menit.",
      "21 menit."
    ],
    "correctOption": 0,
    "keywords": [
      "17",
      "5 dan 10",
      "bersamaan"
    ],
    "solution": "(1,2) maju (2) → 1 balik (1) → (5,10) maju (10) → 2 balik (2) → (1,2) maju (2). Total: 2+1+10+2+2 = 17 menit.",
    "explanation": "Strategi kuncinya adalah membuat dua orang terlambat (5 dan 10) menyeberang bersamaan agar tidak memakan waktu dua kali.",
    "clues": [
      "Jangan biarkan 10 menit mengantar senter."
    ]
  },
  {
    "id": "bk-log-9",
    "title": "Tangan Kanan Kaki Kiri",
    "category": "logika",
    "difficulty": "mudah",
    "text": "Jika semua Zorg adalah Blip, dan tidak ada satu pun Blip yang merupakan Wump, maka kesimpulan mana yang pasti benar?",
    "question": "Pilih kesimpulan logis yang sah.",
    "options": [
      "Tidak ada satu pun Zorg yang merupakan Wump.",
      "Semua Wump adalah Zorg.",
      "Sebagian Zorg mungkin Wump."
    ],
    "correctOption": 0,
    "keywords": [
      "tidak ada",
      "zorg",
      "wump"
    ],
    "solution": "Karena Zorg berada di dalam himpunan Blip yang terpisah penuh dari Wump, Zorg dan Wump tidak mungkin beririsan.",
    "explanation": "Visualisasi diagram Venn langsung memvalidasi silogisme.",
    "clues": [
      "Zorg ⊂ Blip, dan Blip ∩ Wump = ∅."
    ]
  },
  {
    "id": "bk-log-10",
    "title": "Pesta Kaos Kaki Gelap",
    "category": "logika",
    "difficulty": "mudah",
    "text": "Di dalam laci gelap terdapat 10 kaos kaki hitam dan 10 kaos kaki putih yang tercampur acak.",
    "question": "Berapa jumlah minimum kaos kaki yang harus diambil agar PASTI mendapat sepasang warna yang sama?",
    "options": [
      "3 buah.",
      "2 buah.",
      "11 buah."
    ],
    "correctOption": 0,
    "keywords": [
      "3",
      "tiga",
      "pigeonhole"
    ],
    "solution": "Cukup 3 kaos kaki. Karena hanya ada 2 warna, prinsip sarang merpati menjamin minimal 2 dari 3 buah pasti berwarna sama.",
    "explanation": "Pertanyaan bukan menuntut warna tertentu, melainkan sepasang warna sama apa saja.",
    "clues": [
      "Hanya ada 2 kategori warna."
    ]
  },
  {
    "id": "bk-log-11",
    "title": "Tiga Pintu Penjaga",
    "category": "logika",
    "difficulty": "sedang",
    "text": "Ada dua pintu: satu ke kebebasan, satu ke jebakan. Dua penjaga tahu jawabannya; satu selalu jujur dan satu selalu bohong.",
    "question": "Satu pertanyaan apa yang menjamin Anda memilih pintu kebebasan?",
    "options": [
      "'Pintu mana yang akan dikatakan penjaga lain menuju kebebasan?' lalu pilih pintu sebaliknya.",
      "'Apakah Anda penjaga yang jujur?'",
      "'Di mana pintu jebakan?'"
    ],
    "correctOption": 0,
    "keywords": [
      "penjaga lain",
      "sebaliknya"
    ],
    "solution": "Baik penjaga jujur maupun pembohong akan menunjuk pintu jebakan, sehingga Anda cukup memilih pintu sebaliknya.",
    "explanation": "Satu kali kejujuran + satu kali kebohongan selalu menghasilkan kebohongan yang bisa diprediksi.",
    "clues": [
      "Manfaatkan perkalian sifat (+)(-) = (-)."
    ]
  },
  {
    "id": "bk-log-12",
    "title": "Laju Pertumbuhan Teratai",
    "category": "logika",
    "difficulty": "mudah",
    "text": "Di sebuah kolam, luas tanaman teratai berlipat ganda setiap hari. Jika butuh tepat 48 hari untuk menutupi seluruh kolam, pada hari ke berapa teratai menutupi setengah kolam?",
    "question": "Hari ke berapa?",
    "options": [
      "Hari ke-47.",
      "Hari ke-24.",
      "Hari ke-46."
    ],
    "correctOption": 0,
    "keywords": [
      "47",
      "mundur",
      "ganda"
    ],
    "solution": "Karena berlipat ganda setiap hari, sehari sebelum penuh (hari ke-48) pasti tepat setengah penuh (hari ke-47).",
    "explanation": "Pertumbuhan eksponensial sering mengecoh intuisi linear (48 / 2 = 24).",
    "clues": [
      "Hitung mundur satu hari dari hari ke-48."
    ]
  },
  {
    "id": "bk-log-13",
    "title": "Tongkat dan Bola",
    "category": "logika",
    "difficulty": "mudah",
    "text": "Sebuah raket dan bola berharga total Rp110.000. Harga raket lebih mahal Rp100.000 daripada harga bola.",
    "question": "Berapa harga bola sebenarnya?",
    "options": [
      "Rp5.000.",
      "Rp10.000.",
      "Rp15.000."
    ],
    "correctOption": 0,
    "keywords": [
      "5000",
      "5.000",
      "lima ribu"
    ],
    "solution": "Jika bola = 5.000, maka raket = 105.000. Selisihnya 100.000 dan jumlahnya 110.000.",
    "explanation": "Jawaban intuitif 10.000 salah karena membuat total menjadi 120.000.",
    "clues": [
      "Uji persamaan B + (B + 100.000) = 110.000."
    ]
  },
  {
    "id": "bk-log-14",
    "title": "Ujian Rata-Rata Kecepatan",
    "category": "logika",
    "difficulty": "sedang",
    "text": "Sebuah mobil melaju dari kota A ke B sejauh 60 km dengan kecepatan 30 km/jam. Kemudian ia kembali dari B ke A dengan kecepatan 60 km/jam.",
    "question": "Berapa kecepatan rata-rata untuk seluruh perjalanan pulang-pergi?",
    "options": [
      "40 km/jam.",
      "45 km/jam.",
      "50 km/jam."
    ],
    "correctOption": 0,
    "keywords": [
      "40",
      "rata-rata harmonik",
      "total waktu"
    ],
    "solution": "Pergi = 2 jam, pulang = 1 jam. Total jarak 120 km dibagi total waktu 3 jam = 40 km/jam.",
    "explanation": "Kecepatan rata-rata dihitung dari total jarak / total waktu, bukan (30+60)/2.",
    "clues": [
      "Hitung waktu tempuh masing-masing arah."
    ]
  },
  {
    "id": "bk-log-15",
    "title": "Siput di Dalam Sumur",
    "category": "logika",
    "difficulty": "mudah",
    "text": "Seekor siput jatuh ke dasar sumur sedalam 10 meter. Setiap siang ia memanjat naik 3 meter, tetapi setiap malam saat tidur ia merosot turun 2 meter.",
    "question": "Pada hari ke berapa siput mencapai bibir sumur?",
    "options": [
      "Hari ke-8.",
      "Hari ke-10.",
      "Hari ke-9."
    ],
    "correctOption": 0,
    "keywords": [
      "8",
      "delapan"
    ],
    "solution": "Setelah 7 hari ia berada di ketinggian 7 meter. Pada siang hari ke-8 ia naik 3 meter mencapai 10 meter dan langsung keluar.",
    "explanation": "Jangan mengurangi malam hari ketika target sudah tercapai di siang hari.",
    "clues": [
      "Hitung posisi awal di pagi hari ke-8."
    ]
  },
  {
    "id": "bk-log-16",
    "title": "Empat Kartu Wason",
    "category": "logika",
    "difficulty": "sulit",
    "text": "Ada empat kartu bertuliskan [A], [B], [4], dan [7]. Aturannya: 'Jika satu sisi kartu huruf vokal, maka sisi baliknya angka genap.'",
    "question": "Kartu mana saja yang WAJIB dibalik untuk menguji kebenaran aturan itu?",
    "options": [
      "Kartu [A] dan [7].",
      "Kartu [A] dan [4].",
      "Semua empat kartu."
    ],
    "correctOption": 0,
    "keywords": [
      "a",
      "7",
      "modus tollens"
    ],
    "solution": "Cek [A] (apakah belakangnya genap?) dan [7] (apakah belakangnya vokal yang melanggar aturan?). Kartu [B] dan [4] tidak bisa melanggar aturan.",
    "explanation": "Menguji implikasi P → Q membutuhkan pengecekan P dan ¬Q.",
    "clues": [
      "Cari kartu yang berpotensi membuktikan aturan SALAH."
    ]
  },
  {
    "id": "bk-log-17",
    "title": "Tiga Topi Warna",
    "category": "logika",
    "difficulty": "sedang",
    "text": "Tiga orang berbaris (A paling belakang melihat B dan C; B melihat C; C tidak melihat siapa pun). Diberi tahu ada 2 topi hitam dan 3 topi putih. A berkata 'Saya tidak tahu warna topi saya.' B lalu berkata 'Saya juga tidak tahu.'",
    "question": "Apa warna topi yang dipakai C?",
    "options": [
      "Putih.",
      "Hitam.",
      "Tidak dapat ditentukan."
    ],
    "correctOption": 0,
    "keywords": [
      "putih",
      "eliminasi"
    ],
    "solution": "Karena A tidak tahu, B dan C tidak mungkin keduanya memakai hitam. Karena B tidak tahu, C tidak mungkin memakai hitam (kalau C hitam, B pasti tahu dirinya putih).",
    "explanation": "Ketidaktahuan orang lain adalah informasi logis yang bisa dipakai menyimpulkan.",
    "clues": [
      "Pikirkan apa yang akan terjadi jika C bertopi hitam."
    ]
  },
  {
    "id": "bk-log-18",
    "title": "Ulang Tahun Bersamaan",
    "category": "logika",
    "difficulty": "sedang",
    "text": "Dalam sebuah ruangan tanpa adanya anak kembar, berapa minimal orang yang dibutuhkan agar peluang adanya dua orang dengan tanggal ulang tahun sama melebihi 50%?",
    "question": "Pilih angka yang paling mendekati.",
    "options": [
      "23 orang.",
      "183 orang.",
      "100 orang."
    ],
    "correctOption": 0,
    "keywords": [
      "23",
      "paradoks ulang tahun"
    ],
    "solution": "Cukup 23 orang karena jumlah pasangan yang bisa dibandingkan mencapai 253 pasangan.",
    "explanation": "Ini dikenal sebagai Birthday Paradox; intuisi sering bingung membedakan 'sama dengan tanggal saya' vs 'pasangan mana pun sama'.",
    "clues": [
      "Pasangan tumbuh secara kuadratik."
    ]
  },
  {
    "id": "bk-log-19",
    "title": "Jadwal Dokter Spesialis",
    "category": "logika",
    "difficulty": "sedang",
    "text": "Dr. Andi praktik Senin & Rabu. Dr. Bela tidak praktik hari yang sama dengan Dr. Andi. Dr. Citra hanya praktik sehari setelah Dr. Bela.",
    "question": "Jika dalam seminggu kerja (Senin–Jumat) Dr. Bela praktik Selasa, kapan Dr. Citra pasti praktik?",
    "options": [
      "Rabu.",
      "Kamis.",
      "Jumat."
    ],
    "correctOption": 0,
    "keywords": [
      "rabu",
      "sehari setelah"
    ],
    "solution": "Sehari setelah Selasa adalah Rabu.",
    "explanation": "Aturan 'tidak praktik hari sama' berlaku untuk Bela dan Andi, tidak melarang Citra.",
    "clues": [
      "Periksa subjek dari masing-masing syarat."
    ]
  },
  {
    "id": "bk-log-20",
    "title": "Kue Berbentuk Segitiga",
    "category": "logika",
    "difficulty": "sedang",
    "text": "Jumlah sudut dalam sebuah segitiga selalu 180 derajat. Jika satu sudut adalah 90 derajat dan dua sudut sisanya sama besar, berapa besar masing-masing sudut tersebut?",
    "question": "Pilih nilai yang benar.",
    "options": [
      "45 derajat.",
      "60 derajat.",
      "30 derajat."
    ],
    "correctOption": 0,
    "keywords": [
      "45",
      "siku-siku sama kaki"
    ],
    "solution": "(180 - 90) / 2 = 45 derajat.",
    "explanation": "Pecah total batas terlebih dahulu baru bagi rata sisanya.",
    "clues": [
      "Sisa sudut adalah 90 derajat."
    ]
  },
  {
    "id": "bk-log-21",
    "title": "Kode Pintu Angka",
    "category": "logika",
    "difficulty": "sedang",
    "text": "Deret kode pintu: 2, 6, 12, 20, 30, ... Berapa angka selanjutnya?",
    "question": "Tentukan pola bilangan berikutnya.",
    "options": [
      "42.",
      "40.",
      "38."
    ],
    "correctOption": 0,
    "keywords": [
      "42",
      "selisih bertingkat"
    ],
    "solution": "Selisih antar angka adalah +4, +6, +8, +10, maka berikutnya +12 → 30 + 12 = 42.",
    "explanation": "Pola alternatifnya adalah n × (n+1): 6 × 7 = 42.",
    "clues": [
      "Perhatikan selisih antar suku berurutan."
    ]
  },
  {
    "id": "bk-log-22",
    "title": "Anak Panah Papan Sasaran",
    "category": "logika",
    "difficulty": "mudah",
    "text": "Seorang pemanah melepaskan tiga anak panah dan skor totalnya 15. Nilai lingkaran sasaran hanya tersedia angka ganjil: 1, 3, 5, 7, 9.",
    "question": "Mungkinkah ia mendapatkan skor total 14 dengan tepat tiga anak panah?",
    "options": [
      "Mustahil, karena jumlah tiga angka ganjil selalu ganjil.",
      "Mungkin jika mengenai angka 7 dua kali.",
      "Mungkin dengan 9+3+2."
    ],
    "correctOption": 0,
    "keywords": [
      "mustahil",
      "ganjil",
      "genap"
    ],
    "solution": "Ganjil + Ganjil = Genap; Genap + Ganjil = Ganjil. Jadi 3 panah bernilai ganjil tidak akan pernah berjumlah 14 (genap).",
    "explanation": "Gunakan analisis paritas (ganjil-genap) untuk langsung memutus kemungkinan tanpa menghitung satu per satu.",
    "clues": [
      "Semua angka yang tersedia ganjil."
    ]
  },
  {
    "id": "bk-log-23",
    "title": "Lima Mesin Garmen",
    "category": "logika",
    "difficulty": "mudah",
    "text": "Jika 5 mesin membutuhkan waktu 5 menit untuk membuat 5 buah baju, berapa menit waktu yang dibutuhkan oleh 100 mesin untuk membuat 100 buah baju?",
    "question": "Pilih waktu yang benar.",
    "options": [
      "5 menit.",
      "100 menit.",
      "20 menit."
    ],
    "correctOption": 0,
    "keywords": [
      "5",
      "lima menit",
      "paralel"
    ],
    "solution": "1 mesin membuat 1 baju dalam 5 menit. Jadi 100 mesin yang bekerja paralel akan membuat 100 baju dalam 5 menit juga.",
    "explanation": "Pisahkan laju per unit dari jumlah total unit.",
    "clues": [
      "Mesin bekerja secara bersamaan."
    ]
  },
  {
    "id": "bk-log-24",
    "title": "Kue Bulan di Lemari",
    "category": "logika",
    "difficulty": "sedang",
    "text": "Di antara 4 kotak (K1–K4), hanya 1 kotak berisi emas. K1: 'Emas ada di K2.' K2: 'Emas bukan di K2.' K3: 'Emas bukan di K1.' K4: 'K2 berbohong.' Jika hanya tepat 1 pernyataan yang BENAR...",
    "question": "Di kotak mana emas itu berada?",
    "options": [
      "K1.",
      "K2.",
      "K4."
    ],
    "correctOption": 0,
    "keywords": [
      "k1",
      "kontradiksi"
    ],
    "solution": "K2 dan K4 saling bertentangan, sehingga salah satu pasti benar. Artinya K1 dan K3 pasti salah. Jika K3 ('bukan di K1') salah, berarti emas ada di K1.",
    "explanation": "Pasangan kontradiksi mengisolasi pernyataan benar sehingga sisa pernyataan pasti salah.",
    "clues": [
      "Cari dua kalimat yang saling membantah."
    ]
  },
  {
    "id": "bk-log-25",
    "title": "Rute Pengiriman Paket",
    "category": "logika",
    "difficulty": "sedang",
    "text": "Kurir harus mengunjungi toko A, B, C, dan D. Toko A harus sebelum B. Toko C harus setelah B. Toko D harus di antara A dan B.",
    "question": "Urutan mana yang benar?",
    "options": [
      "A → D → B → C.",
      "A → B → D → C.",
      "D → A → B → C."
    ],
    "correctOption": 0,
    "keywords": [
      "a",
      "d",
      "b",
      "c"
    ],
    "solution": "Syarat D di antara A dan B menghasilkan A-D-B, lalu C setelah B menghasilkan A-D-B-C.",
    "explanation": "Gabungkan rantai urutan parsial menjadi satu garis lurus.",
    "clues": [
      "Mulai dari syarat posisi 'di antara'."
    ]
  },
  {
    "id": "bk-log-26",
    "title": "Tiga Kaleng Minuman",
    "category": "logika",
    "difficulty": "mudah",
    "text": "Sebuah mesin penjual minuman memiliki tiga tombol: Cola, Teh, dan Acak. Semua tombol salah sambung. Jika kamu menekan tombol 'Acak' dan keluar Cola, minuman apa yang keluar dari tombol 'Teh'?",
    "question": "Tentukan isi tombol 'Teh'.",
    "options": [
      "Acak / Campuran (karena label Teh tidak boleh keluar Teh maupun Cola).",
      "Pasti Cola.",
      "Pasti Teh."
    ],
    "correctOption": 0,
    "keywords": [
      "acak",
      "campuran",
      "sisa"
    ],
    "solution": "Karena Cola sudah terpasang di tombol Acak, tombol Teh tidak mungkin berisi Cola dan (karena semua salah) tidak mungkin berisi Teh, maka pasti berisi Acak.",
    "explanation": "Gunakan eliminasi ganda dari syarat 'semua label salah'.",
    "clues": [
      "Satu isi sudah terkunci oleh percobaan pertama."
    ]
  },
  {
    "id": "bk-mis-1",
    "title": "Jam Tangan di Ruang Arsip",
    "category": "misteri",
    "difficulty": "mudah",
    "text": "Pukul 20.15 lampu ruang arsip padam 10 menit. Berkas tender hilang. Pak Bima berkata ia melihat jam tangannya menunjukkan 20.18 di koridor. Ruangan dan koridor tidak punya jendela maupun lampu darurat.",
    "question": "Apa kesalahan kesaksian Pak Bima?",
    "options": [
      "Ia mengaku melihat jam di tempat gelap total tanpa cahaya.",
      "Ia pulang terlalu malam.",
      "Ia tidak mengejar suara langkah."
    ],
    "correctOption": 0,
    "keywords": [
      "gelap",
      "jam",
      "20.18",
      "cahaya"
    ],
    "solution": "Ia tidak mungkin membaca jam 20.18 tanpa sumber cahaya.",
    "explanation": "Cocokkan klaim visual saksi dengan kondisi pencahayaan lingkungan.",
    "clues": [
      "Tidak ada jendela atau lampu darurat."
    ]
  },
  {
    "id": "bk-mis-2",
    "title": "Kopi Panas di Meja Direktur",
    "category": "misteri",
    "difficulty": "sedang",
    "text": "Tono masuk pukul 13.45 mengantar kopi panas lalu langsung keluar. Sarti masuk pukul 14.30 dan berkata kopi masih sangat panas seperti baru dituang. Suhu AC ruangan 19°C.",
    "question": "Apa kejanggalan utamanya?",
    "options": [
      "Kopi tidak mungkin masih sangat panas setelah 45 menit di ruang AC 19°C.",
      "Tono hanya masuk 30 detik.",
      "Sarti terlalu rajin."
    ],
    "correctOption": 0,
    "keywords": [
      "kopi",
      "panas",
      "45 menit",
      "19"
    ],
    "solution": "Terdapat ketidaksesuaian waktu antara pengantaran 13.45 dan suhu kopi pukul 14.30.",
    "explanation": "Detail suhu (19°C) dan durasi (45 menit) membongkar klaim waktu palsu.",
    "clues": [
      "Selisih 45 menit.",
      "Suhu ruangan dingin."
    ]
  },
  {
    "id": "bk-mis-3",
    "title": "Kaca Pintu yang Pecah dari Luar",
    "category": "misteri",
    "difficulty": "sedang",
    "text": "Pemilik galeri mengklaim pencuri melempar batu dari trotoar luar. Polisi melihat hampir seluruh pecahan kaca berada di trotoar luar, bukan di lantai dalam toko.",
    "question": "Mengapa pemilik galeri dicurigai?",
    "options": [
      "Pecahan kaca berada di luar, artinya kaca dipukul dari dalam.",
      "Lukisannya terlalu kecil.",
      "Tidak ada batu ditemukan."
    ],
    "correctOption": 0,
    "keywords": [
      "pecahan",
      "luar",
      "dalam",
      "rekayasa"
    ],
    "solution": "Arah serpihan mengikuti arah gaya benturan.",
    "explanation": "Lemparan dari luar mendorong kaca ke dalam toko.",
    "clues": [
      "Pecahan hampir semua di luar."
    ]
  },
  {
    "id": "bk-mis-4",
    "title": "Pesan Terakhir di Draf Email",
    "category": "misteri",
    "difficulty": "sulit",
    "text": "Draf email perpisahan diketik pukul 08.42. Namun riwayat komputer menunjukkan file spreadsheet cabang barat baru ditutup manual pukul 08.46, lalu korban ditemukan pingsan pukul 08.50.",
    "question": "Mengapa ini diduga jebakan?",
    "options": [
      "Ada aktivitas manual menutup spreadsheet pukul 08.46 setelah draf ditulis.",
      "Draf seharusnya terkirim otomatis.",
      "Jam 08.50 terlalu pagi."
    ],
    "correctOption": 0,
    "keywords": [
      "08.46",
      "08.42",
      "spreadsheet",
      "urutan"
    ],
    "solution": "Urutan 08.42 ke 08.46 menandakan ada aktivitas menghapus jejak setelah surat ditulis.",
    "explanation": "Periksa kronologi menit per menit untuk mendeteksi tindakan yang tidak selaras.",
    "clues": [
      "08.42 draf.",
      "08.46 tutup file manual."
    ]
  },
  {
    "id": "bk-mis-5",
    "title": "Payung Kering di Teras",
    "category": "misteri",
    "difficulty": "mudah",
    "text": "Hujan deras turun dari pukul 17.00 hingga 19.00. Saat dompet manajer hilang dari ruang rapat pukul 18.30, satpam berkata ia baru saja melihat Deni berlari masuk dari parkiran terbuka pukul 18.20 tanpa payung. Namun pakaian dan sepatu Deni kering sempurna.",
    "question": "Apa kesimpulan paling masuk akal?",
    "options": [
      "Satpam berbohong atau salah orang karena siapa pun dari parkiran terbuka pukul 18.20 pasti basah kuyup.",
      "Deni sangat cepat berlari sehingga tidak kena hujan.",
      "Dompet hilang sejak pagi."
    ],
    "correctOption": 0,
    "keywords": [
      "kering",
      "hujan",
      "basah",
      "satpam"
    ],
    "solution": "Kesaksian satpam bertentangan dengan fakta hujan deras pukul 17.00–19.00.",
    "explanation": "Bukti fisik (pakaian kering) mengalahkan klaim lisan saksi.",
    "clues": [
      "Hujan deras 17.00–19.00.",
      "Pakaian Deni kering."
    ]
  },
  {
    "id": "bk-mis-6",
    "title": "Telepon dari Gunung",
    "category": "misteri",
    "difficulty": "sedang",
    "text": "Saksi berkata ia menghubungi korban tepat pukul 21.00 dan mendengar suara azan Magrib sangat keras di latar belakang telepon korban. Keduanya tinggal di kota yang sama di Jakarta.",
    "question": "Mengapa kesaksian itu janggal?",
    "options": [
      "Di Jakarta, waktu Magrib berkisar pukul 18.00, bukan pukul 21.00.",
      "Korban tidak punya telepon.",
      "Gunung terlalu jauh."
    ],
    "correctOption": 0,
    "keywords": [
      "magrib",
      "21.00",
      "waktu",
      "18.00"
    ],
    "solution": "Waktu kejadian yang disebut saksi tidak cocok dengan latar suara alami pada jam tersebut.",
    "explanation": "Rekaman atau alibi waktu palsu sering terbongkar oleh detail waktu sekitar.",
    "clues": [
      "Perhatikan kecocokan jam 21.00 dengan suara Magrib."
    ]
  },
  {
    "id": "bk-mis-7",
    "title": "Buku yang Disimpan Rapi",
    "category": "misteri",
    "difficulty": "mudah",
    "text": "Sebuah kotak perhiasan hilang di kamar hotel. Tamu menuduh petugas kebersihan. Petugas itu berkata, 'Saya memang masuk untuk merapikan, dan sempat melihat pesan tersembunyi di antara halaman 15 dan 16 novel Anda.'",
    "question": "Bagaimana detektif tahu petugas itu berbohong?",
    "options": [
      "Dalam buku standar, halaman 15 dan 16 berada di depan-belakang satu lembar kertas yang sama.",
      "Petugas tidak boleh membaca buku.",
      "Novel tidak punya halaman."
    ],
    "correctOption": 0,
    "keywords": [
      "15 dan 16",
      "satu lembar",
      "depan belakang"
    ],
    "solution": "Halaman ganjil (15) dan genap berikutnya (16) adalah sisi berlawanan dari satu lembar kertas, mustahil ada sesuatu diselipkan di antaranya.",
    "explanation": "Klaim detail berlebihan sering kali mengkhianati kebohongan.",
    "clues": [
      "Cek nomor halaman di buku asli."
    ]
  },
  {
    "id": "bk-mis-8",
    "title": "Jendela Embun di Musim Dingin",
    "category": "misteri",
    "difficulty": "sedang",
    "text": "Saksi mengaku melihat pencuri memanjat pagar dari balik kaca jendela ruang tamu yang tertutup rapat pada pagi hari yang sangat dingin. Namun detektif melihat seluruh permukaan kaca bagian dalam penuh lapisan es dan embun tebal.",
    "question": "Apa masalah pada kesaksian itu?",
    "options": [
      "Embun dan es tebal menghalangi penglihatan ke luar sehingga saksi tidak bisa melihat jelas.",
      "Pencuri tidak suka dingin.",
      "Ruang tamu tidak punya pagar."
    ],
    "correctOption": 0,
    "keywords": [
      "embun",
      "es",
      "kaca",
      "menghalangi"
    ],
    "solution": "Saksi tidak mungkin melihat detail di luar ruangan menembus kaca yang tertutup embun tebal.",
    "explanation": "Selalu uji apakah garis pandang saksi benar-benar bersih.",
    "clues": [
      "Kondisi kaca bagian dalam saat pagi dingin."
    ]
  },
  {
    "id": "bk-mis-9",
    "title": "Surat Wasiat yang Terlalu Cepat",
    "category": "misteri",
    "difficulty": "mudah",
    "text": "Seorang detektif menelepon istri korban dan berkata, 'Suami Anda mengalami musibah parah di jalan raya.' Tanpa bertanya lokasi, kondisi, atau rumah sakit, sang istri langsung pergi ke ruang kerja suaminya dan menelepon pengacara warisan.",
    "question": "Mengapa detektif langsung mencurigainya?",
    "options": [
      "Ia bertindak seolah sudah tahu suaminya meninggal padahal detektif hanya bilang 'musibah'.",
      "Ia punya pengacara pribadi.",
      "Ia tidak menangis."
    ],
    "correctOption": 0,
    "keywords": [
      "sudah tahu",
      "meninggal",
      "musibah",
      "warisan"
    ],
    "solution": "Pengetahuan yang melampaui informasi yang baru disampaikan adalah indikator kuat keterlibatan.",
    "explanation": "Bandingkan apa yang 'dikatakan' penelepon dengan apa yang 'diasumsikan' penerima.",
    "clues": [
      "Detektif tidak pernah menyebut kata meninggal."
    ]
  },
  {
    "id": "bk-mis-10",
    "title": "Lantai Kayu yang Berbunyi",
    "category": "misteri",
    "difficulty": "sedang",
    "text": "Tiga penghuni rumah mengklaim tidak ada yang turun ke dapur pukul 02.00 dini hari. Namun keesokan paginya, piring kaca di dapur pecah dan ada tetesan air dingin segar di lantai kayu bawah kulkas.",
    "question": "Mengapa klaim 'sejak kemarin malam' bisa langsung dibantah?",
    "options": [
      "Air dingin yang tumpah sejak malam hari seharusnya sudah menghangat atau menguap.",
      "Piring kaca tidak bisa pecah sendiri.",
      "Lantai kayu menyerap semua air."
    ],
    "correctOption": 0,
    "keywords": [
      "dingin",
      "segar",
      "suhu",
      "baru saja"
    ],
    "solution": "Suhu air yang masih dingin segar membuktikan tumpahan baru terjadi belum lama sebelum pagi.",
    "explanation": "Bukti termal membantu mempersempit jendela waktu kejadian.",
    "clues": [
      "Tetesan air masih terasa dingin segar."
    ]
  },
  {
    "id": "bk-mis-11",
    "title": "Alibi Konser di Kota Lain",
    "category": "misteri",
    "difficulty": "mudah",
    "text": "Tersangka menunjukkan foto selfie dirinya di depan panggung konser rock di Bandung pukul 20.00. Polisi mengecek metadata dan latar belakang, lalu melihat jam digital di menara jam belakangnya menunjukkan waktu 09.15 dan sinar matahari terik.",
    "question": "Bukti apa yang membongkar alibi itu?",
    "options": [
      "Kondisi cahaya matahari dan jam menara bertentangan dengan klaim malam hari pukul 20.00.",
      "Ia tidak terlihat tersenyum.",
      "Konser rock selalu di dalam ruangan."
    ],
    "correctOption": 0,
    "keywords": [
      "matahari",
      "jam menara",
      "09.15",
      "siang"
    ],
    "solution": "Foto tersebut diambil pada pagi hari dan digunakan kembali sebagai alibi malam.",
    "explanation": "Periksa selalu petunjuk latar belakang seperti bayangan, cuaca, dan jam publik.",
    "clues": [
      "Lihat bagian belakang foto."
    ]
  },
  {
    "id": "bk-mis-12",
    "title": "Kunci di Dalam Laci",
    "category": "misteri",
    "difficulty": "sedang",
    "text": "Seorang bendahara mengklaim perampok membobol laci meja besi kantornya dan mengambil uang tunai. Namun polisi melihat gembok laci tidak rusak, tidak ada goresan cungkilan, dan satu-satunya kunci cadangan berada di dompet bendahara itu sendiri.",
    "question": "Apa kesimpulan paling logis?",
    "options": [
      "Uang diambil oleh orang yang memiliki akses kunci resmi (orang dalam).",
      "Perampok bisa menembus besi.",
      "Uang menguap sendiri."
    ],
    "correctOption": 0,
    "keywords": [
      "kunci",
      "orang dalam",
      "tidak rusak",
      "akses"
    ],
    "solution": "Ketiadaan tanda paksa menunjukkan pembukaan dilakukan memakai kunci asli.",
    "explanation": "Dalam investigasi kehilangan, cek 'tanda paksa' sebelum berasumsi penyusupan luar.",
    "clues": [
      "Gembok dan laci utuh tanpa goresan."
    ]
  },
  {
    "id": "bk-mis-13",
    "title": "Mobil yang Baru Diparkir",
    "category": "misteri",
    "difficulty": "mudah",
    "text": "Tersangka mengaku baru saja menyetir mobilnya dari luar kota sejauh 2 jam dan tiba tepat 5 menit yang lalu. Saat detektif menyentuh kap mesin mobil tersebut, kap mesin terasa dingin seperti es.",
    "question": "Mengapa detektif tidak percaya?",
    "options": [
      "Kap mesin mobil yang baru menempuh perjalanan 2 jam pasti masih sangat panas 5 menit setelah dimatikan.",
      "Mobil tidak bisa jalan 2 jam.",
      "Ban mobil kotor."
    ],
    "correctOption": 0,
    "keywords": [
      "dingin",
      "kap mesin",
      "panas",
      "baru saja"
    ],
    "solution": "Mesin mobil membutuhkan waktu jauh lebih lama dari 5 menit untuk mendingin total.",
    "explanation": "Uji kesaksian fisik terhadap hukum fisika dasar (perpindahan panas).",
    "clues": [
      "Perjalanan 2 jam vs kap mesin dingin."
    ]
  },
  {
    "id": "bk-mis-14",
    "title": "Pesan Terhapus di Ponsel",
    "category": "misteri",
    "difficulty": "sedang",
    "text": "Pelaku mengaku ponselnya dicuri pukul 19.00. Namun daftar panggilan menunjukkan ada panggilan masuk pukul 19.15 dari ibunya yang dijawab selama 2 menit, dan baru pukul 19.30 akun media sosialnya mengganti kata sandi dari IP rumahnya sendiri.",
    "question": "Bagian mana yang paling melemahkan pengakuan pelaku?",
    "options": [
      "Panggilan dari ibunya dijawab dan penggantian sandi dilakukan dari IP rumah pelaku sendiri setelah jam pencurian.",
      "Ibunya menelepon malam hari.",
      "Ia punya media sosial."
    ],
    "correctOption": 0,
    "keywords": [
      "ip rumah",
      "19.30",
      "19.15",
      "ibu"
    ],
    "solution": "Aktivitas pribadi dari jaringan rumah pelaku sendiri terjadi setelah waktu ponsel diklaim hilang.",
    "explanation": "Jejak digital (IP dan log panggilan) menguji konsistensi kronologi.",
    "clues": [
      "Periksa lokasi jaringan saat sandi diganti."
    ]
  },
  {
    "id": "bk-mis-15",
    "title": "Tanda Tangan yang Terlalu Rapi",
    "category": "misteri",
    "difficulty": "sulit",
    "text": "Keluarga meragukan surat wasiat tulisan tangan paman mereka yang menderita tremor tangan berat selama 3 tahun terakhir. Surat itu bertanggal sebulan sebelum ia wafat, dan setiap hurufnya lurus sempurna seperti dicetak.",
    "question": "Apa indikator pemalsuannya?",
    "options": [
      "Kondisi fisik penulis (tremor berat) tidak memungkinkan tulisan tangan lurus sempurna.",
      "Surat tidak pakai tinta biru.",
      "Tidak ada materai."
    ],
    "correctOption": 0,
    "keywords": [
      "tremor",
      "lurus",
      "kondisi fisik"
    ],
    "solution": "Kualitas garis tulisan bertolak belakang dengan riwayat medis penulis pada tanggal tersebut.",
    "explanation": "Selalu cocokkan hasil karya dengan kapabilitas fisik pembuatnya pada waktu itu.",
    "clues": [
      "Riwayat tremor berat 3 tahun."
    ]
  },
  {
    "id": "bk-mis-16",
    "title": "Jejak Sepatu di Salju",
    "category": "misteri",
    "difficulty": "mudah",
    "text": "Jendela gudang ditemukan terbuka. Ada satu baris jejak sepatu di tanah lumpur di bawah jendela — semuanya mengarah PERGI menjauhi gudang, tanpa ada jejak yang datang.",
    "question": "Apa kemungkinan besar yang terjadi?",
    "options": [
      "Pelaku sudah berada di dalam gudang sebelum hujan/lumpur atau masuk lewat pintu lain.",
      "Pelaku terbang masuk.",
      "Pelaku jalan mundur dari luar."
    ],
    "correctOption": 0,
    "keywords": [
      "di dalam",
      "pintu lain",
      "sebelum hujan"
    ],
    "solution": "Pelaku bisa saja masuk dari arah berbeda (atau sebelum tanah berlumpur) lalu hanya keluar lewat jendela.",
    "explanation": "Arah vektor jejak membedakan rute masuk dari rute keluar.",
    "clues": [
      "Jejak hanya mengarah keluar."
    ]
  },
  {
    "id": "bk-mis-17",
    "title": "Lilin yang Padam Tiba-Tiba",
    "category": "misteri",
    "difficulty": "mudah",
    "text": "Korban berkata ruangannya kedap udara tanpa celah karena ia takut asap luar, namun ia pingsan bukan karena pencuri melainkan karena menyalakan tiga tungku arang pemanas sekaligus semalaman di ruangan tertutup itu.",
    "question": "Apa penyebab sebenarnya ia pingsan?",
    "options": [
      "Keracunan gas karbon monoksida akibat pembakaran tidak sempurna di ruang tertutup.",
      "Suhu terlalu dingin.",
      "Alergi lilin."
    ],
    "correctOption": 0,
    "keywords": [
      "karbon monoksida",
      "arang",
      "tertutup"
    ],
    "solution": "Pembakaran arang di ruangan tanpa ventilasi menguras oksigen dan menghasilkan gas beracun karbon monoksida.",
    "explanation": "Tidak semua insiden adalah tindakan kriminal; faktor fisika/kimia sering menjadi penyebab.",
    "clues": [
      "Ruang kedap udara + tungku arang."
    ]
  },
  {
    "id": "bk-mis-18",
    "title": "Baju Olahraga yang Bersih",
    "category": "misteri",
    "difficulty": "mudah",
    "text": "Seorang pelari mengaku baru saja lari lintas alam sejauh 10 km di jalur berlumpur. Namun detektif melihat sepatu dan kaus kakinya benar-benar bersih tanpa noda tanah sedikit pun.",
    "question": "Apa artinya?",
    "options": [
      "Ia berbohong tentang berlari di jalur berlumpur.",
      "Ia melompat sepanjang 10 km.",
      "Ia membawa sepatu cadangan saat berlari."
    ],
    "correctOption": 0,
    "keywords": [
      "bersih",
      "lumpur",
      "bohong"
    ],
    "solution": "Jalur berlumpur sepanjang 10 km pasti meninggalkan noda tanah pada sepatu.",
    "explanation": "Ketiadaan jejak lingkungan yang seharusnya ada adalah bukti negatif yang kuat.",
    "clues": [
      "Sepatu bersih vs jalur berlumpur."
    ]
  },
  {
    "id": "bk-mis-19",
    "title": "Kamera CCTV yang Kosong",
    "category": "misteri",
    "difficulty": "sedang",
    "text": "Uang kasir hilang antara pukul 14.00 dan 15.00. Satu-satunya pegawai yang bertugas mengaku sistem CCTV mati sendiri pukul 13.55 dan menyala lagi pukul 15.05. Saat teknisi memeriksa, kabel daya kamera tercabut rapi dan ujungnya diletakkan di belakang laci pegawai tersebut.",
    "question": "Mengapa gangguan listrik bukan penyebabnya?",
    "options": [
      "Kabel dicabut manual dan ujungnya disembunyikan di area kerja pegawai.",
      "CCTV tidak butuh listrik.",
      "Listrik tidak pernah padam siang hari."
    ],
    "correctOption": 0,
    "keywords": [
      "dicabut",
      "manual",
      "sengaja"
    ],
    "solution": "Pemutusan tepat sebelum kejadian dan lokasi fisik kabel menunjuk ke tindakan sengaja.",
    "explanation": "Kebetulan ganda tepat di jendela waktu kejahatan selalu patut diinvestigasi.",
    "clues": [
      "Kabel tercabut rapi di laci pegawai."
    ]
  },
  {
    "id": "bk-mis-20",
    "title": "Panggilan Darurat yang Tenang",
    "category": "misteri",
    "difficulty": "sedang",
    "text": "Seseorang kehilangan kunci brankas. Dalam rekaman suara telepon internal, ia tidak pernah bertanya siapa yang terakhir membuka brankas, tetapi langsung menyebut nama seorang staf baru sambil meminta staf itu dipecat.",
    "question": "Apa yang janggal dari reaksi ini?",
    "options": [
      "Ia lebih fokus mengambinghitamkan orang tertentu daripada mencari tahu fakta kejadian.",
      "Ia berbicara terlalu pelan.",
      "Ia tidak suka staf baru."
    ],
    "correctOption": 0,
    "keywords": [
      "mengambinghitamkan",
      "fakta",
      "terlalu cepat"
    ],
    "solution": "Tuduhan instan sebelum pemeriksaan sering digunakan untuk mengalihkan perhatian dari pelaku sebenarnya.",
    "explanation": "Pisahkan emosi tuduhan dari investigasi kronologis objektif.",
    "clues": [
      "Langsung menunjuk nama tanpa bertanya fakta."
    ]
  },
  {
    "id": "bk-mis-21",
    "title": "Tanggal pada Kalender Dinding",
    "category": "misteri",
    "difficulty": "mudah",
    "text": "Polisi menemukan kalender meja di tempat kejadian perkara yang masih terbuka pada tanggal 12 Agustus, padahal kejadian dilaporkan terjadi tanggal 18 Agustus.",
    "question": "Apa arti temuan ini?",
    "options": [
      "Penghuni mungkin sudah tidak berada di sana atau tidak aktif sejak sekitar tanggal 12 Agustus.",
      "Polisi salah bulan.",
      "Kalender selalu terlambat 6 hari."
    ],
    "correctOption": 0,
    "keywords": [
      "12 agustus",
      "tidak aktif",
      "waktu"
    ],
    "solution": "Jeda 6 hari pada objek rutin memberi petunjuk awal perkiraan waktu kejadian sebenarnya.",
    "explanation": "Kebiasaan harian yang berhenti mendadak bertindak sebagai penanda waktu.",
    "clues": [
      "Bandingkan 12 Agustus dan 18 Agustus."
    ]
  },
  {
    "id": "bk-mis-22",
    "title": "Cincin di Dasar Gelas",
    "category": "misteri",
    "difficulty": "sedang",
    "text": "Seorang koki menjatuhkan cincin emas ke dalam gelas penuh kopi hitam panas. Ketika ia langsung mengambil cincin tersebut, jarinya sedikit hangat tetapi cincin dan jarinya kering.",
    "question": "Bagaimana mungkin itu kering?",
    "options": [
      "Kopinya berupa biji kopi atau bubuk kopi kering, bukan cairan.",
      "Cincin itu anti-air.",
      "Gelasnya kosong."
    ],
    "correctOption": 0,
    "keywords": [
      "bubuk",
      "biji kopi",
      "kering"
    ],
    "solution": "Kata 'kopi' bisa merujuk pada biji atau bubuk kopi kering yang belum diseduh.",
    "explanation": "Waspadai asumsi wujud benda (cair vs padat).",
    "clues": [
      "Tidak disebutkan bahwa kopi sudah diseduh air."
    ]
  },
  {
    "id": "bk-mis-23",
    "title": "Paspor yang Belum Dicap",
    "category": "misteri",
    "difficulty": "mudah",
    "text": "Seseorang mengaku baru pulang liburan dari luar negeri kemarin sore. Namun saat paspor fisiknya dicek untuk keperluan verifikasi tiket, tidak ada stempel keluar atau masuk dari bandara internasional maupun catatan e-gate.",
    "question": "Apa kesimpulan paling mungkin?",
    "options": [
      "Ia tidak pernah meninggalkan negara tersebut sesuai waktu yang diklaim.",
      "Stempel paspor bisa hilang saat hujan.",
      "Pesawat tidak mendarat."
    ],
    "correctOption": 0,
    "keywords": [
      "tidak pernah",
      "stempel",
      "e-gate"
    ],
    "solution": "Perjalanan lintas negara selalu meninggalkan catatan imigrasi resmi.",
    "explanation": "Dokumen pihak ketiga yang netral adalah verifikasi terkuat terhadap klaim perjalanan.",
    "clues": [
      "Tidak ada catatan imigrasi sama sekali."
    ]
  },
  {
    "id": "bk-mis-24",
    "title": "Es Krim yang Utuh",
    "category": "misteri",
    "difficulty": "mudah",
    "text": "Saksi mengaku listrik di rumahnya padam total selama 12 jam sejak tadi malam dalam cuaca panas 32°C. Saat tamu membuka freezer untuk mengecek, semua es batu dan es krim masih beku keras dan berbentuk sempurna.",
    "question": "Mengapa klaim 12 jam padam meragukan?",
    "options": [
      "Pada suhu ruang 32°C, listrik padam 12 jam akan mencairkan sebagian besar es batu dan es krim.",
      "Freezer tidak butuh listrik.",
      "Es krim kebal panas."
    ],
    "correctOption": 0,
    "keywords": [
      "mencair",
      "12 jam",
      "beku",
      "32"
    ],
    "solution": "Kondisi es yang keras utuh bertentangan dengan durasi pemadaman di suhu panas.",
    "explanation": "Benda yang berubah wujud oleh suhu adalah jam alami di dalam ruangan.",
    "clues": [
      "Es krim tetap beku keras."
    ]
  },
  {
    "id": "bk-mis-25",
    "title": "Pesan Terbalik di Kaca",
    "category": "misteri",
    "difficulty": "sedang",
    "text": "Korban menulis huruf 'N' dan 'E' yang tampak terbalik di sisi dalam jendela kaca kamar sebelum pingsan. Orang di luar ruangan yang membaca dari depan melihatnya normal.",
    "question": "Apa artinya itu?",
    "options": [
      "Pesan tersebut sengaja ditulis dari dalam agar terbaca oleh orang yang melihat dari luar.",
      "Korban menulis sambil tidur.",
      "Kacanya terbalik."
    ],
    "correctOption": 0,
    "keywords": [
      "luar",
      "terbaca",
      "sengaja"
    ],
    "solution": "Penulisan cermin dari dalam ruangan menunjukkan niat berkomunikasi ke arah luar jendela.",
    "explanation": "Orientasi tulisan mengungkapkan posisi target pembaca yang dimaksud penulis.",
    "clues": [
      "Terbaca normal dari luar."
    ]
  },
  {
    "id": "bk-mis-26",
    "title": "Suara Langkah dari Loteng",
    "category": "misteri",
    "difficulty": "sedang",
    "text": "Pemilik rumah melaporkan pencuri berlari di loteng pukul 03.00 malam. Namun keesokan paginya, lapisan debu tebal di seluruh lantai loteng benar-benar rata tanpa satu pun jejak kaki manusia.",
    "question": "Kesimpulan apa yang paling masuk akal?",
    "options": [
      "Tidak ada manusia yang berlari di loteng; suara bisa berasal dari hewan kecil, pipa air, atau pemuaian kayu.",
      "Pencuri melayang di udara.",
      "Debunya baru disebar."
    ],
    "correctOption": 0,
    "keywords": [
      "debu",
      "tidak ada jejak",
      "bukan manusia"
    ],
    "solution": "Debu tebal yang utuh mengeliminasi hipotesis langkah kaki manusia di area tersebut.",
    "explanation": "Bukti fisik yang utuh membantu menyingkirkan kepanikan atau dugaan keliru.",
    "clues": [
      "Debu lantai rata tanpa jejak."
    ]
  },
  {
    "id": "bk-int-1",
    "title": "Tawaran Cepat di Meja Negosiasi",
    "category": "intrik",
    "difficulty": "sedang",
    "text": "Vendor lama mendadak memberi diskon 35% jika kontrak 3 tahun diteken sebelum jam 17.00 hari ini. Semenit sebelumnya, manajer Anda tahu startup lokal baru mengirim proposal uji coba gratis.",
    "question": "Apa niat sebenarnya vendor lama?",
    "options": [
      "Mengunci kontrak sebelum direksi membaca penawaran pesaing baru.",
      "Murni membantu efisiensi.",
      "Sedang kejar target biasa."
    ],
    "correctOption": 0,
    "keywords": [
      "mengunci",
      "kontrak",
      "pesaing",
      "tiga tahun"
    ],
    "solution": "Taktik urgensi buatan dipakai untuk menutup ruang evaluasi pembeli.",
    "explanation": "Diskon besar + tenggat sempit + kontrak panjang = sinyal menghalangi perbandingan.",
    "clues": [
      "Batas waktu 17.00 hari ini.",
      "Ada proposal pesaing."
    ]
  },
  {
    "id": "bk-int-2",
    "title": "Pujian yang Terlalu Spesifik",
    "category": "intrik",
    "difficulty": "sulit",
    "text": "Di depan wakil direktur, Yoga memuji saingannya Mira sebagai 'eksekutor patuh tanpa banyak debat', lalu berharap Mira tidak kewalahan mengambil keputusan strategis seperti kuartal lalu (padahal laporan resmi membantahnya).",
    "question": "Apa strategi yang dimainkan Yoga?",
    "options": [
      "Menanamkan keraguan halus tentang kapasitas strategis Mira lewat pujian.",
      "Benar-benar mendukung Mira.",
      "Lupa isi laporan."
    ],
    "correctOption": 0,
    "keywords": [
      "keraguan",
      "halus",
      "pujian",
      "strategis"
    ],
    "solution": "Ia memakai pujian beracun untuk membingkai Mira tidak cocok memimpin.",
    "explanation": "Pisahkan nada ramah di permukaan dari citra yang tertinggal di benak pendengar.",
    "clues": [
      "Klaim negatif bertentangan dengan laporan resmi."
    ]
  },
  {
    "id": "bk-int-3",
    "title": "Rapat Mendadak Sebelum Presentasi",
    "category": "intrik",
    "difficulty": "mudah",
    "text": "Lima belas menit sebelum Anda mempresentasikan proyek unggulan ke klien besar, seorang rekan dari tim lain meminta Anda meninjau 40 halaman lampiran kontraknya yang ia sebut 'darurat dan tidak bisa ditunda'.",
    "question": "Apa tindakan paling strategis sebelum menuruti permintaannya?",
    "options": [
      "Menunda tinjauan lampiran hingga selesai presentasi agar fokus utama tidak terpecah.",
      "Langsung membaca seluruh 40 halaman sambil terburu-buru.",
      "Membatalkan presentasi klien."
    ],
    "correctOption": 0,
    "keywords": [
      "tunda",
      "fokus",
      "prioritas",
      "setelah presentasi"
    ],
    "solution": "Lindungi fokus presentasi utama Anda dan tawarkan waktu khusus setelah rapat klien selesai.",
    "explanation": "Melempar 'tugas darurat' tepat sebelum momen krusial sering menjadi taktik pengalih perhatian.",
    "clues": [
      "Tenggat sangat dekat (15 menit).",
      "Dokumen terlalu panjang (40 halaman)."
    ]
  },
  {
    "id": "bk-int-4",
    "title": "Dua Pilihan yang Sama-Sama Berat",
    "category": "intrik",
    "difficulty": "sedang",
    "text": "Seorang negosiator berkata: 'Kami hanya punya dua opsi untuk proyek ini: kurangi kualitas keamanan agar selesai bulan depan, atau bayar biaya tambahan 50% agar jadwal tetap aman.' Ia tidak menyebutkan opsi memperpanjang jadwal.",
    "question": "Teknik manipulasi argumen apa yang sedang digunakan?",
    "options": [
      "Dilema palsu (false dilemma) — menyembunyikan opsi ketiga yang lebih masuk akal.",
      "Argumen ad hominem.",
      "Generalisasi terburu-buru."
    ],
    "correctOption": 0,
    "keywords": [
      "dilema palsu",
      "opsi ketiga",
      "perpanjang",
      "tersembunyi"
    ],
    "solution": "Ia membatasi pilihan menjadi dua ekstrem yang menguntungkannya agar Anda tidak meminta opsi perpanjangan jadwal.",
    "explanation": "Saat lawan bicara memaksa 'pilih A atau B', langkah pertama selalu mencari opsi C.",
    "clues": [
      "Opsi perpanjangan waktu tidak disebutkan sama sekali."
    ]
  },
  {
    "id": "bk-int-5",
    "title": "Tukar Informasi Tanpa Risiko",
    "category": "intrik",
    "difficulty": "sulit",
    "text": "Dalam diskusi kemitraan, pihak lawan sangat antusias meminta Anda membuka seluruh data margin keuntungan dan daftar pemasok terlebih dahulu 'demi membangun rasa saling percaya', sambil berkata data mereka baru siap minggu depan.",
    "question": "Apa risiko strategis terbesar jika Anda langsung menuruti permintaan tersebut?",
    "options": [
      "Anda kehilangan daya tawar karena mereka bisa memotong harga atau menghubungi pemasok langsung tanpa komitmen apa pun.",
      "Rapat menjadi terlalu cepat selesai.",
      "Tidak ada risiko karena mereka terlihat ramah."
    ],
    "correctOption": 0,
    "keywords": [
      "daya tawar",
      "pemasok",
      "asimetri",
      "timbal balik"
    ],
    "solution": "Pertukaran informasi asimetris menguras posisi tawar Anda; terapkan pertukaran bertahap (quid pro quo).",
    "explanation": "Rasa percaya dibangun lewat keterbukaan seimbang, bukan penyerahan sepihak.",
    "clues": [
      "Diminta membuka data sensitif duluan.",
      "Pihak lawan menunda data mereka."
    ]
  },
  {
    "id": "bk-int-6",
    "title": "Kambing Hitam Email Cc",
    "category": "intrik",
    "difficulty": "sedang",
    "text": "Seorang kolega yang jarang membalas pesan mendadak mengirim email berisikan kesalahan kecil Anda dan langsung men-Cc direktur serta lima manajer lain.",
    "question": "Apa tujuan taktis di balik tindakan Cc massal itu?",
    "options": [
      "Membangun rekam jejak tertulis untuk merusak reputasi Anda di mata pimpinan.",
      "Memastikan semua orang belajar teknologi.",
      "Ia salah menekan tombol."
    ],
    "correctOption": 0,
    "keywords": [
      "rekam jejak",
      "reputasi",
      "cc",
      "direktur"
    ],
    "solution": "Eskalasi langsung ke publik internal mengubah kesalahan teknis kecil menjadi isu citra.",
    "explanation": "Tanggapi dengan tenang, berbasis fakta, dan akui solusi — bukan menyerang balik secara emosional.",
    "clues": [
      "Pesan langsung di-Cc ke jajaran tinggi."
    ]
  },
  {
    "id": "bk-int-7",
    "title": "Harga Jangkar di Awal Rapat",
    "category": "intrik",
    "difficulty": "mudah",
    "text": "Sebelum negosiasi sewa ruang dimulai, pemilik gedung langsung membuka angka Rp500 juta per tahun, meski harga pasar sekitar Rp280 juta. Ia lalu tampak 'murah hati' ketika turun menjadi Rp400 juta.",
    "question": "Efek psikologis apa yang sedang ia manfaatkan?",
    "options": [
      "Anchoring (efek penjangkaran) agar Rp400 juta terasa murah padahal masih jauh di atas pasar.",
      "Efek kelangkaan.",
      "Efek bandwagon."
    ],
    "correctOption": 0,
    "keywords": [
      "anchoring",
      "penjangkaran",
      "500 juta",
      "pasar"
    ],
    "solution": "Angka pertama yang ekstrem menggeser persepsi kewajaran harga di benak pembeli.",
    "explanation": "Lawan jangkar tinggi dengan data pembanding pasar objektif.",
    "clues": [
      "Harga awal jauh di atas pasar."
    ]
  },
  {
    "id": "bk-int-8",
    "title": "Pindah Tiang Gawang",
    "category": "intrik",
    "difficulty": "sedang",
    "text": "Anda telah memenuhi seluruh target kuartal yang disepakati untuk promosi. Saat evaluasi, atasan Anda tidak membantah pencapaian itu, tetapi berkata, 'Sekarang kita juga butuh kamu fasih memimpin tim lintas negara.'",
    "question": "Taktik apa yang disebut dengan mengubah syarat tepat saat syarat lama terpenuhi?",
    "options": [
      "Moving the goalposts (menggeser tiang gawang).",
      "Straw man.",
      "Slippery slope."
    ],
    "correctOption": 0,
    "keywords": [
      "menggeser",
      "tiang gawang",
      "syarat baru"
    ],
    "solution": "Mengubah kriteria keberhasilan setelah tujuan tercapai dilakukan untuk menunda penghargaan.",
    "explanation": "Selalu dokumentasikan syarat evaluasi di awal secara tertulis.",
    "clues": [
      "Syarat baru muncul setelah syarat lama lulus."
    ]
  },
  {
    "id": "bk-int-9",
    "title": "Klaim Konsensus Tanpa Nama",
    "category": "intrik",
    "difficulty": "mudah",
    "text": "Dalam rapat anggaran, seseorang menekan Anda dengan kalimat: 'Semua kepala divisi sudah setuju dengan rencana pemotongan ini, tinggal tim Anda saja yang belum.'",
    "question": "Bagaimana respons yang paling tepat dan profesional?",
    "options": [
      "Meminta konfirmasi tertulis atau daftar poin kesepakatan dari kepala divisi terkait sebelum memutuskan.",
      "Langsung menyetujui karena takut sendirian.",
      "Marah dan meninggalkan ruangan."
    ],
    "correctOption": 0,
    "keywords": [
      "konfirmasi",
      "bukti",
      "konsensus",
      "bandwagon"
    ],
    "solution": "Klaim konsensus anonim sering dipakai menciptakan tekanan sosial palsu (bandwagon effect).",
    "explanation": "Verifikasi tenang membongkar klaim kosong tanpa memicu konflik.",
    "clues": [
      "Tidak ada nama atau notulensi yang ditunjukkan."
    ]
  },
  {
    "id": "bk-int-10",
    "title": "Kelelahan di Menit Akhir",
    "category": "intrik",
    "difficulty": "sulit",
    "text": "Setelah negosiasi melelahkan selama 6 jam berturut-turut, pihak lawan mendadak menyelipkan satu klausul denda baru di halaman ke-18 dan meminta semua orang segera menandatangani agar bisa pulang makan malam.",
    "question": "Apa tujuan menyelipkan perubahan di jam ke-6?",
    "options": [
      "Memanfaatkan kelelahan keputusan (decision fatigue) agar pihak Anda melewatkan detail merugikan.",
      "Mereka baru ingat idenya.",
      "Agar kertas terlihat lebih penuh."
    ],
    "correctOption": 0,
    "keywords": [
      "kelelahan",
      "decision fatigue",
      "klausul",
      "halaman 18"
    ],
    "solution": "Kemampuan otak menilai risiko menurun drastis setelah jam kerja panjang.",
    "explanation": "Jangan pernah menandatangani perubahan substansial saat lelah; tunda hingga besok pagi.",
    "clues": [
      "Perubahan muncul tepat saat semua orang lelah."
    ]
  },
  {
    "id": "bk-int-11",
    "title": "Umpan Fitur Gratis",
    "category": "intrik",
    "difficulty": "mudah",
    "text": "Sebuah layanan perangkat lunak menawarkan paket migrasi data gratis 100%, tetapi dalam syarat tersembunyi disebutkan biaya ekspor data keluar sebesar Rp50 juta jika pelanggan ingin berhenti berlangganan.",
    "question": "Strategi bisnis apa yang sedang diterapkan?",
    "options": [
      "Vendor lock-in (mengunci pelanggan dengan biaya keluar tinggi).",
      "Strategi amal.",
      "Diskon musiman."
    ],
    "correctOption": 0,
    "keywords": [
      "lock-in",
      "biaya keluar",
      "mengunci"
    ],
    "solution": "Biaya masuk dibuat nol untuk menarik pelanggan, lalu biaya keluar dibuat sangat mahal agar sulit berpindah.",
    "explanation": "Selalu hitung 'exit cost' sebelum berkomitmen pada layanan berjangka.",
    "clues": [
      "Masuk gratis, keluar sangat mahal."
    ]
  },
  {
    "id": "bk-int-12",
    "title": "Basa-Basi yang Memancing Info",
    "category": "intrik",
    "difficulty": "sedang",
    "text": "Seorang staf dari perusahaan pesaing duduk di sebelah Anda di kedai kopi, memuji proyek kantor Anda, lalu berkata setengah bercanda: 'Pasti ribet ya pakai sistem lama itu, dengar-dengar mau ganti vendor bulan depan?'",
    "question": "Taktik pengumpulan informasi apa yang ia lakukan?",
    "options": [
      "Elicitation (memancing konfirmasi informasi rahasia lewat obrolan santai).",
      "Sekadar ramah tanpa tujuan.",
      "Menawarkan lowongan kerja."
    ],
    "correctOption": 0,
    "keywords": [
      "elicitation",
      "memancing",
      "konfirmasi",
      "santai"
    ],
    "solution": "Dengan melempar tebakan yang sedikit salah atau santai, manusia cenderung refleks mengoreksi dan membocorkan fakta asli.",
    "explanation": "Jawab dengan kalimat netral tanpa mengonfirmasi jadwal atau vendor.",
    "clues": [
      "Pujian diikuti tebakan spesifik tentang rencana internal."
    ]
  },
  {
    "id": "bk-int-13",
    "title": "Diskon Berbatas Detik",
    "category": "intrik",
    "difficulty": "mudah",
    "text": "Sebuah situs belanja selalu memasang penghitung waktu mundur 'Sisa 09:59 sebelum harga naik dua kali lipat!' yang otomatis kembali ke 10:00 setiap kali halaman dimuat ulang.",
    "question": "Apa tujuan desain tersebut?",
    "options": [
      "Menciptakan kelangkaan palsu (fake scarcity) untuk memicu pembelian impulsif.",
      "Menghemat server.",
      "Membantu pelanggan mengelola waktu."
    ],
    "correctOption": 0,
    "keywords": [
      "kelangkaan palsu",
      "scarcity",
      "impulsif"
    ],
    "solution": "Rasa takut ketinggalan (FOMO) menonaktifkan evaluasi harga yang rasional.",
    "explanation": "Timer yang reset saat refresh adalah sinyal klasik manipulasi antarmuka (dark pattern).",
    "clues": [
      "Penghitung waktu kembali penuh saat dimuat ulang."
    ]
  },
  {
    "id": "bk-int-14",
    "title": "Meminta yang Besar Dulu",
    "category": "intrik",
    "difficulty": "sedang",
    "text": "Seorang manajer meminta anggaran tambahan Rp1 miliar padahal hanya butuh Rp300 juta. Setelah permintaannya ditolak mentah-mentah, ia tampak mengalah dan berkata, 'Baiklah, bagaimana kalau Rp300 juta saja?'",
    "question": "Teknik persuasi apa yang berhasil ia jalankan?",
    "options": [
      "Door-in-the-face (meminta ekstrem dulu agar permintaan asli terasa seperti kompromi kecil).",
      "Foot-in-the-door.",
      "Silent treatment."
    ],
    "correctOption": 0,
    "keywords": [
      "door-in-the-face",
      "kompromi",
      "ekstrem"
    ],
    "solution": "Penolakan permintaan besar memicu rasa kewajiban timbal balik untuk menyetujui permintaan yang lebih kecil.",
    "explanation": "Nilai permintaan kedua berdasarkan manfaat objektifnya, bukan perbandingannya dengan angka pertama.",
    "clues": [
      "Permintaan kedua adalah target aslinya."
    ]
  },
  {
    "id": "bk-int-15",
    "title": "Kredit untuk Satu Kalimat",
    "category": "intrik",
    "difficulty": "sedang",
    "text": "Anda mengerjakan riset proyek selama 3 minggu. Di rapat besar, rekan yang hanya memberi satu komentar kecil di akhir berdiri dan berkata, 'Seperti yang *saya* rancang bersama tim kemarin...' sehingga pujian direksi mengalir kepadanya.",
    "question": "Tindakan profesional apa yang menjaga hak kredit Anda tanpa terlihat defensif?",
    "options": [
      "Menjelaskan secara tenang detail data riset Anda dan menawarkan tindak lanjut eksekusi sebagai penanggung jawab.",
      "Berteriak bahwa ia pencuri ide.",
      "Diam dan tidak pernah mau kerja lagi."
    ],
    "correctOption": 0,
    "keywords": [
      "tenang",
      "data",
      "detail",
      "tanggung jawab"
    ],
    "solution": "Pembuat ide asli selalu menguasai detail terdalam; mengambil alih penjelasan teknis mengembalikan atribusi secara elegan.",
    "explanation": "Orang yang mencuri kredit biasanya hanya menghafal permukaan presentasi.",
    "clues": [
      "Fokus pada kedalaman data dan peran eksekusi."
    ]
  },
  {
    "id": "bk-int-16",
    "title": "Menyerang Orang Bukan Argumen",
    "category": "intrik",
    "difficulty": "mudah",
    "text": "Saat Anda menyampaikan data penurunan penjualan kuartal ini, lawan diskusi tidak membantah satu pun angka Anda, melainkan berkata: 'Kamu masih baru di perusahaan ini, kamu belum paham budaya kita.'",
    "question": "Sesat pikir apa yang sedang digunakan?",
    "options": [
      "Ad hominem (menyerang pribadi/status pembicara alih-alih argumennya).",
      "Red herring.",
      "Bandwagon."
    ],
    "correctOption": 0,
    "keywords": [
      "ad hominem",
      "pribadi",
      "data"
    ],
    "solution": "Status senioritas tidak mengubah validitas fakta dan angka penjualan.",
    "explanation": "Arahkan kembali pembicaraan ke data objektif: 'Benar saya masih baru, apakah angkanya sendiri akurat?'",
    "clues": [
      "Angka tidak dibantah sama sekali."
    ]
  },
  {
    "id": "bk-int-17",
    "title": "Rapat Tanpa Agenda",
    "category": "intrik",
    "difficulty": "sedang",
    "text": "Seorang rekan sering mengundang rapat dadakan berlabel 'Sinkronisasi Singkat' tanpa agenda tertulis. Saat rapat dimulai, ia langsung meminta persetujuan keputusan anggaran yang belum pernah Anda baca.",
    "question": "Bagaimana taktik pencegahan terbaik?",
    "options": [
      "Meminta poin agenda dan dokumen dikirim minimal sehari sebelumnya agar evaluasi siap.",
      "Selalu datang tanpa bertanya.",
      "Menyetujui dulu lalu revisi nanti."
    ],
    "correctOption": 0,
    "keywords": [
      "agenda",
      "dokumen",
      "sebelumnya"
    ],
    "solution": "Menolak rapat tanpa agenda menutup celah taktik 'kejutan' (ambush) di ruang rapat.",
    "explanation": "Persiapan tertulis selalu menetralkan keuntungan pihak yang sengaja menyembunyikan topik.",
    "clues": [
      "Undangan kosong tanpa materi."
    ]
  },
  {
    "id": "bk-int-18",
    "title": "Umpan Posisi Tidak Penting",
    "category": "intrik",
    "difficulty": "sulit",
    "text": "Dalam negosiasi pembagian wilayah kerja, pihak lawan berdebat keras selama 45 menit mengenai jadwal parkir kendaraan, lalu di 5 menit terakhir dengan santai memasukkan pembagian komisi penjualan 70-30 yang menguntungkan mereka.",
    "question": "Mengapa mereka menghabiskan waktu pada masalah parkir?",
    "options": [
      "Taktik pengalihan (decoy/red herring) agar Anda merasa menang saat mereka mengalah di hal kecil lalu lengah di hal besar.",
      "Mereka sangat peduli tempat parkir.",
      "Mereka lupa membahas komisi."
    ],
    "correctOption": 0,
    "keywords": [
      "pengalihan",
      "red herring",
      "decoy",
      "komisi"
    ],
    "solution": "Menghabiskan waktu dan energi lawan pada isu sepele membuat isu finansial utama lolos tanpa perlawanan sengit.",
    "explanation": "Selalu pisahkan isu berbiaya rendah dari isu berbiaya tinggi di awal agenda.",
    "clues": [
      "45 menit untuk parkir vs 5 menit untuk komisi."
    ]
  },
  {
    "id": "bk-int-19",
    "title": "Jebakan Pertanyaan Ganda",
    "category": "intrik",
    "difficulty": "sedang",
    "text": "Seorang pewawancara yang ingin menyudutkan bertanya: 'Apakah Anda sudah berhenti membiarkan tim Anda melewatkan tenggat waktu bulan lalu?'",
    "question": "Mengapa pertanyaan itu tidak boleh dijawab 'Ya' atau 'Tidak' begitu saja?",
    "options": [
      "Karena keduanya sama-sama mengakui asumsi salah bahwa Anda memang membiarkan tenggat terlewat.",
      "Karena jawabannya rahasia.",
      "Karena kalimatnya terlalu pendek."
    ],
    "correctOption": 0,
    "keywords": [
      "asumsi",
      "ya atau tidak",
      "loaded question"
    ],
    "solution": "Ini adalah loaded question yang menyelipkan tuduhan di dalam struktur pertanyaannya.",
    "explanation": "Jawab dengan mengoreksi asumsinya terlebih dahulu sebelum masuk ke fakta.",
    "clues": [
      "Pertanyaan menyiratkan kejadian masa lalu yang belum tentu benar."
    ]
  },
  {
    "id": "bk-int-20",
    "title": "Kesepakatan Lisan Tanpa Email",
    "category": "intrik",
    "difficulty": "mudah",
    "text": "Rekan bisnis Anda selalu menepuk bahu dan berkata 'Tenang saja, nanti saya bantu penuh, tidak perlu ditulis di kontrak supaya tidak kaku.'",
    "question": "Apa langkah perlindungan diri terbaik tanpa merusak hubungan?",
    "options": [
      "Kirim email ringkasan ramah setelah obrolan yang mencatat poin yang baru disepakati untuk 'membantu pengingat bersama'.",
      "Percaya penuh tanpa catatan apa pun.",
      "Memutuskan hubungan saat itu juga."
    ],
    "correctOption": 0,
    "keywords": [
      "email",
      "ringkasan",
      "tertulis",
      "pengingat"
    ],
    "solution": "Catatan tertulis melindungi kedua belah pihak dari salah ingat maupun ingkar janji di masa depan.",
    "explanation": "Bingkai dokumentasi sebagai alat kerapian bersama, bukan rasa curiga.",
    "clues": [
      "Pihak lain menghindari tulisan resmi."
    ]
  },
  {
    "id": "bk-int-21",
    "title": "Klaim Pengorbanan Palsu",
    "category": "intrik",
    "difficulty": "sedang",
    "text": "Seorang supplier selalu memulai negosiasi dengan mengeluh: 'Sebenarnya kami sudah rugi besar bekerja sama dengan Anda tahun ini, tetapi demi persahabatan kami tetap mau bantu asal naik 25%.'",
    "question": "Pertanyaan tajam mana yang langsung menguji klaim tersebut?",
    "options": [
      "'Jika memang merugi, pos biaya mana saja yang berubah dan mengapa tidak pernah diajukan sejak kuartal lalu?'",
      "'Baik, kami tambah 30%.'",
      "'Terima kasih atas persahabatannya.'"
    ],
    "correctOption": 0,
    "keywords": [
      "pos biaya",
      "data",
      "buktikan"
    ],
    "solution": "Rasa bersalah (guilt tripping) dalam bisnis harus segera diterjemahkan menjadi permintaan rincian data objektif.",
    "explanation": "Tidak ada perusahaan yang rela merugi terus-menerus tanpa dasar strategis.",
    "clues": [
      "Keluhan emosional dipakai untuk membenarkan kenaikan harga."
    ]
  },
  {
    "id": "bk-int-22",
    "title": "Pecah Belah Tim",
    "category": "intrik",
    "difficulty": "sulit",
    "text": "Pimpinan eksternal berbicara secara terpisah ke dua anggota tim inti Anda: ke yang satu ia berkata 'Kamu sebenarnya lebih layak memimpin', dan ke yang lain ia memuji sebaliknya agar keduanya saling bersaing tidak sehat.",
    "question": "Apa tujuan taktik tersebut?",
    "options": [
      "Memecah solidaritas internal (divide and rule) sehingga daya tawar tim Anda melemah.",
      "Membantu perkembangan karier keduanya.",
      "Ia hanya lupa ucapannya sendiri."
    ],
    "correctOption": 0,
    "keywords": [
      "divide and rule",
      "pecah belah",
      "solidaritas"
    ],
    "solution": "Ketika tim inti sibuk saling curiga, pihak luar dapat mengendalikan arah keputusan dengan mudah.",
    "explanation": "Transparansi internal di antara rekan kerja langsung mematahkan taktik pecah belah.",
    "clues": [
      "Pujian berbeda diberikan secara rahasia kepada dua pihak."
    ]
  },
  {
    "id": "bk-int-23",
    "title": "Janji Besar Sebelum Pembayaran",
    "category": "intrik",
    "difficulty": "mudah",
    "text": "Kontraktor meminta uang muka 80% di awal sambil menjanjikan pekerjaan selesai dalam 2 minggu, padahal standar industri adalah uang muka 20–30% dengan pembayaran bertahap berdasarkan progres fisik.",
    "question": "Apa risiko terbesar dari skema 80% di muka?",
    "options": [
      "Insentif kontraktor untuk menuntaskan pekerjaan tepat waktu hilang karena uang utama sudah di tangan.",
      "Material menjadi lebih mahal.",
      "Pekerjaan selesai terlalu cepat."
    ],
    "correctOption": 0,
    "keywords": [
      "insentif",
      "tahapan",
      "milestone",
      "progres"
    ],
    "solution": "Pembayaran harus selalu terikat pada pencapaian nyata (milestone) agar kepentingan kedua pihak tetap selaras.",
    "explanation": "Uang muka berlebih mengalihkan seluruh risiko keterlambatan ke pembeli.",
    "clues": [
      "Bandingkan 80% vs standar industri."
    ]
  },
  {
    "id": "bk-int-24",
    "title": "Rasa Berhutang Budi Kecil",
    "category": "intrik",
    "difficulty": "sedang",
    "text": "Sebelum rapat tender besar, salah satu peserta mengirim bingkisan mewah pribadi ke rumah anggota panitia evaluasi dengan catatan 'hanya ucapan terima kasih'.",
    "question": "Prinsip psikologis apa yang ingin diaktifkan?",
    "options": [
      "Reciprocity (timbal balik) — menciptakan rasa tidak enak jika menolak tawarannya.",
      "Anchoring.",
      "Availability bias."
    ],
    "correctOption": 0,
    "keywords": [
      "reciprocity",
      "timbal balik",
      "gratifikasi"
    ],
    "solution": "Pemberian hadiah sebelum keputusan menciptakan bias bawah sadar untuk membalas budi.",
    "explanation": "Dalam etika profesional, hadiah pribadi dari peserta tender harus ditolak atau dilaporkan.",
    "clues": [
      "Bingkisan diberikan tepat sebelum evaluasi."
    ]
  },
  {
    "id": "bk-int-25",
    "title": "Sinyal Bahasa Tubuh Kontradiktif",
    "category": "intrik",
    "difficulty": "sedang",
    "text": "Seorang klien berkata 'Kami sangat puas dengan proposal ini!' dengan nada datar, sambil tidak melakukan kontak mata, menutup map proposalnya dengan cepat, dan menggeser kursinya menjauh dari meja.",
    "question": "Apa pembacaan situasi paling akurat?",
    "options": [
      "Ada keberatan tersembunyi atau ketidaksetujuan sopan yang perlu digali dengan pertanyaan terbuka.",
      "Klien sangat antusias untuk segera tanda tangan.",
      "Klien sedang mengantuk."
    ],
    "correctOption": 0,
    "keywords": [
      "keberatan",
      "tersembunyi",
      "bahasa tubuh",
      "menjauh"
    ],
    "solution": "Ketika kata-kata positif bertabrakan dengan bahasa tubuh defensif/menjauh, tanyakan: 'Bagian mana yang masih mengganjal bagi tim Anda?'",
    "explanation": "Pola nonverbal sering membocorkan keraguan yang disembunyikan oleh sopan santun.",
    "clues": [
      "Ucapan positif vs gestur menutup & menjauh."
    ]
  },
  {
    "id": "bk-int-26",
    "title": "Komitmen Kecil Bertahap",
    "category": "intrik",
    "difficulty": "mudah",
    "text": "Sebuah agen awalnya hanya meminta Anda mengisi survei 1 menit gratis. Besoknya ia meminta Anda mencoba demo 5 menit. Seminggu kemudian ia menagih komitmen pertemuan tatap muka berdurasi 2 jam.",
    "question": "Teknik persuasi bertahap apa yang sedang digunakan?",
    "options": [
      "Foot-in-the-door (komitmen kecil membuka jalan bagi permintaan jauh lebih besar).",
      "Door-in-the-face.",
      "False dilemma."
    ],
    "correctOption": 0,
    "keywords": [
      "foot-in-the-door",
      "bertahap",
      "komitmen kecil"
    ],
    "solution": "Manusia cenderung menjaga konsistensi diri sehingga lebih sulit menolak setelah beberapa kali berkata 'ya'.",
    "explanation": "Evaluasi setiap permintaan baru berdasarkan nilainya hari ini, bukan berdasarkan berapa kali Anda sudah meluangkan waktu.",
    "clues": [
      "Permintaan meningkat perlahan dari 1 menit ke 2 jam."
    ]
  }
];
