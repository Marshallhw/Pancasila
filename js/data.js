/**
 * Data edukasi terstruktur untuk Website Interaktif Pancasila.
 * Dipisahkan dari logika UI agar mudah dipelihara dan dikembangkan.
 */

window.PANCASILA_DATA = {
  garudaHotspots: [
    {
      id: "sayap",
      label: "17 Helai Sayap",
      badge: "Tanggal 17",
      title: "Sayap Garuda — 17 Helai Bulu",
      summary: "Masing-masing sayap kanan dan kiri Garuda memiliki 17 helai bulu yang melambangkan tanggal 17 Proklamasi Kemerdekaan Indonesia.",
      detail: "Sayap yang mengembang gagah mencerminkan kesiapan bangsa Indonesia untuk terbang tinggi, dinamis, dan berdaulat di kancah dunia tanpa melupakan akar kemerdekaannya.",
      coords: { x: 20, y: 36 }
    },
    {
      id: "leher",
      label: "45 Helai Leher",
      badge: "Tahun '45",
      title: "Leher Garuda — 45 Helai Bulu",
      summary: "Sebanyak 45 helai bulu di leher melambangkan dua angka terakhir tahun kemerdekaan Republik Indonesia, yaitu 1945.",
      detail: "Bersama 19 helai bulu di pangkal ekor (bawah perisai), rangkaian angka 17-8-19-45 mengabadikan tanggal bersejarah 17 Agustus 1945 langsung pada tubuh lambang negara.",
      coords: { x: 50, y: 24 }
    },
    {
      id: "perisai",
      label: "Perisai & Khatulistiwa",
      badge: "5 Sila",
      title: "Perisai Lima Sila & Garis Khatulistiwa",
      summary: "Perisai di dada Garuda melambangkan perjuangan dan pertahanan diri bangsa, memuat lima simbol sila Pancasila.",
      detail: "Garis hitam tebal melintang di tengah perisai melambangkan garis khatulistiwa yang melintasi wilayah Indonesia. Latar belakang merah-putih di sekeliling bintang mencerminkan bendera Sang Saka Merah Putih.",
      coords: { x: 50, y: 47 }
    },
    {
      id: "pangkal-ekor",
      label: "19 Helai Pangkal Ekor",
      badge: "Tahun 19..",
      title: "Pangkal Ekor — 19 Helai Bulu",
      summary: "Di bawah perisai terdapat 19 helai bulu yang melambangkan dua angka awal tahun kemerdekaan, 1945.",
      detail: "Simetri jumlah bulu pada Garuda dirancang secara cermat oleh Sultan Hamid II dan disempurnakan bersama Presiden Soekarno agar setiap detailnya memiliki makna historis.",
      coords: { x: 50, y: 66 }
    },
    {
      id: "ekor",
      label: "8 Helai Ekor",
      badge: "Bulan ke-8",
      title: "Ekor Garuda — 8 Helai Bulu",
      summary: "Delapan helai bulu pada ekor melambangkan bulan Agustus (bulan ke-8) saat Indonesia memproklamasikan kemerdekaannya.",
      detail: "Posisi ekor sebagai penyeimbang melambangkan kesinambungan antara sejarah kemerdekaan dan langkah bangsa menuju masa depan.",
      coords: { x: 50, y: 85 }
    },
    {
      id: "pita",
      label: "Pita Bhinneka Tunggal Ika",
      badge: "Semboyan",
      title: "Pita Putih — Bhinneka Tunggal Ika",
      summary: "Cengkeraman erat kaki Garuda pada pita bertuliskan 'Bhinneka Tunggal Ika' berarti berbeda-beda tetapi tetap satu jua.",
      detail: "Diambil dari Kitab Sutasoma karya Mpu Tantular pada masa Majapahit, semboyan ini menegaskan bahwa keragaman suku, agama, bahasa, dan budaya adalah kekuatan pemersatu bangsa.",
      coords: { x: 78, y: 78 }
    }
  ],

  sila: [
    {
      number: 1,
      roman: "I",
      shortTitle: "Ketuhanan",
      bunyi: "Ketuhanan Yang Maha Esa",
      symbolName: "Bintang Emas Bersudut Lima",
      color: "#E0B655",
      colorSoft: "rgba(224, 182, 85, 0.14)",
      makna: "Bangsa Indonesia mengakui adanya Tuhan Yang Maha Esa sebagai sumber nilai moral, spiritual, dan etika bernegara. Negara menjamin kebebasan setiap warga negara untuk memeluk agama dan beribadah menurut keyakinannya masing-masing tanpa diskriminasi.",
      nilai: [
        { judul: "Religiusitas & Moral", desc: "Menjadikan nilai ketuhanan sebagai kompas etika dalam bertindak." },
        { judul: "Toleransi Antarumat", desc: "Menghormati kebebasan beribadah dan keyakinan orang lain." },
        { judul: "Anti-Diskriminasi", desc: "Tidak memaksakan suatu agama atau kepercayaan kepada sesama." },
        { judul: "Kerukunan Hidup", desc: "Membangun dialog dan kerja sama lintas iman demi kebaikan bersama." }
      ],
      penerapan: {
        keluarga: "Membiasakan doa bersama, menanamkan kejujuran sejak dini, dan mengajarkan rasa syukur serta hormat kepada perbedaan keyakinan di lingkungan sekitar.",
        sekolah: "Menghargai teman yang sedang menjalankan ibadah, menjaga ketenangan saat perayaan hari besar keagamaan, dan menolak perundungan berbasis agama.",
        masyarakat: "Saling menjaga keamanan rumah ibadah saat hari raya, bergotong royong tanpa memandang latar belakang iman, dan mengedepankan etika publik."
      }
    },
    {
      number: 2,
      roman: "II",
      shortTitle: "Kemanusiaan",
      bunyi: "Kemanusiaan yang Adil dan Beradab",
      symbolName: "Rantai Baja Emas",
      color: "#C42B2B",
      colorSoft: "rgba(196, 43, 43, 0.14)",
      makna: "Setiap manusia diakui memiliki harkat, martabat, hak, dan kewajiban asasi yang setara. Mata rantai berbentuk persegi (laki-laki) dan lingkaran (perempuan) yang saling mengait melambangkan hubungan kemanusiaan yang saling membutuhkan, adil, dan beradab.",
      nilai: [
        { judul: "Kesetaraan Martabat", desc: "Mengakui setiap individu setara tanpa memandang ras, gender, atau status." },
        { judul: "Empati & Solidaritas", desc: "Peka terhadap penderitaan sesama dan aktif membantu." },
        { judul: "Penegakan HAM", desc: "Menjunjung tinggi keadilan serta menolak kekerasan dan perundungan." },
        { judul: "Keberadaban", desc: "Mengutamakan adab, sopan santun, dan etika dalam berinteraksi." }
      ],
      penerapan: {
        keluarga: "Memperlakukan seluruh anggota keluarga dengan kasih sayang, menghargai pendapat anak maupun orang tua, serta tidak melakukan kekerasan verbal maupun fisik.",
        sekolah: "Menciptakan ruang belajar yang aman dari perundungan (anti-bullying), membantu teman yang kesulitan, dan bersikap santun kepada guru serta staf.",
        masyarakat: "Menggalang bantuan kemanusiaan saat bencana, menjaga etika berkomentar di media sosial (anti-ujaran kebencian), dan menghormati hak penyandang disabilitas."
      }
    },
    {
      number: 3,
      roman: "III",
      shortTitle: "Persatuan",
      bunyi: "Persatuan Indonesia",
      symbolName: "Pohon Beringin",
      color: "#2E7D52",
      colorSoft: "rgba(46, 125, 82, 0.14)",
      makna: "Pohon beringin yang besar dan berakar tunjang kuat menjadi tempat berteduh bagi seluruh rakyat Indonesia, sementara akar gantungnya yang menjulur ke segala arah melambangkan keragaman budaya dan suku bangsa yang tetap menyatu dalam satu naungan NKRI.",
      nilai: [
        { judul: "Cinta Tanah Air", desc: "Bangga terhadap identitas, budaya, dan produk karya anak bangsa." },
        { judul: "Bhinneka Tunggal Ika", desc: "Merawat keberagaman sebagai kekayaan, bukan sumber perpecahan." },
        { judul: "Rela Berkorban", desc: "Mendahulukan kepentingan bersama di atas kepentingan golongan." },
        { judul: "Kedaulatan Bangsa", desc: "Menjaga keutuhan wilayah dan persaudaraan nasional." }
      ],
      penerapan: {
        keluarga: "Mengenalkan bahasa daerah, lagu nasional, dan cerita budaya Nusantara kepada generasi muda serta menjaga kerukunan keluarga besar.",
        sekolah: "Bekerja sama dalam kelompok tanpa memilih-milih latar belakang daerah, serta aktif melestarikan seni dan budaya lokal.",
        masyarakat: "Menolak hoaks yang memecah belah SARA, mendukung UMKM dan karya lokal, serta berpartisipasi dalam kerja bakti lingkungan."
      }
    },
    {
      number: 4,
      roman: "IV",
      shortTitle: "Kerakyatan",
      bunyi: "Kerakyatan yang Dipimpin oleh Hikmat Kebijaksanaan dalam Permusyawaratan/Perwakilan",
      symbolName: "Kepala Banteng",
      color: "#D66C2C",
      colorSoft: "rgba(214, 108, 44, 0.14)",
      makna: "Banteng adalah hewan sosial yang gemar berkumpul dan kuat ketika bersatu. Hal ini mencerminkan prinsip demokrasi Pancasila: pengambilan keputusan melalui musyawarah untuk mufakat yang dilandasi akal sehat, hikmat kebijaksanaan, dan tanggung jawab moral.",
      nilai: [
        { judul: "Musyawarah Mufakat", desc: "Mengutamakan dialog dan konsensus daripada paksaan kehendak." },
        { judul: "Kebebasan Berpendapat", desc: "Menghargai suara setiap warga secara bertanggung jawab." },
        { judul: "Hikmat Kebijaksanaan", desc: "Keputusan diambil dengan akal sehat dan hati nurani." },
        { judul: "Akuntabilitas", desc: "Menerima dan melaksanakan hasil keputusan bersama dengan lapang dada." }
      ],
      penerapan: {
        keluarga: "Melibatkan anggota keluarga dalam berdiskusi menentukan rencana liburan, pembagian tugas rumah, atau keputusan penting bersama.",
        sekolah: "Memilih ketua kelas atau pengurus OSIS secara jujur dan demokratis, serta berani menyampaikan pendapat dengan santun saat diskusi.",
        masyarakat: "Mengikuti musyawarah warga (RT/RW), berpartisipasi aktif dalam pemilu secara cerdas, dan menghormati perbedaan pilihan politik."
      }
    },
    {
      number: 5,
      roman: "V",
      shortTitle: "Keadilan Sosial",
      bunyi: "Keadilan Sosial bagi Seluruh Rakyat Indonesia",
      symbolName: "Padi dan Kapas",
      color: "#B89550",
      colorSoft: "rgba(184, 149, 80, 0.16)",
      makna: "Padi melambangkan pangan dan kapas melambangkan sandang — dua kebutuhan dasar manusia. Keduanya menjadi simbol tujuan bernegara: mewujudkan kesejahteraan, pemerataan ekonomi, dan keadilan yang merata bagi seluruh rakyat Indonesia tanpa terkecuali.",
      nilai: [
        { judul: "Pemerataan Kesejahteraan", desc: "Menjamin akses yang adil terhadap pendidikan, kesehatan, dan peluang ekonomi." },
        { judul: "Keseimbangan Hak & Kewajiban", desc: "Tidak hanya menuntut hak, tetapi juga menunaikan tanggung jawab sosial." },
        { judul: "Etos Kerja & Gotong Royong", desc: "Menghargai kerja keras, karya orang lain, dan hidup tidak boros." },
        { judul: "Kepedulian Sosial", desc: "Berbagi dan memberdayakan kelompok yang rentan." }
      ],
      penerapan: {
        keluarga: "Membiasakan hidup hemat, tidak boros makanan maupun energi, serta menghargai pekerjaan siapa pun di rumah maupun lingkungan.",
        sekolah: "Mengantre dengan tertib, tidak menyontek (menjaga keadilan usaha), dan berbagi pengetahuan dengan teman yang tertinggal.",
        masyarakat: "Membayar pajak dengan jujur, mendukung program pemberdayaan ekonomi warga, serta menjaga fasilitas umum agar dapat dinikmati semua orang."
      }
    }
  ],

  timeline: [
    {
      id: "t1",
      date: "29 Mei 1945",
      phase: "Sidang Pertama BPUPKI",
      figure: "Mr. Mohammad Yamin",
      title: "Gagasan Awal Dasar Negara",
      summary: "Dalam sidang hari pertama Badan Penyelidik Usaha-Usaha Persiapan Kemerdekaan Indonesia (BPUPKI), Mr. Mohammad Yamin menyampaikan lima asas dasar negara Indonesia merdeka.",
      quote: "Peri Kebangsaan, Peri Kemanusiaan, Peri Ketuhanan, Peri Kerakyatan, dan Kesejahteraan Rakyat.",
      significance: "Menjadi pemantik diskursus intelektual dan kenegaraan pertama mengenai falsafah dasar Indonesia merdeka."
    },
    {
      id: "t2",
      date: "31 Mei 1945",
      phase: "Sidang Pertama BPUPKI",
      figure: "Prof. Dr. Soepomo",
      title: "Konsep Negara Integralistik",
      summary: "Prof. Dr. Soepomo menguraikan gagasan negara persatuan yang menyatukan seluruh golongan masyarakat tanpa memisahkan negara dan rakyatnya.",
      quote: "Negara hendaklah mengatasi segala golongan dan mempersatukan diri dengan seluruh lapisan rakyat.",
      significance: "Memperkaya fondasi pemikiran tentang persatuan, kekeluargaan, dan musyawarah dalam struktur negara Indonesia."
    },
    {
      id: "t3",
      date: "1 Juni 1945",
      phase: "Lahirnya Istilah Pancasila",
      figure: "Ir. Soekarno",
      title: "Pidato Bersejarah 'Pancasila'",
      summary: "Ir. Soekarno menyampaikan pidato tanpa teks yang merumuskan lima prinsip dasar negara dan untuk pertama kalinya menamainya 'Pancasila' (Lima Dasar).",
      quote: "Namanya bukan Panca Dharma, tetapi saya namakan ini dengan petunjuk seorang teman kita ahli bahasa: Pancasila.",
      significance: "Tanggal 1 Juni kini diperingati secara nasional sebagai Hari Lahir Pancasila."
    },
    {
      id: "t4",
      date: "22 Juni 1945",
      phase: "Panitia Sembilan",
      figure: "Panitia Sembilan BPUPKI",
      title: "Piagam Jakarta (Jakarta Charter)",
      summary: "Panitia Sembilan yang terdiri dari tokoh nasionalis dan tokoh Islam merumuskan kompromi luhur berupa naskah rancangan Pembukaan UUD yang dikenal sebagai Piagam Jakarta.",
      quote: "Rumusan lima sila disusun sebagai jembatan persatuan di tengah keragaman pandangan pendiri bangsa.",
      significance: "Menunjukkan kedewasaan berpolitik dan semangat musyawarah para pendiri bangsa demi kepentingan nasional."
    },
    {
      id: "t5",
      date: "18 Agustus 1945",
      phase: "Sidang Pertama PPKI",
      figure: "PPKI (Soekarno, Hatta & Anggota)",
      title: "Pengesahan Rumusan Final Pancasila",
      summary: "Sehari setelah Proklamasi Kemerdekaan, PPKI mengesahkan UUD 1945 beserta rumusan final Pancasila pada alinea keempat Pembukaan UUD 1945.",
      quote: "Ketuhanan Yang Maha Esa, Kemanusiaan yang adil dan beradab, Persatuan Indonesia, Kerakyatan..., Keadilan sosial...",
      significance: "Menetapkan rumusan resmi dan mengikat secara konstitusional hingga hari ini sebagai dasar negara Republik Indonesia."
    }
  ],

  quiz: [
    {
      question: "Pada tanggal berapa Ir. Soekarno pertama kali memperkenalkan nama 'Pancasila' dalam pidatonya di hadapan sidang BPUPKI?",
      options: [
        "29 Mei 1945",
        "1 Juni 1945",
        "22 Juni 1945",
        "18 Agustus 1945"
      ],
      correctIndex: 1,
      explanation: "Pada 1 Juni 1945, Ir. Soekarno berpidato di sidang BPUPKI dan memperkenalkan istilah 'Pancasila' sebagai dasar negara Indonesia merdeka."
    },
    {
      question: "Pada lambang Garuda Pancasila, jumlah bulu pada sayap (17), ekor (8), pangkal ekor (19), dan leher (45) melambangkan...",
      options: [
        "Jumlah provinsi awal Indonesia",
        "Jumlah anggota Panitia Sembilan",
        "Tanggal Proklamasi Kemerdekaan 17 Agustus 1945",
        "Jumlah suku bangsa di Nusantara"
      ],
      correctIndex: 2,
      explanation: "Rangkaian angka 17-8-19-45 pada bulu Garuda Pancasila melambangkan hari Proklamasi Kemerdekaan RI: 17 Agustus 1945."
    },
    {
      question: "Simbol Rantai Emas pada Sila Kedua memiliki dua bentuk mata rantai yang saling mengait, yaitu persegi dan lingkaran. Apa maknanya?",
      options: [
        "Kekuatan militer dan ekonomi bangsa",
        "Hubungan setara dan saling membutuhkan antara laki-laki dan perempuan",
        "Persatuan antara pemerintah pusat dan daerah",
        "Keseimbangan antara sandang dan pangan"
      ],
      correctIndex: 1,
      explanation: "Mata rantai persegi melambangkan laki-laki dan lingkaran melambangkan perempuan yang saling berkaitan erat dalam kemanusiaan yang adil dan beradab."
    },
    {
      question: "Ketika terjadi perbedaan pendapat dalam rapat warga RT, seluruh peserta mendengarkan argumen dengan tenang hingga tercapai mufakat tanpa paksaan. Sikap ini paling mencerminkan sila...",
      options: [
        "Sila Pertama",
        "Sila Kedua",
        "Sila Keempat",
        "Sila Kelima"
      ],
      correctIndex: 2,
      explanation: "Musyawarah untuk mencapai mufakat yang dipimpin oleh hikmat kebijaksanaan merupakan inti pengamalan Sila Keempat Pancasila."
    },
    {
      question: "Mengapa garis hitam tebal melintang digambarkan di tengah perisai Garuda Pancasila?",
      options: [
        "Melambangkan batas wilayah laut Indonesia",
        "Melambangkan garis khatulistiwa yang melintasi Indonesia",
        "Melambangkan ketegasan hukum nasional",
        "Sekadar pemisah estetika antara simbol atas dan bawah"
      ],
      correctIndex: 1,
      explanation: "Garis hitam tebal melintang tersebut melambangkan garis khatulistiwa (ekuator) yang melintasi wilayah geografis Indonesia."
    },
    {
      question: "Membeli dan bangga menggunakan karya UMKM lokal serta menolak hoaks yang memecah belah antarsuku di media sosial merupakan wujud nyata pengamalan...",
      options: [
        "Sila Ketiga — Persatuan Indonesia",
        "Sila Pertama — Ketuhanan Yang Maha Esa",
        "Sila Keempat — Kerakyatan",
        "Sila Kedua — Kemanusiaan"
      ],
      correctIndex: 0,
      explanation: "Cinta tanah air, bangga pada karya bangsa, dan menjaga kerukunan dari perpecahan SARA adalah pengamalan utama Sila Ketiga: Persatuan Indonesia."
    }
  ]
};
