/**
 * Data edukasi terstruktur untuk Website Interaktif Pancasila.
 * Seluruh konten tantangan "Bangun Perisai Pancasila", Garuda, Lima Sila,
 * Linimasa Sejarah, dan Kuis disimpan di sini agar mudah dipelihara.
 */

window.PANCASILA_DATA = {
  simulasiBhinneka: {
    presets: [
      {
        id: "preset-bias-kecil",
        label: "1. Bias Kecil (50%)",
        threshold: 50,
        sharedSpace: false,
        insight: "Setiap warga sebenarnya tidak membenci kelompok lain; mereka hanya ingin minimal 50% tetangganya sekelompok. Jalankan simulasi dan lihat bagaimana preferensi kecil ini tanpa sadar membelah kampung!"
      },
      {
        id: "preset-ekstrem",
        label: "2. Kelompok Tertutup (75%)",
        threshold: 75,
        sharedSpace: false,
        insight: "Ketika warga hanya nyaman jika mayoritas mutlak lingkungannya sama, kampung cepat terpolarisasi menjadi blok-blok terpisah dan warga yang tersisa terus berpindah."
      },
      {
        id: "preset-bhinneka",
        label: "3. Ruang Bersama Bhinneka",
        threshold: 30,
        sharedSpace: true,
        insight: "Dengan keterbukaan bertetangga (ambang 30%) dan hadirnya Ruang Musyawarah & Gotong Royong (Sila 3 & 4), warga tetap nyaman hidup berdampingan tanpa membentuk sekat eksklusif."
      }
    ]
  },

  moralCompass: {
    tensions: [
      {
        id: "t-ketuhanan",
        silaLabel: "Ketegangan I · Ketuhanan & Ruang Bersama",
        question: "Ketika keyakinan pribadi berhadapan dengan kenyamanan ruang publik yang majemuk, mana yang lebih kamu dahulukan?",
        leftPole: "Keteguhan Prinsip Batin",
        rightPole: "Keluwesan Harmoni Sosial",
        axis: "x",
        weight: 1,
        scaleLabels: ["Sangat Prinsip", "Prinsip", "Seimbang", "Harmoni", "Sangat Harmoni"]
      },
      {
        id: "t-kemanusiaan",
        silaLabel: "Ketegangan II · Aturan Baku vs Empati Khusus",
        question: "Saat aturan resmi terasa kaku bagi seseorang yang sedang dalam kondisi darurat, bagaimana sikapmu?",
        leftPole: "Kesamaan Aturan Baku",
        rightPole: "Kelenturan Empati Manusia",
        axis: "y",
        weight: 1,
        scaleLabels: ["Sangat Aturan", "Aturan", "Seimbang", "Empati", "Sangat Empati"]
      },
      {
        id: "t-persatuan",
        silaLabel: "Ketegangan III · Kejujuran Kritis vs Kerukunan",
        question: "Jika melihat ketidakadilan kecil di kelompok sendiri, apakah kamu memilih menjaga suasana atau mengkritik terbuka?",
        leftPole: "Kejujuran Kritis Terbuka",
        rightPole: "Menjaga Kerukunan Kelompok",
        axis: "x",
        weight: 1,
        scaleLabels: ["Sangat Kritis", "Kritis", "Seimbang", "Rukun", "Sangat Rukun"]
      },
      {
        id: "t-kerakyatan",
        silaLabel: "Ketegangan IV · Ketegasan Cepat vs Musyawarah Panjang",
        question: "Dalam situasi mendesak dengan banyak suara berbeda, cara mana yang paling mencerminkan tanggung jawab?",
        leftPole: "Keputusan Cepat & Tegas",
        rightPole: "Kesabaran Musyawarah Inklusif",
        axis: "y",
        weight: 1,
        scaleLabels: ["Sangat Tegas", "Tegas", "Seimbang", "Inklusif", "Sangat Inklusif"]
      }
    ],
    archetypes: {
      balanced: {
        title: "Penyeimbang Kontekstual Pancasila",
        orientasi: "Pusat Keseimbangan · Menimbang Konteks",
        strength: "Kamu tidak terpaku pada satu kutub secara kaku. Kamu mampu membaca situasi: kapan harus tegas menjaga prinsip, dan kapan harus melentur demi martabat manusia.",
        blindSpot: "Terlalu sering berada di tengah terkadang membuat orang di sekitarmu bingung membaca sikap utamamu saat krisis menuntut keberpihakan jelas.",
        balancer: "Sila 1 & Sila 4 — Gunakan kejujuran nurani dan musyawarah terbuka agar sikap tengahmu bukan sekadar menghindari konflik, melainkan solusi nyata.",
        thinkerQuote: "\"Negara Indonesia bukan satu negara untuk satu orang atau satu golongan, tetapi semua buat semua.\" — Ir. Soekarno (1 Juni 1945)"
      },
      topLeft: {
        title: "Penjaga Prinsip & Integritas",
        orientasi: "Kutub Prinsip Kritis · Ketertiban Aturan",
        strength: "Kamu berdiri teguh pada kejujuran, kejelasan hukum, dan keberanian mengkritik penyimpangan meski tidak populer. Cocok menjadi penjaga standar etika.",
        blindSpot: "Ketegasan tanpa kelenturan berisiko terasa dingin bagi kelompok rentan yang membutuhkan pengecualian manusiawi.",
        balancer: "Sila 2 (Kemanusiaan) — Ingat bahwa aturan dibuat untuk melindungi martabat manusia, bukan sebaliknya.",
        thinkerQuote: "\"Kurang cerdas dapat diperbaiki dengan belajar, kurang cakap dapat dihilangkan dengan pengalaman. Namun tidak jujur itu sulit diperbaiki.\" — Drs. Mohammad Hatta"
      },
      topRight: {
        title: "Penjaga Harmoni & Keteraturan",
        orientasi: "Kutub Harmoni Sosial · Ketertiban Bersama",
        strength: "Kamu piawai meredam gesekan, menjaga tata krama publik, dan memastikan kebersamaan lintas perbedaan tetap berlangsung tertib.",
        blindSpot: "Keinginan menjaga suasana tetap tenang dan teratur bisa membuat masalah yang pelik tertunda penyelesaiannya atau suara kecil terlewat.",
        balancer: "Sila 4 (Kerakyatan) — Berikan ruang bagi suara minoritas untuk berbicara jujur sebelum kesepakatan ditutup.",
        thinkerQuote: "\"Persatuan tidak berarti menyeragamkan perbedaan, melainkan menenunnya agar tidak saling merobek.\" — Refleksi Bhinneka Tunggal Ika"
      },
      bottomLeft: {
        title: "Pembela Keadilan yang Kritis",
        orientasi: "Kutub Kejujuran Kritis · Empati & Inklusi",
        strength: "Kamu peka melihat ketimpangan dan berani bersuara membela pihak yang lemah. Kamu menolak ketidakadilan meski harus berbeda pendapat dengan mayoritas.",
        blindSpot: "Kritik yang terlalu tajam tanpa merangkul pihak lain dapat memicu perpecahan kubu sehingga tujuan perbaikan sulit tercapai bersama.",
        balancer: "Sila 3 (Persatuan) — Sampaikan kebenaran dengan cara yang tetap membuka jembatan kerja sama.",
        thinkerQuote: "\"Kemerdekaan dan keadilan sejati hanya bertahan bila warga berani bersuara demi sesamanya.\" — Semangat Sila II & V"
      },
      bottomRight: {
        title: "Perawat Empati & Musyawarah",
        orientasi: "Kutub Harmoni Sosial · Empati & Inklusi",
        strength: "Kamu mendahulukan keselamatan batin orang lain, sabar mendengar semua pihak, dan mencari jalan keluar yang tidak meninggalkan siapa pun di belakang.",
        blindSpot: "Terlalu sabar mengakomodasi semua orang bisa membuat keputusan berjalan lambat atau mengaburkan batas ketika ada pelanggaran serius.",
        balancer: "Sila 1 & Sila 5 — Tetapkan batas moral yang tegas agar kebaikan hatimu tidak dimanfaatkan untuk membiarkan ketidakadilan.",
        thinkerQuote: "\"Ing ngarsa sung tuladha, ing madya mangun karsa, tut wuri handayani.\" — Ki Hadjar Dewantara"
      }
    }
  },

  dilemmaScenarios: [
    {
      id: "dilema-taman",
      tabLabel: "Dilema 1 · Ruang Publik",
      title: "Penataan Lahan Warga: Taman Kota vs Lapak Pedagang",
      role: "Peranmu: Ketua Panitia Penataan Lingkungan",
      intro: "Kampungmu mendapat dana perbaikan lingkungan. Lahan kosong di pinggir jalan kini dipakai 6 pedagang kecil mencari nafkah, tetapi sebagian warga ingin lahan itu diubah total menjadi taman bermain.",
      stages: [
        {
          babak: "Babak 1 dari 3 · Pengaduan Awal",
          situation: "Sebagian warga mendesak agar lapak pedagang langsung dibongkar minggu ini supaya pembangunan taman cepat dimulai. Bagaimana langkah pertamamu?",
          choices: [
            {
              label: "Buka Forum Dengar Pendapat",
              text: "Mengundang perwakilan warga, pedagang kecil, dan tokoh RT untuk duduk bersama sebelum mengambil keputusan.",
              delta: [5, 10, 10, 15, 5],
              impact: "Kerakyatan (+15) dan Kemanusiaan (+10) menguat karena seluruh pihak merasa dihargai martabatnya dan dilibatkan sejak awal.",
              hiddenRipple: "Warga dan pedagang yang ikut merancang solusi jauh lebih bersedia menjaga taman setelah selesai dibangun.",
              reflection: "Mengapa proses mendengar sebelum memutuskan sering memakan waktu lebih lama, namun menghemat konflik di masa depan?"
            },
            {
              label: "Langsung Jalankan Usulan Mayoritas",
              text: "Mengikuti petisi warga terbanyak agar proyek cepat berjalan tanpa menunda anggaran.",
              delta: [0, -15, -10, -15, -20],
              impact: "Proyek memang cepat dimulai, tetapi Keadilan Sosial (-20) dan Kerakyatan (-15) merosot karena nasib penghidupan 6 keluarga terabaikan.",
              hiddenRipple: "Sebulan kemudian, muncul rasa tidak percaya pada pengurus lingkungan dan sebagian pedagang kehilangan mata pencaharian.",
              reflection: "Apakah suara terbanyak otomatis benar jika keputusan itu menutup sumber nafkah warga yang paling rentan?"
            },
            {
              label: "Tunda Proyek Tanpa Batas Waktu",
              text: "Membekukan seluruh rencana agar tidak ada pihak yang bertengkar.",
              delta: [5, 0, -5, -10, -5],
              impact: "Konflik sesaat mereda, namun masalah ruang bermain anak dan kepastian usaha pedagang tetap menggantung.",
              hiddenRipple: "Lahan tetap kumuh dan ketidakpastian membuat pedagang maupun orang tua sama-sama kecewa.",
              reflection: "Apakah menunda keputusan selalu berarti bijaksana, atau justru membiarkan masalah berlarut?"
            }
          ]
        },
        {
          babak: "Babak 2 dari 3 · Titik Temu Ruang & Waktu",
          situation: "Dalam pertemuan, pedagang khawatir kehilangan pembeli jika pindah jauh, sementara orang tua khawatir anak-anak tidak punya tempat bermain yang aman. Apa rancanganmu?",
          choices: [
            {
              label: "Tata Zonasi Terpadu (Taman + Pojok Kuliner)",
              text: "Membagi lahan secara proporsional: 70% ruang hijau & bermain aman, 30% kios tertata rapi bagi pedagang lama tanpa biaya sewa tinggi.",
              delta: [5, 10, 15, 10, 15],
              impact: "Persatuan (+15) dan Keadilan Sosial (+15) melonjak karena kebutuhan anak bermain dan nafkah pedagang terpenuhi berdampingan.",
              hiddenRipple: "Taman menjadi hidup dan aman karena pedagang ikut mengawasi anak-anak yang bermain di sekitarnya.",
              reflection: "Bagaimana kreativitas tata ruang bisa mengubah konflik 'menang-kalah' menjadi saling menguntungkan?"
            },
            {
              label: "Pindahkan Pedagang ke Gang Belakang",
              text: "Memberi tempat pengganti di gang sempit yang jarang dilewati orang agar taman terlihat lebih luas.",
              delta: [0, -5, -5, 0, -15],
              impact: "Sekilas tampak memberi solusi, namun Keadilan Sosial (-15) turun karena penghasilan pedagang anjlok di lokasi sepi.",
              hiddenRipple: "Dalam beberapa minggu, pedagang mulai kembali berjualan di trotoar karena kios di gang belakang sepi pembeli.",
              reflection: "Mengapa solusi di atas kertas sering gagal jika tidak memperhatikan kebutuhan nyata penggunanya?"
            },
            {
              label: "Batasi Jam Berjualan Sangat Ketat",
              text: "Pedagang hanya boleh berjualan 2 jam di malam hari setelah taman ditutup.",
              delta: [0, -10, -5, -5, -10],
              impact: "Jam operasional yang terlalu sempit menyulitkan pedagang memenuhi kebutuhan keluarga mereka.",
              hiddenRipple: "Hubungan antarwarga merenggang karena aturan terasa dibuat tanpa memahami ritme kerja pedagang kecil.",
              reflection: "Apakah kita sudah menimbang dampak ekonomi harian sebelum mengetok sebuah aturan?"
            }
          ]
        },
        {
          babak: "Babak 3 dari 3 · Kesepakatan Jaga Bersama",
          situation: "Penataan selesai! Kini muncul persoalan baru: sampah bekas jajanan dan jadwal kerja bakti yang berdekatan dengan jam ibadah pagi akhir pekan.",
          choices: [
            {
              label: "Atur Jadwal Fleksibel & Iuran Adil",
              text: "Memulai kerja bakti setelah jam ibadah pagi selesai, serta membuat aturan kebersihan bersama dengan iuran sesuai skala usaha.",
              delta: [15, 10, 10, 10, 10],
              impact: "Ketuhanan (+15) terjaga lewat penghormatan waktu ibadah, dan seluruh nilai sila menyatu dalam tanggung jawab bersama.",
              hiddenRipple: "Warga dari berbagai latar belakang hadir lengkap saat kerja bakti tanpa ada yang merasa dikorbankan.",
              reflection: "Mengapa kepekaan kecil terhadap waktu ibadah mampu memperkuat rasa persatuan seluruh kampung?"
            },
            {
              label: "Wajibkan Jam Kerja Bakti Tanpa Pengecualian",
              text: "Menetapkan pukul 06.00 pagi secara kaku dan mendenda siapa pun yang terlambat hadir.",
              delta: [-20, -10, -10, -10, 0],
              impact: "Ketuhanan (-20) dan Persatuan (-10) terganggu karena aturan kaku menutup ruang bagi warga yang sedang beribadah pagi.",
              hiddenRipple: "Sebagian warga memilih membayar denda daripada hadir, sehingga semangat gotong royong berubah menjadi beban.",
              reflection: "Kapan ketegasan aturan berubah menjadi ketidakpekaan terhadap hak beribadah sesama?"
            },
            {
              label: "Serahkan Kebersihan Sepenuhnya ke Pedagang",
              text: "Mewajibkan pedagang membersihkan seluruh taman sendirian meski pengunjung umum juga memakai taman.",
              delta: [0, -10, -10, -5, -15],
              impact: "Rasa memiliki warga berkurang dan beban tidak adil membuat ketegangan muncul kembali.",
              hiddenRipple: "Pengunjung taman tidak merasa bertanggung jawab membuang sampah pada tempatnya.",
              reflection: "Apakah adil membebankan akibat dari perilaku bersama kepada satu kelompok kecil saja?"
            }
          ]
        }
      ]
    },
    {
      id: "dilema-digital",
      tabLabel: "Dilema 2 · Krisis Digital",
      title: "Video Konflik Viral di Grup Kampus / Sekolah",
      role: "Peranmu: Pengurus Forum Siswa / Mahasiswa",
      intro: "Sebuah potongan video berdurasi 12 detik menyebar cepat di grup pesan, memperlihatkan seorang siswa membentak petugas kebersihan. Warga grup mulai menghujat dan menyebarkan identitas pribadinya.",
      stages: [
        {
          babak: "Babak 1 dari 3 · Arus Komentar Panas",
          situation: "Puluhan komentar meminta akun siswa itu di-spill ke media sosial publik dan menuntut sanksi keluar hari ini juga. Apa tindakanmu?",
          choices: [
            {
              label: "Redam Hujatan & Cek Fakta Utuh",
              text: "Mengingatkan grup agar tidak menyebar data pribadi, lalu menemui petugas kebersihan dan siswa tersebut untuk mendengar kronologi lengkap.",
              delta: [10, 15, 10, 10, 5],
              impact: "Kemanusiaan (+15) dan Ketuhanan (+10) terjaga: martabat manusia dilindungi dari penghakiman massal sebelum kebenaran terverifikasi.",
              hiddenRipple: "Anggota grup mulai menahan diri dan belajar menunggu fakta utuh sebelum menghakimi.",
              reflection: "Apa bedanya kepedulian terhadap keadilan dengan kepuasan ikut menghujat di ruang digital?"
            },
            {
              label: "Ikut Bagikan Video Agar Cepat Viral",
              text: "Meneruskan potongan video ke grup lain supaya pelaku segera mendapat tekanan publik.",
              delta: [-10, -25, -15, -10, -10],
              impact: "Kemanusiaan (-25) dan Persatuan (-15) jatuh tajam karena perundungan digital dan penyebaran informasi sepotong-sepotong.",
              hiddenRipple: "Jejak digital dan perundungan meluas ke keluarga siswa sebelum konteks lengkap pernah didengar.",
              reflection: "Jika suatu hari kita berada dalam potongan video 12 detik tanpa konteks, bagaimana kita ingin diperlakukan?"
            },
            {
              label: "Hapus Pesan & Larang Pembahasan",
              text: "Mengunci kolom komentar grup sepenuhnya tanpa memberi penjelasan apa pun.",
              delta: [0, 0, -5, -15, -5],
              impact: "Kegaduhan memang terhenti sesaat, namun Kerakyatan (-15) melemah dan memicu kecurigaan bahwa masalah ditutup-tutupi.",
              hiddenRipple: "Percakapan pindah ke grup-grup kecil di belakang layar dengan rumor yang lebih liar.",
              reflection: "Mengapa pembungkaman tanpa dialog justru sering memperbesar kabar burung?"
            }
          ]
        },
        {
          babak: "Babak 2 dari 3 · Fakta di Balik Video",
          situation: "Setelah ditelusuri, siswa itu panik karena tas obatnya yang tertinggal sempat terbawa ke ruang sampah, namun nada bicaranya memang menyakiti hati petugas kebersihan.",
          choices: [
            {
              label: "Mediasi Terbuka yang Memulihkan",
              text: "Mempertemukan keduanya dalam ruang aman untuk saling memahami, meminta maaf dengan tulus, dan memperbaiki alur pengumuman barang tertinggal.",
              delta: [10, 15, 15, 10, 10],
              impact: "Persatuan (+15) dan Kemanusiaan (+15) pulih: kesalahan diakui secara jujur tanpa menghancurkan masa depan siapa pun.",
              hiddenRipple: "Sekolah membuat sistem penitipan barang hilang sehingga petugas dan siswa sama-sama terbantu.",
              reflection: "Mengapa keadilan yang memulihkan sering jauh lebih bermakna daripada sekadar memberi hukuman?"
            },
            {
              label: "Bela Siswa Sepenuhnya Karena Alasan Medis",
              text: "Menganggap bentakan itu wajar dan meminta petugas kebersihan memaklumi saja tanpa permintaan maaf.",
              delta: [-5, -15, -5, -5, -20],
              impact: "Keadilan Sosial (-20) dan Kemanusiaan (-15) terluka karena martabat petugas kebersihan dianggap lebih rendah.",
              hiddenRipple: "Pekerja sekolah merasa tidak dihargai dan enggan melapor jika menghadapi perlakuan kasar lagi.",
              reflection: "Apakah alasan pribadi membenarkan kita melukai martabat pekerja yang berjasa setiap hari?"
            },
            {
              label: "Tetap Beri Hukuman Berat sebagai Efek Jera",
              text: "Menghukum siswa di depan umum agar grup pesan puas melihat sanksi tegas.",
              delta: [-5, -15, -10, -10, 0],
              impact: "Penghukuman yang mempermalukan melukai nilai keberadaban meski niatnya menegakkan disiplin.",
              hiddenRipple: "Siswa menarik diri dari lingkungan sekolah sementara akar masalah alur barang tertinggal tidak diperbaiki.",
              reflection: "Apakah sanksi yang mempermalukan memperbaiki karakter, atau sekadar memuaskan kemarahan massa?"
            }
          ]
        },
        {
          babak: "Babak 3 dari 3 · Etika Bersama ke Depan",
          situation: "Kasus selesai secara damai. Bagaimana kamu menutup isu ini di grup agar kejadian serupa tidak terulang?",
          choices: [
            {
              label: "Bagikan Klarifikasi Santun & Pedoman Cek Fakta",
              text: "Menyampaikan ringkasan damai tanpa membuka aib, serta menyepakati etika bermedia sosial bersama seluruh anggota grup.",
              delta: [10, 10, 10, 15, 10],
              impact: "Seluruh pilar Pancasila selaras: ruang digital menjadi lebih beradab, jujur, dan adil bagi semua.",
              hiddenRipple: "Anggota grup terbiasa melakukan tabayyun atau verifikasi sebelum meneruskan informasi sensitif.",
              reflection: "Bagaimana satu kebiasaan kecil memeriksa fakta sebelum berbagi ikut menjaga persatuan bangsa?"
            },
            {
              label: "Diamkan Saja Tanpa Klarifikasi",
              text: "Membiarkan masalah tenggelam sendiri agar tidak ramai lagi.",
              delta: [0, -5, -10, -5, 0],
              impact: "Rumor lama berisiko tetap dipercaya oleh anggota yang hanya melihat potongan video awal.",
              hiddenRipple: "Salah paham terus terbawa dalam pergaulan sehari-hari meskipun kedua pihak sudah berdamai.",
              reflection: "Mengapa klarifikasi yang jujur tetap diperlukan setelah perdamaian terjadi?"
            },
            {
              label: "Terapkan Sensor Ketat Sepihak",
              text: "Mewajibkan semua pesan disetujui satu admin sebelum boleh terkirim selamanya.",
              delta: [0, 0, 0, -20, -5],
              impact: "Kerakyatan (-20) menurun karena ruang dialog warga menjadi kaku dan tidak partisipatif.",
              hiddenRipple: "Forum resmi menjadi sepi dan aspirasi penting siswa tidak lagi tersampaikan.",
              reflection: "Bagaimana menjaga kebebasan berpendapat tetap sehat tanpa membungkam suara warga?"
            }
          ]
        }
      ]
    },
    {
      id: "dilema-festival",
      tabLabel: "Dilema 3 · Keberagaman",
      title: "Pekan Budaya & Akses Setara di Sekolah",
      role: "Peranmu: Koordinator Acara Tahunan",
      intro: "Sekolah mengadakan Pekan Budaya tahunan. Ada 3 tantangan sekaligus: jadwal acara beririsan dengan waktu ibadah Jumat/Minggu, peserta dari kelompok minoritas daerah ragu tampil, dan siswa pengguna kursi roda kesulitan mengakses panggung.",
      stages: [
        {
          babak: "Babak 1 dari 3 · Penjadwalan Lintas Keyakinan",
          situation: "Panitia ingin acara padat dari pagi hingga sore agar hemat biaya sewa tenda. Bagaimana pengaturan waktunya?",
          choices: [
            {
              label: "Sisipkan Jeda Ibadah Secara Terencana",
              text: "Menjeda acara utama di jam ibadah dan menyediakan ruang tenang tanpa mengurangi total durasi tampil peserta.",
              delta: [20, 10, 10, 5, 5],
              impact: "Ketuhanan (+20) berdiri kokoh tanpa mengorbankan kebersamaan seluruh warga sekolah.",
              hiddenRipple: "Siswa dari semua keyakinan merasa acara ini benar-benar disiapkan untuk mereka semua.",
              reflection: "Mengapa toleransi paling terasa bukan dari pidato, melainkan dari jadwal yang menghormati sesama?"
            },
            {
              label: "Tetap Jalankan Acara Nonstop",
              text: "Mempersilakan yang beribadah keluar sebentar meski kehilangan giliran tampil.",
              delta: [-25, -10, -10, -5, -10],
              impact: "Ketuhanan (-25) dan Keadilan (-10) merosot karena hak beribadah berbenturan dengan kesempatan tampil.",
              hiddenRipple: "Beberapa siswa akhirnya memilih tidak hadir sama sekali pada acara tahunan sekolah.",
              reflection: "Apakah penghematan anggaran sewa sebanding dengan tersingkirnya kesempatan beribadah?"
            },
            {
              label: "Pisahkan Hari Berdasarkan Kelompok Agama",
              text: "Menggelar acara terpisah antarumat agar jadwal tidak bertabrakan.",
              delta: [5, 0, -20, -5, 0],
              impact: "Jadwal memang aman, tetapi Persatuan (-20) melemah karena kehilangan momen bertemu dalam keberagaman.",
              hiddenRipple: "Setiap kelompok hanya mengenal budayanya sendiri dan jarak sosial antarsiswa melebar.",
              reflection: "Apa beda hidup berdampingan yang terpisah dengan persatuan yang saling mengenal?"
            }
          ]
        },
        {
          babak: "Babak 2 dari 3 · Panggung untuk Budaya Daerah Kecil",
          situation: "Siswa dari daerah dengan jumlah penampil sedikit merasa malu dan takut pertunjukannya sepi dibanding tarian populer.",
          choices: [
            {
              label: "Kolaborasi Lintas Daerah di Panggung Utama",
              text: "Mengajak kelompok besar berkolaborasi dengan kelompok kecil dalam satu rangkaian cerita Nusantara.",
              delta: [5, 10, 20, 10, 10],
              impact: "Persatuan (+20) menguat: keberagaman kecil tidak sekadar ditonton, melainkan dirangkul setara.",
              hiddenRipple: "Penampil minoritas tumbuh percaya diri dan penonton belajar tradisi daerah baru dengan antusias.",
              reflection: "Bagaimana kelompok besar bisa menggunakan kekuatannya untuk mengangkat suara yang sedikit?"
            },
            {
              label: "Taruh di Pojok Lapangan Pagi Hari",
              text: "Memberi slot waktu paling awal sebelum tamu undangan datang agar acara utama tetap meriah.",
              delta: [0, -10, -15, -5, -15],
              impact: "Kesempatan tampil memang ada, namun terasa seperti pelengkap saja sehingga keadilan dan persatuan menurun.",
              hiddenRipple: "Peserta merasa tampil hanya sebagai formalitas dan enggan ikut lagi tahun depan.",
              reflection: "Apakah memberi ruang yang sepi sudah cukup disebut memberi kesempatan yang setara?"
            },
            {
              label: "Pilih Penampil Lewat Jumlah Like Media Sosial",
              text: "Hanya 3 budaya dengan suara terbanyak di voting online yang boleh naik panggung.",
              delta: [0, -5, -20, -10, -15],
              impact: "Kelompok minoritas tersingkir dari panggung dan kekayaan budaya daerah lain hilang.",
              hiddenRipple: "Acara berubah menjadi kontes popularitas yang mengulang budaya dominan saja.",
              reflection: "Mengapa suara terbanyak dalam budaya tidak boleh menghapus hak tampil budaya yang lebih kecil?"
            }
          ]
        },
        {
          babak: "Babak 3 dari 3 · Akses Ramah Disabilitas",
          situation: "Anggaran hampir habis, sementara panggung tinggi hanya memiliki tangga biasa sehingga siswa pengguna kursi roda belum bisa naik menerima penghargaan.",
          choices: [
            {
              label: "Realokasi Dekorasi untuk Jalur Landai (Ramp)",
              text: "Mengurangi hiasan panggung yang mahal demi membuat jalur landai yang aman bagi kursi roda.",
              delta: [5, 15, 10, 10, 20],
              impact: "Keadilan Sosial (+20) dan Kemanusiaan (+15) memuncak: panggung benar-benar ramah untuk semua warga.",
              hiddenRipple: "Standar acara sekolah berubah selamanya: aksesibilitas menjadi syarat wajib, bukan tambahan.",
              reflection: "Apa artinya kemegahan sebuah panggung jika masih ada satu teman yang tidak bisa menaikinya?"
            },
            {
              label: "Pertahankan Dekorasi Megah & Beri Hadiah di Bawah",
              text: "Panitia turun menyerahkan piala di bawah panggung agar dekorasi tetap terlihat mewah di foto.",
              delta: [0, -15, -10, 0, -20],
              impact: "Mengutamakan tampilan visual dibanding akses setara membuat warga disabilitas terasa dibedakan.",
              hiddenRipple: "Teman pengguna kursi roda merasa kemampuannya dirayakan terpisah dari teman-teman lainnya.",
              reflection: "Mana yang lebih berharga: foto panggung yang megah atau martabat yang setara?"
            },
            {
              label: "Minta Teman Mengangkat Kursi Roda ke Atas",
              text: "Mengangkat kursi roda beramai-ramai menaiki tangga sempit.",
              delta: [0, -10, 0, -5, -10],
              impact: "Niatnya membantu, namun berisiko terhadap keselamatan dan mengurangi kemandirian teman disabilitas.",
              hiddenRipple: "Penerima penghargaan merasa cemas dan bergantung secara fisik padahal akses mandiri bisa dirancang.",
              reflection: "Mengapa akses yang mandiri jauh lebih memuliakan daripada bantuan darurat yang berisiko?"
            }
          ]
        }
      ]
    }
  ],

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
  ],

  jejaringCases: [
    {
      id: "kasus-banjir",
      tabLabel: "Bantuan Bencana Kampung",
      centerLabel: "Banjir Kampung",
      title: "Penanganan Banjir di Lingkungan Warga",
      context: "Sebuah kampung terdampak banjir semalaman. Warga dan pengurus RT bahu-membahu menyiapkan posko, dapur umum, serta pembagian bantuan.",
      harmonyOutcome: "Semua warga merasa aman dan terbantu: tempat ibadah dan rumah warga dijaga bersama, bantuan logistik disalurkan sesuai kerentanan tiap keluarga lewat musyawarah RT.",
      impactsWhenOff: {
        1: "Sila 1 diabaikan: Kegiatan posko kurang menjaga etika dan waktu ibadah warga yang mengungsi, sehingga muncul rasa tidak nyaman secara batin.",
        2: "Sila 2 diabaikan: Lansia, ibu hamil, dan penyandang disabilitas tidak diprioritaskan saat evakuasi karena kurangnya empati kemanusiaan.",
        3: "Sila 3 diabaikan: Warga hanya menolong kerabat atau kelompok asalnya sendiri; posko terpecah dan kerja bakti terhambat.",
        4: "Sila 4 diabaikan: Lokasi posko dan aturan dapur umum ditentukan sepihak tanpa mendengar warga, memicu salah paham di lapangan.",
        5: "Sila 5 diabaikan: Bantuan menumpuk di jalan utama sementara gang belakang yang paling parah justru tidak kebagian."
      }
    },
    {
      id: "kasus-kelompok",
      tabLabel: "Tugas Kelompok Sekolah",
      centerLabel: "Tugas Kelompok",
      title: "Proyek Kelompok di Sekolah atau Kampus",
      context: "Lima siswa dengan latar belakang dan kemampuan berbeda harus menyelesaikan proyek presentasi dalam waktu satu minggu.",
      harmonyOutcome: "Setiap anggota dihargai idenya, jadwal diskusi menyesuaikan waktu ibadah, tugas dibagi adil sesuai beban, dan hasil presentasi menjadi karya bersama.",
      impactsWhenOff: {
        1: "Sila 1 diabaikan: Kelompok memaksakan rapat tepat di jam ibadah salah satu anggota dan meremehkan kejujuran dengan menyalin karya orang lain.",
        2: "Sila 2 diabaikan: Anggota yang kesulitan memahami materi malah disindir atau dikucilkan, bukannya dibantu bersama.",
        3: "Sila 3 diabaikan: Kelompok terbelah menjadi kubu-kubu pertemanan sehingga komunikasi macet dan proyek berjalan sendiri-sendiri.",
        4: "Sila 4 diabaikan: Satu orang mendominasi seluruh keputusan topik tanpa membuka ruang diskusi bagi anggota lainnya.",
        5: "Sila 5 diabaikan: Beban kerja menumpuk pada satu atau dua orang sementara yang lain hanya menumpang nama di halaman sampul."
      }
    },
    {
      id: "kasus-digital",
      tabLabel: "Grup Pesan Digital",
      centerLabel: "Ruang Digital",
      title: "Diskusi Hangat di Grup Warga / Media Sosial",
      context: "Muncul kabar mengenai rencana pembangunan taman bermain baru di lahan kosong kampung, dan warga ramai berdiskusi di grup pesan.",
      harmonyOutcome: "Diskusi berlangsung santun tanpa ujaran kebencian, fakta dicek sebelum diteruskan, dan suara anak-anak serta orang tua sama-sama dipertimbangkan.",
      impactsWhenOff: {
        1: "Sila 1 diabaikan: Bahasa kasar, fitnah, dan sikap tidak jujur menyebar karena hilangnya kendali moral dalam berkomentar.",
        2: "Sila 2 diabaikan: Komentar berubah menjadi serangan pribadi dan perundungan terhadap warga yang berbeda pandangan.",
        3: "Sila 3 diabaikan: Kabar bohong bernuansa SARA mudah dipercaya dan memecah kerukunan antarwarga yang selama ini rukun.",
        4: "Sila 4 diabaikan: Grup dipenuhi debat menang-menangan; usulan yang tenang dan bijak tenggelam tanpa kesimpulan.",
        5: "Sila 5 diabaikan: Rencana taman hanya menguntungkan sebagian penghuni blok depan dan melupakan akses ramah kursi roda."
      }
    }
  ]
};
