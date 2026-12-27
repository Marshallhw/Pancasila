window.PANCASILA_DATA = {
  perisaiChallenges: {
    promiseSuggestions: [
      "Mendengarkan pendapat teman tanpa memotong pembicaraan.",
      "Menjaga ketenangan saat tetangga atau teman sedang beribadah.",
      "Membagi tugas kelompok sesuai kemampuan agar semua terbantu."
    ],
    challenges: [
      {
        sila: 1,
        roman: "I",
        type: "choice",
        title: "Ketuhanan Yang Maha Esa",
        symbolName: "Bintang di Tengah Perisai",
        positionLabel: "Tengah Perisai",
        prompt: "Saat istirahat di sekolah, temanmu yang berbeda agama sedang beribadah dengan khusyuk di ruang ibadah. Sikap mana yang paling mencerminkan Sila Pertama?",
        options: [
          {
            id: "s1-a",
            text: "Menjaga suara tetap pelan di sekitar ruang ibadah agar teman bisa beribadah dengan tenang.",
            isCorrect: true,
            feedback: "Tepat sekali. Memberi ruang yang tenang dan aman bagi orang lain untuk beribadah adalah wujud nyata menghormati kebebasan beragama."
          },
          {
            id: "s1-b",
            text: "Mengajak teman-teman lain bercanda keras di depan pintu karena menganggap ini waktu istirahat bebas.",
            isCorrect: false,
            feedback: "Waktu istirahat memang untuk bersantai, tetapi suara keras di dekat ruang ibadah bisa mengganggu kekhusyukan teman. Yuk, coba pilih sikap yang lebih saling menghargai."
          },
          {
            id: "s1-c",
            text: "Menjauhi teman tersebut setelah beribadah karena merasa keyakinan kalian berbeda.",
            isCorrect: false,
            feedback: "Perbedaan keyakinan bukan alasan untuk menjauh. Justru Sila Pertama mengajak kita berteman akrab sambil tetap menghormati keyakinan masing-masing. Silakan coba lagi."
          }
        ]
      },
      {
        sila: 2,
        roman: "II",
        type: "chain",
        title: "Kemanusiaan yang Adil dan Beradab",
        symbolName: "Rantai di Kanan Bawah",
        positionLabel: "Kanan Bawah Perisai",
        prompt: "Rantai pada Sila Kedua melambangkan manusia yang saling terhubung dan tolong-menolong. Pilih tindakan yang tepat untuk menyambungkan 3 mata rantai yang masih terputus.",
        steps: [
          {
            id: "chain-1",
            situation: "1. Di koridor, buku milik seorang adik kelas terjatuh dan berantakan.",
            choices: [
              {
                text: "Ikut membungkuk membantu merapikan bukunya.",
                isCorrect: true,
                feedback: "Mata rantai pertama tersambung! Bantuan kecil membuat orang lain merasa dihargai."
              },
              {
                text: "Melewatinya saja karena bukan urusan kelas kita.",
                isCorrect: false,
                feedback: "Melewati orang yang kesulitan memang cepat, tapi kaitan kepedulian jadi terlewat. Coba pilih tindakan yang membantu."
              }
            ]
          },
          {
            id: "chain-2",
            situation: "2. Di grup pesan kelas, ada teman yang diejek karena salah menjawab soal.",
            choices: [
              {
                text: "Menenangkan suasana dan mengajak teman-teman belajar bersama tanpa mengejek.",
                isCorrect: true,
                feedback: "Mata rantai kedua tersambung! Menjaga perasaan sesama berarti menjaga martabat manusia."
              },
              {
                text: "Ikut mengirim stiker tertawa supaya dianggap seru oleh teman lain.",
                isCorrect: false,
                feedback: "Ikut menertawakan bisa melukai hati teman dan membuat ia takut mencoba lagi. Mari sambungkan rantai dengan empati."
              }
            ]
          },
          {
            id: "chain-3",
            situation: "3. Tetangga lanjut usia tampak kesulitan membawa dua kantong belanjaan.",
            choices: [
              {
                text: "Menawarkan bantuan membawakan salah satu kantong hingga ke depan rumahnya.",
                isCorrect: true,
                feedback: "Semua mata rantai tersambung! Saling menolong lintas usia memperkuat ikatan kemanusiaan."
              },
              {
                text: "Hanya melihat dari jauh dan menunggu anggota keluarganya datang.",
                isCorrect: false,
                feedback: "Menunggu kadang membuat lansia kelelahan lebih lama. Uluran tangan langsung jauh lebih meringankan. Coba pilih lagi."
              }
            ]
          }
        ]
      },
      {
        sila: 3,
        roman: "III",
        type: "roots",
        title: "Persatuan Indonesia",
        symbolName: "Pohon Beringin di Kanan Atas",
        positionLabel: "Kanan Atas Perisai",
        prompt: "Pohon beringin kokoh karena akarnya menancap dan menyatu dari banyak sisi. Pilih atau satukan 3 sikap keberagaman daerah untuk menumbuhkan akar persatuan (hindari sikap yang memecah belah).",
        items: [
          {
            id: "root-1",
            label: "Menggunakan bahasa Indonesia bersama saat berkumpul, sambil menghargai logat daerah teman.",
            isUnifying: true,
            feedback: "Akar pertama tumbuh! Bahasa persatuan menjembatani tanpa menghapus identitas daerah."
          },
          {
            id: "root-2",
            label: "Merasa adat dan daerah sendiri paling unggul dibanding daerah lain.",
            isUnifying: false,
            feedback: "Rasa bangga pada daerah sendiri itu baik, tetapi merasa paling unggul dapat menjauhkan kita dari teman daerah lain. Pilih sikap yang menyatukan."
          },
          {
            id: "root-3",
            label: "Saling berbagi cerita makanan khas dan tarian tradisional saat acara sekolah.",
            isUnifying: true,
            feedback: "Akar kedua tumbuh! Mengenali budaya saudara sebangsa menumbuhkan rasa saling memiliki."
          },
          {
            id: "root-4",
            label: "Bekerja sama dalam kerja bakti kampung meski warga berasal dari suku yang berbeda.",
            isUnifying: true,
            feedback: "Akar beringin kokoh! Gotong royong lintas latar belakang menjaga persatuan tetap hidup."
          }
        ]
      },
      {
        sila: 4,
        roman: "IV",
        type: "deliberation",
        title: "Kerakyatan yang Dipimpin oleh Hikmat Kebijaksanaan dalam Permusyawaratan/Perwakilan",
        symbolName: "Kepala Banteng di Kiri Atas",
        positionLabel: "Kiri Atas Perisai",
        prompt: "Simulasi Musyawarah Kelas: Kelasmu akan mengadakan kegiatan akhir semester dengan dana terbatas. Dengarkan suara teman-temanmu terlebih dahulu, lalu pilih cara mengambil keputusan.",
        voices: [
          {
            id: "v-raka",
            speaker: "Raka",
            role: "Penggemar Olahraga",
            opinion: "Aku usul lomba futsal antarkelas biar seru dan semua anak bergerak aktif."
          },
          {
            id: "v-sari",
            speaker: "Sari",
            role: "Anggota Seni Budaya",
            opinion: "Aku ingin panggung pentas seni daerah, karena banyak teman yang berlatih tari dan musik."
          },
          {
            id: "v-budi",
            speaker: "Budi",
            role: "Relawan Sosial",
            opinion: "Bagaimana kalau ada bakti sosial ke panti asuhan? Biar acara kita juga bermanfaat untuk sekitar."
          }
        ],
        decisions: [
          {
            id: "dec-force",
            label: "Memaksakan Kehendak",
            text: "Saya ketua kelas. Kita pilih futsal saja dan tidak perlu mendengarkan usul lain.",
            isMufakat: false,
            consequence: "Akibatnya: Sari, Budi, dan teman-teman yang tidak ikut futsal merasa suaranya diabaikan. Persiapan acara jadi sepi karena sebagian kelas enggan terlibat.",
            feedback: "Memutuskan sepihak memang terlihat cepat, tetapi mencederai rasa kebersamaan. Dengarkan semua pendapat lalu cari jalan tengah."
          },
          {
            id: "dec-ignore",
            label: "Mengabaikan Minoritas",
            text: "Langsung voting cepat sekarang; yang kalah harus menerima tanpa penyesuaian apa pun.",
            isMufakat: false,
            consequence: "Akibatnya: Kelompok yang kalah merasa tidak terwakili dan hanya menjadi penonton saat hari acara tiba.",
            feedback: "Pemungutan suara kadang diperlukan jika buntu, namun musyawarah Pancasila mengutamakan pencarian titik temu agar semua pihak merasa memiliki keputusan."
          },
          {
            id: "dec-mufakat",
            label: "Cari Mufakat Bersama",
            text: "Kita gelar Festival Olahraga & Seni Sederhana di sekolah sambil membuka kotak donasi untuk bakti sosial bersama.",
            isMufakat: true,
            consequence: "Hasilnya: Raka, Sari, dan Budi tersenyum lega. Seluruh kelas bersemangat membagi peran karena usul masing-masing terakomodasi.",
            feedback: "Mufakat tercapai! Inilah semangat Sila Keempat: keputusan bijaksana lahir dari kesediaan mendengar dan merangkul."
          }
        ]
      },
      {
        sila: 5,
        roman: "V",
        type: "distribution",
        title: "Keadilan Sosial bagi Seluruh Rakyat Indonesia",
        symbolName: "Padi dan Kapas di Kiri Bawah",
        positionLabel: "Kiri Bawah Perisai",
        prompt: "Kamu memiliki 3 kantong Padi (pangan) dan 3 gulung Kapas (sandang). Bagikan bantuan kepada 3 warga sesuai kebutuhan masing-masing. Di sini kamu bisa melihat bahwa adil tidak selalu berarti sama rata.",
        totalPadi: 3,
        totalKapas: 3,
        citizens: [
          {
            id: "w-sari",
            name: "Ibu Sari (Lansia)",
            needDesc: "Pakaian masih cukup, tetapi persediaan beras di rumah habis.",
            needHint: "Butuh 2 Padi, 0 Kapas",
            targetPadi: 2,
            targetKapas: 0
          },
          {
            id: "w-dito",
            name: "Dito (Pelajar Terdampak Banjir)",
            needDesc: "Dapur umum sudah memenuhi makanannya, tetapi seragam dan selimutnya hanyut.",
            needHint: "Butuh 0 Padi, 2 Kapas",
            targetPadi: 0,
            targetKapas: 2
          },
          {
            id: "w-harun",
            name: "Pak Harun (Keluarga Pekerja Harian)",
            needDesc: "Membutuhkan tambahan beras sekaligus pakaian hangat untuk anaknya.",
            needHint: "Butuh 1 Padi, 1 Kapas",
            targetPadi: 1,
            targetKapas: 1
          }
        ],
        equalFeedback: "Kamu membagikan sama rata (masing-masing 1 Padi dan 1 Kapas). Akibatnya, Ibu Sari masih kekurangan beras sementara kapasnya berlebih, dan Dito masih kekurangan selimut. Keadilan sosial berarti memenuhi kebutuhan secara proporsional, bukan sekadar membagi sama rata.",
        mismatchFeedback: "Jumlah bantuan belum sesuai dengan kondisi tiap warga. Coba perhatikan kembali siapa yang paling membutuhkan pangan (Padi) dan siapa yang paling membutuhkan sandang (Kapas).",
        successFeedback: "Pembagian tepat sasaran! Ibu Sari cukup pangan, Dito mendapat sandang hangat, dan keluarga Pak Harun terbantu keduanya. Itulah makna adil yang memperhatikan kebutuhan nyata."
      }
    ]
  },

  garudaHotspots: [
    {
      id: "sayap",
      label: "17 Helai Sayap",
      badge: "Tanggal 17",
      title: "Sayap Garuda — 17 Helai Bulu",
      summary: "Masing-masing sayap kanan dan kiri Garuda memiliki 17 helai bulu yang melambangkan tanggal 17 Proklamasi Kemerdekaan Indonesia.",
      detail: "Sayap yang mengembang gagah mencerminkan kesiapan bangsa Indonesia untuk melangkah maju, dinamis, dan berdaulat tanpa melupakan akar kemerdekaannya.",
      coords: { x: 18, y: 36 }
    },
    {
      id: "leher",
      label: "45 Helai Leher",
      badge: "Tahun '45",
      title: "Leher Garuda — 45 Helai Bulu",
      summary: "Sebanyak 45 helai bulu di leher melambangkan dua angka terakhir tahun kemerdekaan Republik Indonesia, yaitu 1945.",
      detail: "Bersama 19 helai bulu di pangkal ekor (bawah perisai), rangkaian angka 17-8-19-45 mengabadikan tanggal bersejarah 17 Agustus 1945 langsung pada lambang negara.",
      coords: { x: 50, y: 24 }
    },
    {
      id: "perisai",
      label: "Perisai & Khatulistiwa",
      badge: "5 Sila",
      title: "Perisai Lima Sila & Garis Khatulistiwa",
      summary: "Perisai di dada Garuda melambangkan perjuangan dan perlindungan diri bangsa, memuat lima simbol sila Pancasila.",
      detail: "Garis hitam tebal melintang di tengah perisai melambangkan garis khatulistiwa yang melintasi Indonesia. Susunan simbolnya dari sudut pandang pembaca: Bintang di tengah, Banteng kiri atas, Beringin kanan atas, Padi-Kapas kiri bawah, dan Rantai kanan bawah.",
      coords: { x: 50, y: 47 }
    },
    {
      id: "pangkal-ekor",
      label: "19 Helai Pangkal Ekor",
      badge: "Tahun 19..",
      title: "Pangkal Ekor — 19 Helai Bulu",
      summary: "Di bawah perisai terdapat 19 helai bulu yang melambangkan dua angka awal tahun kemerdekaan, 1945.",
      detail: "Simetri jumlah bulu pada Garuda dirancang secara cermat oleh Sultan Hamid II dan disempurnakan bersama Presiden Soekarno agar setiap bagiannya bermakna sejarah.",
      coords: { x: 50, y: 66 }
    },
    {
      id: "ekor",
      label: "8 Helai Ekor",
      badge: "Bulan ke-8",
      title: "Ekor Garuda — 8 Helai Bulu",
      summary: "Delapan helai bulu pada ekor melambangkan bulan Agustus (bulan ke-8) saat Indonesia memproklamasikan kemerdekaannya.",
      detail: "Posisi ekor sebagai penyeimbang melambangkan kesinambungan antara sejarah kemerdekaan dan langkah bangsa menuju masa depan.",
      coords: { x: 50, y: 86 }
    },
    {
      id: "pita",
      label: "Pita Bhinneka Tunggal Ika",
      badge: "Semboyan",
      title: "Pita Putih — Bhinneka Tunggal Ika",
      summary: "Cengkeraman erat kaki Garuda pada pita bertuliskan 'Bhinneka Tunggal Ika' berarti berbeda-beda tetapi tetap satu jua.",
      detail: "Diambil dari Kitab Sutasoma karya Mpu Tantular pada masa Majapahit, semboyan ini menegaskan bahwa keragaman suku, agama, bahasa, dan budaya adalah kekuatan pemersatu bangsa.",
      coords: { x: 80, y: 78 }
    }
  ],

  sila: [
    {
      number: 1,
      roman: "I",
      shortTitle: "Ketuhanan",
      bunyi: "Ketuhanan Yang Maha Esa",
      symbolName: "Bintang Emas Bersudut Lima",
      makna: "Bangsa Indonesia mengakui adanya Tuhan Yang Maha Esa sebagai sumber nilai moral dan etika bernegara. Negara menjamin kebebasan setiap warga negara untuk memeluk agama dan beribadah menurut keyakinannya masing-masing tanpa paksaan.",
      nilai: [
        { judul: "Kejujuran & Moral", desc: "Menjadikan nilai ketuhanan sebagai pegangan hati nurani dalam bertindak." },
        { judul: "Toleransi Antarumat", desc: "Menghormati kebebasan beribadah dan keyakinan orang lain." },
        { judul: "Tanpa Pemaksaan", desc: "Tidak memaksakan suatu agama atau kepercayaan kepada sesama." },
        { judul: "Kerukunan Hidup", desc: "Membangun kerja sama lintas iman demi kebaikan bersama." }
      ],
      penerapan: {
        keluarga: "Membiasakan berdoa, menanamkan kejujuran sejak kecil, dan mengajarkan rasa hormat terhadap tetangga yang berbeda keyakinan.",
        sekolah: "Menghargai teman yang sedang beribadah, menjaga ketenangan saat hari besar keagamaan, dan menolak ejekan berbasis agama.",
        masyarakat: "Menjaga keamanan lingkungan saat perayaan hari raya dan bergotong royong tanpa memandang latar belakang iman."
      }
    },
    {
      number: 2,
      roman: "II",
      shortTitle: "Kemanusiaan",
      bunyi: "Kemanusiaan yang Adil dan Beradab",
      symbolName: "Rantai Baja Emas",
      makna: "Setiap manusia memiliki harkat, martabat, hak, dan kewajiban yang setara. Mata rantai berbentuk persegi (laki-laki) dan lingkaran (perempuan) yang saling mengait melambangkan hubungan kemanusiaan yang saling membutuhkan, adil, dan beradab.",
      nilai: [
        { judul: "Kesetaraan Martabat", desc: "Mengakui setiap individu setara tanpa memandang latar belakang." },
        { judul: "Empati & Solidaritas", desc: "Peka terhadap kesulitan sesama dan bersedia membantu." },
        { judul: "Penghormatan HAM", desc: "Menjunjung tinggi keadilan serta menolak kekerasan dan perundungan." },
        { judul: "Keberadaban", desc: "Mengutamakan adab, sopan santun, dan etika dalam berbicara." }
      ],
      penerapan: {
        keluarga: "Memperlakukan semua anggota keluarga dengan kasih sayang, mendengar suara anak maupun orang tua, tanpa kekerasan.",
        sekolah: "Menjaga kelas tetap aman dari perundungan, membantu teman yang kesulitan memahami pelajaran, dan bersikap santun.",
        masyarakat: "Membantu korban bencana, menjaga etika berkomentar di ruang digital, serta menghormati hak penyandang disabilitas."
      }
    },
    {
      number: 3,
      roman: "III",
      shortTitle: "Persatuan",
      bunyi: "Persatuan Indonesia",
      symbolName: "Pohon Beringin",
      makna: "Pohon beringin berakar tunjang kuat menjadi tempat berteduh bagi seluruh rakyat Indonesia, sedangkan akar gantungnya yang menjalar ke berbagai arah melambangkan keragaman budaya dan suku bangsa yang tetap menyatu dalam satu naungan Indonesia.",
      nilai: [
        { judul: "Cinta Tanah Air", desc: "Bangga terhadap budaya, bahasa, dan karya anak bangsa." },
        { judul: "Bhinneka Tunggal Ika", desc: "Merawat keberagaman sebagai kekayaan bersama." },
        { judul: "Kepentingan Bersama", desc: "Mendahulukan keutuhan bangsa di atas kepentingan kelompok." },
        { judul: "Persaudaraan Nasional", desc: "Menjaga keutuhan wilayah dan kerukunan antardaerah." }
      ],
      penerapan: {
        keluarga: "Mengenalkan bahasa daerah, lagu nasional, dan cerita budaya Nusantara kepada anak-anak sejak dini.",
        sekolah: "Bekerja sama dalam kelompok tanpa membeda-bedakan asal daerah serta ikut melestarikan kesenian daerah.",
        masyarakat: "Menolak kabar bohong yang memecah belah antarsuku, mendukung usaha lokal, dan aktif dalam kerja bakti."
      }
    },
    {
      number: 4,
      roman: "IV",
      shortTitle: "Kerakyatan",
      bunyi: "Kerakyatan yang Dipimpin oleh Hikmat Kebijaksanaan dalam Permusyawaratan/Perwakilan",
      symbolName: "Kepala Banteng",
      makna: "Banteng dikenal sebagai hewan sosial yang kuat saat berkumpul bersama. Hal ini mencerminkan demokrasi Pancasila: mengambil keputusan melalui musyawarah untuk mufakat dengan akal sehat, hikmat kebijaksanaan, dan tanggung jawab bersama.",
      nilai: [
        { judul: "Musyawarah Mufakat", desc: "Mengutamakan dialog dan titik temu daripada paksaan kehendak." },
        { judul: "Kebebasan Berpendapat", desc: "Menghargai suara setiap warga secara bertanggung jawab." },
        { judul: "Hikmat Kebijaksanaan", desc: "Menimbang keputusan dengan akal sehat dan hati nurani." },
        { judul: "Tanggung Jawab Bersama", desc: "Melaksanakan hasil kesepakatan bersama dengan lapang dada." }
      ],
      penerapan: {
        keluarga: "Berdiskusi bersama anggota keluarga saat membagi pekerjaan rumah atau menentukan rencana keluarga.",
        sekolah: "Memilih ketua kelas secara jujur, mendengarkan usul teman, dan menyampaikan pendapat dengan sopan.",
        masyarakat: "Mengikuti musyawarah warga (RT/RW), menggunakan hak pilih secara sadar, dan menghormati perbedaan pilihan."
      }
    },
    {
      number: 5,
      roman: "V",
      shortTitle: "Keadilan Sosial",
      bunyi: "Keadilan Sosial bagi Seluruh Rakyat Indonesia",
      symbolName: "Padi dan Kapas",
      makna: "Padi melambangkan pangan dan kapas melambangkan sandang — dua kebutuhan dasar manusia. Keduanya melambangkan tujuan negara untuk mewujudkan kesejahteraan dan keadilan yang merata bagi seluruh rakyat Indonesia.",
      nilai: [
        { judul: "Pemerataan Kesejahteraan", desc: "Membuka akses yang adil terhadap pendidikan, kesehatan, dan penghidupan." },
        { judul: "Hak & Kewajiban Seimbang", desc: "Menunaikan tanggung jawab sosial seimbang dengan hak yang diterima." },
        { judul: "Menghargai Kerja Keras", desc: "Hidup sederhana, tidak boros, dan menghormati hasil kerja orang lain." },
        { judul: "Keadilan Proporsional", desc: "Memberi dukungan sesuai kebutuhan agar kelompok rentan tidak tertinggal." }
      ],
      penerapan: {
        keluarga: "Membiasakan hidup hemat, tidak membuang makanan, dan menghargai setiap pekerjaan di rumah.",
        sekolah: "Mengantre dengan tertib, bekerja jujur saat ujian, dan berbagi catatan belajar dengan teman yang membutuhkan.",
        masyarakat: "Menjaga fasilitas umum bersama, taat membayar pajak, dan mendukung pemberdayaan warga yang kurang mampu."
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
      significance: "Menjadi pembuka perbincangan resmi para pendiri bangsa mengenai falsafah dasar Indonesia merdeka."
    },
    {
      id: "t2",
      date: "31 Mei 1945",
      phase: "Sidang Pertama BPUPKI",
      figure: "Prof. Dr. Soepomo",
      title: "Konsep Negara Persatuan",
      summary: "Prof. Dr. Soepomo menguraikan gagasan negara yang menyatukan seluruh golongan masyarakat tanpa memisahkan negara dan rakyatnya.",
      quote: "Negara hendaklah mengatasi segala golongan dan mempersatukan diri dengan seluruh lapisan rakyat.",
      significance: "Memperkuat pemikiran tentang persatuan, kekeluargaan, dan musyawarah dalam kehidupan bernegara."
    },
    {
      id: "t3",
      date: "1 Juni 1945",
      phase: "Lahirnya Istilah Pancasila",
      figure: "Ir. Soekarno",
      title: "Pidato Bersejarah 'Pancasila'",
      summary: "Ir. Soekarno menyampaikan pidato yang merumuskan lima prinsip dasar negara dan untuk pertama kalinya menamainya 'Pancasila' (Lima Dasar).",
      quote: "Namanya bukan Panca Dharma, tetapi saya namakan ini dengan petunjuk seorang teman kita ahli bahasa: Pancasila.",
      significance: "Tanggal 1 Juni diperingati secara nasional sebagai Hari Lahir Pancasila."
    },
    {
      id: "t4",
      date: "22 Juni 1945",
      phase: "Panitia Sembilan",
      figure: "Panitia Sembilan BPUPKI",
      title: "Piagam Jakarta (Jakarta Charter)",
      summary: "Panitia Sembilan yang terdiri dari tokoh nasionalis dan tokoh Islam merumuskan kompromi luhur berupa naskah rancangan Pembukaan UUD yang dikenal sebagai Piagam Jakarta.",
      quote: "Rumusan lima sila disusun sebagai jembatan persatuan di tengah keragaman pandangan pendiri bangsa.",
      significance: "Menunjukkan sikap saling mendengar dan musyawarah para pendiri bangsa demi kepentingan bersama."
    },
    {
      id: "t5",
      date: "18 Agustus 1945",
      phase: "Sidang Pertama PPKI",
      figure: "PPKI (Soekarno, Hatta & Anggota)",
      title: "Pengesahan Rumusan Final Pancasila",
      summary: "Sehari setelah Proklamasi Kemerdekaan, PPKI mengesahkan UUD 1945 beserta rumusan final Pancasila pada alinea keempat Pembukaan UUD 1945.",
      quote: "Ketuhanan Yang Maha Esa, Kemanusiaan yang adil dan beradab, Persatuan Indonesia, Kerakyatan..., Keadilan sosial...",
      significance: "Menetapkan rumusan resmi Pancasila yang berlaku secara konstitusional hingga hari ini."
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
      question: "Pada Perisai Garuda Pancasila (dilihat dari pengunjung), di mana letak simbol Kepala Banteng dan Pohon Beringin?",
      options: [
        "Kepala Banteng di kiri atas, Pohon Beringin di kanan atas",
        "Kepala Banteng di kanan atas, Pohon Beringin di kiri atas",
        "Keduanya berada di bagian bawah perisai",
        "Kepala Banteng di tengah, Pohon Beringin di kanan bawah"
      ],
      correctIndex: 0,
      explanation: "Dilihat dari pengamat: Bintang di tengah, Kepala Banteng di kiri atas, Pohon Beringin di kanan atas, Padi dan Kapas di kiri bawah, serta Rantai di kanan bawah."
    },
    {
      question: "Mengapa pembagian bantuan pada Sila Kelima tidak selalu disamakan jumlahnya untuk setiap orang?",
      options: [
        "Karena stok bantuan memang selalu terbatas untuk sebagian warga saja",
        "Karena keadilan berarti memenuhi kebutuhan secara tepat dan proporsional",
        "Karena hanya warga tertentu yang boleh menerima bantuan",
        "Agar proses pembagian selesai lebih cepat"
      ],
      correctIndex: 1,
      explanation: "Adil tidak selalu sama rata: setiap orang memiliki kondisi dan kebutuhan berbeda sehingga perlakuan adil mempertimbangkan kebutuhan nyata."
    }
  ]
};
