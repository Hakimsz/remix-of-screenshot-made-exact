import type { SubtestId } from "./types";

export interface TopicQuestion {
  id: string;
  passage?: string;
  question: string;
  options: readonly [string, string, string, string, string];
  answer: number;
  steps: string[];
}

export interface Materi {
  id: string;
  subtest: SubtestId;
  title: string;
  summary: string;
  points: string[];
  trap: string;
  example?: string;
  questions: TopicQuestion[];
}

export const OPTION_LETTERS = ["A", "B", "C", "D", "E"] as const;

export const MATERI: Materi[] = [
  // ==========================================
  // 1. PENALARAN UMUM (PU) — 3 TOPIK
  // ==========================================
  {
    id: "pu-implikasi",
    subtest: "PU",
    title: "Implikasi, Silogisme & Ingkaran",
    summary: "Kunci soal logika: hanya kontraposisi yang setara dengan implikasi awal.",
    points: [
      "p → q setara dengan ~q → ~p (kontraposisi).",
      "p → q TIDAK setara dengan q → p (konvers) maupun ~p → ~q (invers).",
      'Ingkaran p → q adalah p ∧ ~q ("p terjadi tetapi q tidak").',
      'Ingkaran "semua A adalah B" = "ada A yang bukan B". Ingkaran "ada" = "semua ... tidak".',
      "Modus ponens: p → q, p ∴ q. Modus tollens: p → q, ~q ∴ ~p.",
    ],
    trap: '"Jika hujan maka jalan basah. Jalan basah." Simpulan "hujan" itu SALAH — jalan bisa basah karena hal lain.',
    example:
      '"Jika rajin latihan maka skor naik. Skor Dita tidak naik." ∴ Dita tidak rajin latihan (modus tollens).',
    questions: [
      {
        id: "pu-imp-1",
        question:
          "Jika harga BBM naik, maka ongkos angkutan naik. Bulan ini ongkos angkutan tidak naik. Simpulan yang pasti benar adalah …",
        options: [
          "Harga BBM naik.",
          "Harga BBM tidak naik.",
          "Harga BBM turun.",
          "Ongkos angkutan akan naik bulan depan.",
          "Tidak ada simpulan yang dapat ditarik.",
        ],
        answer: 1,
        steps: [
          "Misalkan p = harga BBM naik, q = ongkos angkutan naik.",
          "Diketahui p → q dan ~q (ongkos angkutan tidak naik).",
          "Dengan modus tollens, simpulannya adalah ~p (harga BBM tidak naik). 'Tidak naik' tidak selalu berarti 'turun'.",
        ],
      },
      {
        id: "pu-imp-2",
        question: 'Ingkaran dari pernyataan "Semua siswa kelas XII mengikuti tryout" adalah …',
        options: [
          "Semua siswa kelas XII tidak mengikuti tryout.",
          "Tidak ada siswa kelas XII yang mengikuti tryout.",
          "Ada siswa kelas XII yang tidak mengikuti tryout.",
          "Ada siswa kelas XII yang mengikuti tryout.",
          "Beberapa siswa kelas XI mengikuti tryout.",
        ],
        answer: 2,
        steps: [
          "Pernyataan berkuantor universal: Semua A adalah B.",
          "Ingkarannya berkuantor eksistensial: Ada A yang bukan B.",
          "Jadi cukup ada minimal satu siswa kelas XII yang tidak mengikuti tryout.",
        ],
      },
      {
        id: "pu-imp-3",
        question:
          'Pernyataan yang setara dengan "Jika Rudi lulus UTBK, maka ia kuliah di Bandung" adalah …',
        options: [
          "Jika Rudi kuliah di Bandung, maka ia lulus UTBK.",
          "Jika Rudi tidak lulus UTBK, maka ia tidak kuliah di Bandung.",
          "Jika Rudi tidak kuliah di Bandung, maka ia tidak lulus UTBK.",
          "Rudi lulus UTBK dan kuliah di Bandung.",
          "Rudi tidak lulus UTBK atau tidak kuliah di Bandung.",
        ],
        answer: 2,
        steps: [
          "Implikasi p → q hanya ekuivalen dengan kontraposisinya (~q → ~p).",
          "~q = Rudi tidak kuliah di Bandung; ~p = Rudi tidak lulus UTBK.",
          "Maka pernyataan yang setara adalah pilihan C.",
        ],
      },
    ],
  },
  {
    id: "pu-sebab-akibat",
    subtest: "PU",
    title: "Memperkuat & Memperlemah Argumen",
    summary: "Cari asumsi yang menghubungkan data dengan kesimpulan penulis.",
    points: [
      "Tentukan dulu kesimpulan penulis, baru cek bukti pendukungnya.",
      "Pernyataan memperkuat = menambah bukti langsung atau menutup celah asumsi.",
      "Pernyataan memperlemah = menunjukkan penyebab lain atau contoh tandingan.",
      "Korelasi belum tentu sebab-akibat: dua hal naik bersamaan bisa dipicu faktor ketiga.",
    ],
    trap: "Pilihan yang benar faktanya tetapi tidak menyentuh kesimpulan adalah pengecoh. Fokus pada dampaknya terhadap argumen.",
    questions: [
      {
        id: "pu-sa-1",
        question:
          "Penjualan es krim dan kasus orang tenggelam naik pada bulan yang sama. Penulis menyimpulkan makan es krim menyebabkan orang tenggelam. Pernyataan yang paling MEMPERLEMAH simpulan itu adalah …",
        options: [
          "Es krim mengandung banyak gula.",
          "Penjualan es krim tahun ini lebih tinggi daripada tahun lalu.",
          "Sebagian korban tenggelam adalah anak-anak.",
          "Kedua hal itu sama-sama naik pada musim panas, saat lebih banyak orang berenang.",
          "Penjual es krim banyak berjualan di kota besar.",
        ],
        answer: 3,
        steps: [
          "Penulis mengira korelasi adalah sebab-akibat.",
          "Argumen melemah jika ada faktor ketiga (confounding variable) yang menyebabkan keduanya.",
          "Musim panas meningkatkan konsumsi es krim sekaligus aktivitas berenang, sehingga pilihan D paling memperlemah.",
        ],
      },
      {
        id: "pu-sa-2",
        question:
          "Kepala sekolah menyimpulkan bahwa program sarapan gratis meningkatkan fokus belajar siswa karena nilai ulangan naik 12% setelah program berjalan. Pernyataan yang paling MEMPERKUAT argumen tersebut adalah …",
        options: [
          "Sekolah lain juga berencana membuat kantin baru.",
          "Tidak ada perubahan kurikulum, guru, maupun jam belajar selama program berlangsung.",
          "Menu sarapan diganti setiap dua minggu sekali.",
          "Sebagian siswa tetap membawa bekal dari rumah.",
          "Harga bahan pokok sedang naik di pasar.",
        ],
        answer: 1,
        steps: [
          "Argumen mengklaim sarapan gratis adalah penyebab kenaikan nilai.",
          "Untuk memperkuat klaim sebab-akibat, eliminasi faktor pengganggu lain (kurikulum, guru, jam belajar).",
          "Pilihan B menutup kemungkinan penyebab lain sehingga paling memperkuat argumen.",
        ],
      },
      {
        id: "pu-sa-3",
        question:
          "Warga kota X jarang menggunakan jalur sepeda baru, sehingga pengamat menyimpulkan warga tidak suka bersepeda. Manakah fakta yang paling MEMPERLEMAH simpulan pengamat?",
        options: [
          "Harga sepeda lipat meningkat tahun ini.",
          "Jalur sepeda tersebut terputus-putus dan sering dipakai parkir liar.",
          "Kota X memiliki cuaca yang cerah sepanjang tahun.",
          "Banyak warga kota X bekerja di perkantoran.",
          "Pemerintah kota memasang rambu lalu lintas baru.",
        ],
        answer: 1,
        steps: [
          "Pengamat menyimpulkan penyebabnya adalah ketidaksukaan warga.",
          "Jika ada alasan teknis lain (jalur terputus dan tertutup parkir liar), maka keengganan warga bukan karena tidak suka bersepeda.",
          "Jadi pilihan B paling melemahkan simpulan pengamat.",
        ],
      },
    ],
  },
  {
    id: "pu-pola-bilangan",
    subtest: "PU",
    title: "Penalaran Kuantitatif & Pola Barisan",
    summary: "Cek selisih tingkat 1, tingkat 2, rasio, atau pola loncat dua.",
    points: [
      "Hitung selisih antar suku berurutan; jika belum rapi, cek selisih tingkat kedua.",
      "Jika angka naik/turun drastis, cek perkalian/pembagian atau pangkat (n², n³).",
      "Jika pola naik-turun bergantian, pisahkan suku ganjil dan suku genap (loncat 1).",
      "Untuk soal perbandingan waktu/kecepatan, cek kewajaran angka sebelum menghitung detail.",
    ],
    trap: "Terburu-buru mengira pola aritmetika padahal sebenarnya dua barisan yang disisipkan (suku ganjil dan genap).",
    questions: [
      {
        id: "pu-pb-1",
        question: "Bilangan yang tepat untuk melengkapi barisan 3, 6, 11, 18, 27, … adalah …",
        options: ["34", "36", "38", "40", "42"],
        answer: 2,
        steps: [
          "Hitung selisih antar suku: 6−3=3, 11−6=5, 18−11=7, 27−18=9.",
          "Pola selisihnya adalah bilangan ganjil berurutan (+3, +5, +7, +9).",
          "Selisih berikutnya adalah +11, sehingga 27 + 11 = 38.",
        ],
      },
      {
        id: "pu-pb-2",
        question: "Perhatikan barisan: 4, 10, 8, 14, 12, 18, … Dua suku berikutnya adalah …",
        options: ["16, 22", "16, 24", "20, 24", "14, 20", "22, 26"],
        answer: 0,
        steps: [
          "Cek pola selisih berurutan: +6, −2, +6, −2, +6.",
          "Langkah berikutnya adalah −2: 18 − 2 = 16.",
          "Lalu +6: 16 + 6 = 22. Jadi dua suku berikutnya 16, 22.",
        ],
      },
      {
        id: "pu-pb-3",
        question: "Jika A = 3/4 dari 80 dan B = 45% dari 120, maka hubungan A dan B adalah …",
        options: ["A > B", "A < B", "A = B", "A = 2B", "Tidak dapat ditentukan"],
        answer: 0,
        steps: [
          "Hitung A = (3/4) × 80 = 60.",
          "Hitung B = 45% × 120 = (45/100) × 120 = 54.",
          "Karena 60 > 54, maka A > B.",
        ],
      },
    ],
  },

  // ==========================================
  // 2. PENGETAHUAN & PEMAHAMAN UMUM (PPU) — 3 TOPIK
  // ==========================================
  {
    id: "ppu-makna-konteks",
    subtest: "PPU",
    title: "Makna Kata Kontekstual & Rujukan",
    summary: "Jawaban ada di kalimat sekitar, bukan pada hafalan kamus semata.",
    points: [
      "Substitusikan kata yang ditanya dengan tiap opsi, cek mana yang menjaga makna kalimat.",
      "Kata rujukan (ini, itu, tersebut, -nya) hampir selalu merujuk ke frasa/klausa sebelumnya.",
      'Perhatikan penanda wacana: "namun" (pertentangan), "oleh karena itu" (akibat), "selain itu" (penambahan).',
    ],
    trap: 'Sinonim kamus sering jadi pengecoh. Kata "menekan" dalam "menekan inflasi" berarti mengurangi, bukan menindih.',
    questions: [
      {
        id: "ppu-mk-1",
        question:
          '"Akibat pesanan yang terus menurun, pabrik itu merumahkan ratusan karyawannya hingga akhir tahun." Makna kata merumahkan dalam kalimat tersebut adalah …',
        options: [
          "memberikan rumah dinas",
          "memberhentikan untuk sementara",
          "memindahkan ke kantor cabang",
          "menaikkan jabatan",
          "membangunkan tempat tinggal",
        ],
        answer: 1,
        steps: [
          'Petunjuk konteks: "pesanan menurun" dan "hingga akhir tahun".',
          "Artinya karyawan dibebastugaskan sementara sampai kondisi membaik.",
          "Pilihan yang paling sesuai konteks adalah B.",
        ],
      },
      {
        id: "ppu-mk-2",
        question:
          '"Curah hujan tahun ini jauh di bawah normal. …, produksi padi di sejumlah daerah menurun." Kata penghubung yang tepat adalah …',
        options: ["Namun", "Selain itu", "Akibatnya", "Sebaliknya", "Misalnya"],
        answer: 2,
        steps: [
          "Kalimat 1 (hujan kurang) adalah sebab, kalimat 2 (produksi turun) adalah akibat.",
          "Penanda hubungan sebab-akibat antarkalimat adalah 'Akibatnya'.",
        ],
      },
      {
        id: "ppu-mk-3",
        question:
          '"Pemerintah memperluas akses internet ke desa terpencil. Langkah tersebut diharapkan mendorong ekonomi digital warga." Frasa "Langkah tersebut" merujuk pada …',
        options: [
          "ekonomi digital warga",
          "desa terpencil",
          "memperluas akses internet ke desa terpencil",
          "harapan pemerintah",
          "penggunaan gawai di desa",
        ],
        answer: 2,
        steps: [
          "Kata rujukan 'tersebut' menunjuk tindakan yang baru saja dijelaskan di kalimat sebelumnya.",
          "Tindakan di kalimat sebelumnya adalah memperluas akses internet ke desa terpencil.",
        ],
      },
    ],
  },
  {
    id: "ppu-imbuhan-pola",
    subtest: "PPU",
    title: "Pola Kalimat & Makna Imbuhan",
    summary: "Bedakan fungsi imbuhan me-kan, me-i, pe-an, dan ke-an sesuai struktur S-P-O.",
    points: [
      "Imbuhan me-kan umumnya bermakna kausatif (membuat jadi) atau benefaktif (untuk orang lain).",
      "Imbuhan me-i umumnya bermakna lokatif (pada tempat) atau berulang-ulang.",
      "Kalimat berpola sama memiliki urutan fungsi S-P-O-K yang sejajar, bukan sekadar topik mirip.",
      "Cek kata kerja transitif (butuh objek) vs intransitif (tidak butuh objek).",
    ],
    trap: "Dua kalimat yang memakai kata sama bisa berbeda pola jika satu berbentuk aktif (S-P-O) dan satunya pasif (S-P-Pel).",
    questions: [
      {
        id: "ppu-ip-1",
        question: 'Imbuhan me-kan pada kalimat "Ibu membelikan adik sepatu baru" bermakna …',
        options: [
          "melakukan pekerjaan berulang",
          "melakukan sesuatu untuk orang lain",
          "menyebabkan sesuatu terjadi",
          "menuju ke suatu tempat",
          "menjadikan lebih besar",
        ],
        answer: 1,
        steps: [
          "Dalam kalimat tersebut, 'membelikan adik sepatu' berarti membeli sepatu untuk adik.",
          "Makna imbuhan me-kan di sini adalah benefaktif (melakukan sesuatu untuk orang lain).",
        ],
      },
      {
        id: "ppu-ip-2",
        question: 'Kalimat yang memiliki pola sama dengan "Peneliti mengamati sampel di laboratorium" adalah …',
        options: [
          "Hujan turun deras sejak pagi.",
          "Mahasiswa membaca jurnal di perpustakaan.",
          "Buku itu ditulis oleh dosen senior.",
          "Anak-anak bermain di halaman sekolah.",
          "Pertemuan berlangsung sangat singkat.",
        ],
        answer: 1,
        steps: [
          "Kalimat acuan berpola S (Peneliti) - P (mengamati) - O (sampel) - K (di laboratorium).",
          "Pilihan B berpola S (Mahasiswa) - P (membaca) - O (jurnal) - K (di perpustakaan).",
          "Pilihan lain tidak memiliki Objek (intransitif atau pasif).",
        ],
      },
      {
        id: "ppu-ip-3",
        question: 'Kata berimbuhan ke-an yang bermakna "terkena/menderita" terdapat pada kalimat …',
        options: [
          "Kecantikan alam pulau itu memukau wisatawan.",
          "Rumahnya kemasukan air saat hujan lebat.",
          "Ketinggian gunung itu mencapai tiga ribu meter.",
          "Keberhasilan tim tidak lepas dari kerja keras.",
          "Kebersihan lingkungan menjadi tanggung jawab bersama.",
        ],
        answer: 1,
        steps: [
          "'Kemasukan air' berarti terkena atau mengalami masuknya air (bermakna pasif/menderita).",
          "Sementara kecantikan, ketinggian, keberhasilan, dan kebersihan membentuk nomina abstrak.",
        ],
      },
    ],
  },
  {
    id: "ppu-asosiasi-idiom",
    subtest: "PPU",
    title: "Asosiasi Kata, Ungkapan & Sikap Penulis",
    summary: "Deteksi nada tulisan (objektif, kritis, optimis) dari pilihan diksi penulis.",
    points: [
      "Sikap penulis terlihat dari kata sifat/keterangan bernilai rasa (positif, negatif, atau netral).",
      "Ungkapan/idiom memiliki makna kias yang utuh, tidak bisa diartikan per kata.",
      "Sinonim/antonim di PPU selalu terikat konteks kalimat, bukan bebas.",
    ],
    trap: "Memilih nada 'menggurui' atau 'marah' padahal teks hanya menyajikan data secara netral dan informatif.",
    questions: [
      {
        id: "ppu-ai-1",
        question:
          '"Meski fasilitas laboratorium terbatas, tim riset sekolah itu tidak patah arang dan berhasil meraih medali emas." Makna ungkapan patah arang adalah …',
        options: [
          "kehabisan biaya",
          "putus asa / menyerah",
          "berselisih paham",
          "kurang persiapan",
          "terlambat mendaftar",
        ],
        answer: 1,
        steps: [
          "Konteks 'meski terbatas ... tidak patah arang dan berhasil' menunjukkan sikap pantang menyerah.",
          "Dalam KBBI, patah arang berarti putus asa atau patah semangat.",
        ],
      },
      {
        id: "ppu-ai-2",
        question:
          '"Berdasarkan data BPS, tingkat literasi digital meningkat 6% dibanding tahun lalu, terutama di wilayah perkotaan." Sikap penulis dalam kalimat tersebut adalah …',
        options: ["pesimis", "informatif dan objektif", "menyindir", "ragu-ragu", "memprovokasi"],
        answer: 1,
        steps: [
          "Penulis mengutip sumber resmi (BPS) dan angka spesifik (6%) tanpa opini emosional.",
          "Maka sikap penulis bersifat informatif dan objektif.",
        ],
      },
      {
        id: "ppu-ai-3",
        question: 'Pasangan kata yang memiliki hubungan makna paling dekat dengan "dokter : stetoskop" adalah …',
        options: [
          "guru : murid",
          "koki : wajan",
          "petani : sawah",
          "penulis : novel",
          "pelukis : pameran",
        ],
        answer: 1,
        steps: [
          "Hubungan 'dokter : stetoskop' adalah profesi : alat kerja utama.",
          "Koki menggunakan wajan sebagai alat kerja utama, sedangkan sawah adalah tempat dan novel adalah hasil karya.",
        ],
      },
    ],
  },

  // ==========================================
  // 3. PEMAHAMAN BACAAN & MENULIS (PBM) — 3 TOPIK
  // ==========================================
  {
    id: "pbm-konjungsi-haram",
    subtest: "PBM",
    title: "Kalimat Efektif & Pasangan Konjungsi",
    summary: "Dua konjungsi bertabrakan dalam satu kalimat membuat kalimat kehilangan induk.",
    points: [
      "HINDARI: meskipun/walaupun … tetapi/namun • karena … maka/sehingga • jika … maka • agar … supaya.",
      "PASANGAN BAKU: bukan … melainkan • tidak … tetapi • baik … maupun • antara … dan • tidak hanya … tetapi juga.",
      'Subjek tidak boleh diawali preposisi: "Bagi siswa harap lapor" → "Siswa harap lapor".',
      "Hindari pleonasme (kata mubazir): 'para hadirin', 'saling bantu-membantu', 'naik ke atas'.",
    ],
    trap: '"Karena sakit, maka ia tidak masuk" terdengar wajar di lisan, tetapi tidak efektif. Buang "maka".',
    example: 'Salah: "Meskipun lelah, tetapi ia belajar." Benar: "Meskipun lelah, ia belajar."',
    questions: [
      {
        id: "pbm-kh-1",
        question: "Manakah kalimat yang paling efektif?",
        options: [
          "Karena hujan deras, maka pertandingan ditunda.",
          "Walaupun sudah larut malam, namun ia masih membaca.",
          "Bagi seluruh peserta diharapkan hadir tepat waktu.",
          "Meskipun hujan deras, pertandingan tetap dilanjutkan.",
          "Dia bukan malas, tetapi kurang tidur.",
        ],
        answer: 3,
        steps: [
          "A salah (karena…maka), B salah (walaupun…namun), C salah (subjek diawali 'bagi'), E salah (bukan…melainkan, bukan 'bukan…tetapi').",
          "D hanya memakai satu konjungsi 'Meskipun' sehingga induk dan anak kalimat jelas.",
        ],
      },
      {
        id: "pbm-kh-2",
        question: "Kalimat manakah yang bebas dari pemborosan kata (pleonasme)?",
        options: [
          "Para tamu undangan sekalian dipersilakan duduk.",
          "Mereka saling tolong-menolong membersihkan kelas.",
          "Sejak dari pagi ia menunggu di halte.",
          "Panitia membagikan sertifikat kepada seluruh peserta.",
          "Agar supaya lulus, ia belajar setiap hari.",
        ],
        answer: 3,
        steps: [
          "A boros ('para' + 'sekalian'), B boros ('saling' + 'tolong-menolong'), C boros ('sejak' + 'dari'), E boros ('agar' + 'supaya').",
          "D ringkas, jelas, dan tidak memiliki kata bermakna ganda yang mubazir.",
        ],
      },
      {
        id: "pbm-kh-3",
        question: 'Perbaikan yang tepat untuk kalimat "Bukan hanya biaya, tetapi waktu juga perlu diperhitungkan" adalah …',
        options: [
          "Tidak hanya biaya, melainkan waktu juga perlu diperhitungkan.",
          "Tidak hanya biaya, tetapi juga waktu perlu diperhitungkan.",
          "Bukan hanya biaya, namun waktu juga perlu diperhitungkan.",
          "Baik biaya atau pun waktu perlu diperhitungkan.",
          "Antara biaya dengan waktu perlu diperhitungkan.",
        ],
        answer: 1,
        steps: [
          "Pasangan korelatif yang baku adalah 'tidak hanya … tetapi juga', 'bukan … melainkan', 'baik … maupun', dan 'antara … dan'.",
          "Pilihan B menggunakan pasangan baku 'tidak hanya … tetapi juga'.",
        ],
      },
    ],
  },
  {
    id: "pbm-ejaan",
    subtest: "PBM",
    title: "EYD V: di- Awalan vs di Kata Depan & Pun",
    summary: "Cek cepat: bisa diubah jadi me-? Berarti disambung.",
    points: [
      "di- + kata kerja → disambung: ditulis, dibaca, dikerjakan (bisa jadi menulis, membaca).",
      "di + tempat/arah/waktu → dipisah: di rumah, di atas, di antara, di mana, di sana.",
      'Partikel "pun" dipisah (apa pun, siapa pun, satu pun) KECUALI konjungsi baku: walaupun, meskipun, adapun, bagaimanapun, biarpun.',
      "Gunakan huruf kapital untuk nama diri/geografi spesifik (Sungai Musi, Pulau Jawa), bukan jenis umum (pergi ke sungai).",
    ],
    trap: '"Di antara" dan "di mana" sering ditulis serangkai padahal keduanya preposisi tempat dan harus dipisah.',
    questions: [
      {
        id: "pbm-ej-1",
        question: "Penulisan gabungan kata dan preposisi yang seluruhnya benar adalah …",
        options: [
          "dirumah, di antara, apapun",
          "di rumah, diantara, apa pun",
          "di rumah, di antara, apa pun",
          "di baca, di sana, walaupun",
          "dibaca, disana, meskipun",
        ],
        answer: 2,
        steps: [
          "'di rumah' dan 'di antara' menunjuk tempat/posisi sehingga dipisah.",
          "Partikel 'pun' pada 'apa pun' ditulis terpisah karena bukan konjungsi baku.",
          "'dibaca' disambung (bisa jadi membaca), 'di sana' dipisah.",
        ],
      },
      {
        id: "pbm-ej-2",
        question: "Penggunaan huruf kapital yang sesuai EYD V terdapat pada kalimat …",
        options: [
          "Kami menyeberangi selat Sunda saat liburan.",
          "Adik membeli jeruk Bali di pasar tradisional.",
          "Tim ekspedisi menyusuri Sungai Kapuas kemarin.",
          "Ibu membeli Gula Jawa untuk membuat kolak.",
          "Mereka berencana mendaki Gunung minggu depan.",
        ],
        answer: 2,
        steps: [
          "Nama geografi diikuti nama diri ditulis kapital (Sungai Kapuas, Selat Sunda).",
          "Nama jenis/makanan khas tidak kapital (jeruk bali, gula jawa); 'gunung' tanpa nama diri ditulis huruf kecil.",
        ],
      },
      {
        id: "pbm-ej-3",
        question: "Penulisan kata serapan yang baku menurut KBBI adalah …",
        options: [
          "apotik, analisa, praktek",
          "apotek, analisis, praktik",
          "apotek, analisa, praktek",
          "apotik, analisis, praktik",
          "apotek, analisis, praktek",
        ],
        answer: 1,
        steps: [
          "Bentuk baku KBBI: apotek (bukan apotik), analisis (bukan analisa), praktik (bukan praktek).",
          "Maka jawaban yang tepat adalah B.",
        ],
      },
    ],
  },
  {
    id: "pbm-tanda-baca",
    subtest: "PBM",
    title: "Tanda Baca Koma, Titik Dua & Kepaduan Paragraf",
    summary: "Koma wajib setelah konjungsi antarkalimat dan sebelum 'melainkan/sedangkan'.",
    points: [
      "Tanda koma WAJIB dipakai setelah konjungsi antarkalimat: Oleh karena itu, … / Namun, … / Selain itu, …",
      "Tanda koma dipakai sebelum kata penghubung pertentangan intrakalimat: …, sedangkan … / …, melainkan …",
      "Anak kalimat yang mendahului induk kalimat dipisah koma; jika induk kalimat di depan, TIDAK perlu koma.",
      "Kalimat sumbang = kalimat yang keluar dari gagasan utama paragraf.",
    ],
    trap: "Menaruh koma sebelum 'bahwa', 'karena', atau 'sehingga' saat induk kalimat berada di depan.",
    questions: [
      {
        id: "pbm-tb-1",
        question: "Penggunaan tanda koma yang tepat terdapat pada kalimat …",
        options: [
          "Ia tetap datang, karena sudah berjanji.",
          "Oleh karena itu kita harus segera bersiap.",
          "Jika hari ini cerah, kami akan berlatih di lapangan.",
          "Saya tahu, bahwa soal itu cukup sulit.",
          "Rani rajin belajar sehingga, nilainya meningkat.",
        ],
        answer: 2,
        steps: [
          "A dan D salah karena tidak boleh ada koma sebelum 'karena' atau 'bahwa' jika induk kalimat di depan.",
          "B salah karena setelah 'Oleh karena itu' wajib koma. E salah karena koma ditaruh setelah 'sehingga'.",
          "C benar karena anak kalimat ('Jika hari ini cerah') mendahului induk kalimat.",
        ],
      },
      {
        id: "pbm-tb-2",
        question: "Pemakaian tanda titik dua (:) yang tepat adalah …",
        options: [
          "Mereka membeli: buku, pensil, dan penggaris.",
          "Kita memerlukan alat tulis: buku, pensil, dan penggaris.",
          "Peserta membawa: kartu ujian dan identitas.",
          "Syarat pendaftaran meliputi: rapor dan pasfoto.",
          "Ibu memasak: sayur bayam dan tempe goreng.",
        ],
        answer: 1,
        steps: [
          "Tanda titik dua dipakai sesudah pernyataan yang lengkap jika diikuti pemerian.",
          "Pada A, C, D, dan E, titik dua memisahkan kata kerja transitif dari objeknya sehingga salah.",
          "Pada B, 'Kita memerlukan alat tulis' sudah lengkap (S-P-O) sebelum rincian.",
        ],
      },
      {
        id: "pbm-tb-3",
        question:
          "(1) Sampah plastik sulit terurai secara alami. (2) Diperlukan ratusan tahun agar plastik hancur di tanah. (3) Harga botol minum isi ulang kini semakin beragam. (4) Oleh sebab itu, pengurangan plastik sekali pakai sangat mendesak. Kalimat sumbang dalam paragraf tersebut adalah nomor …",
        options: ["(1)", "(2)", "(3)", "(4)", "Tidak ada kalimat sumbang"],
        answer: 2,
        steps: [
          "Gagasan utama paragraf: bahaya sampah plastik yang sulit terurai dan urgensi menguranginya.",
          "Kalimat (3) membahas variasi harga botol isi ulang, tidak menyambung langsung dengan alur paragraf.",
        ],
      },
    ],
  },

  // ==========================================
  // 4. PENGETAHUAN KUANTITATIF (PK) — 3 TOPIK
  // ==========================================
  {
    id: "pk-persen-rasio",
    subtest: "PK",
    title: "Persen Beruntun, Untung-Rugi & Rasio",
    summary: "Persen bertingkat selalu dikalikan faktornya, tidak pernah dijumlah.",
    points: [
      "Naik p% → dikali (1 + p/100). Diskon q% → dikali (1 − q/100).",
      "Rumus cepat dua perubahan beruntun p% dan q%: total = p + q + (p×q)/100.",
      "Persen untung/rugi selalu dihitung dari HARGA BELI (modal), bukan harga jual.",
      "Jika A : B = 2 : 3 dan B : C = 4 : 5, samakan nilai B (KPK 3 dan 4 = 12) → A : B : C = 8 : 12 : 15.",
    ],
    trap: "Harga naik 20% lalu turun 20% TIDAK kembali ke semula, melainkan menjadi 1,2 × 0,8 = 0,96 (turun 4%).",
    questions: [
      {
        id: "pk-pr-1",
        question:
          "Harga sebuah tas dinaikkan 25%, lalu diberikan diskon 20%. Dibandingkan harga semula, harga akhir tas adalah …",
        options: [
          "lebih mahal 5%",
          "lebih mahal 4%",
          "sama dengan harga semula",
          "lebih murah 4%",
          "lebih murah 5%",
        ],
        answer: 2,
        steps: [
          "Naik 25% berarti faktor pengali 1,25; diskon 20% berarti faktor pengali 0,8.",
          "Faktor gabungan = 1,25 × 0,8 = 1,00.",
          "Atau pakai rumus cepat: +25 − 20 + (25 × (−20))/100 = 5 − 5 = 0% (tetap sama).",
        ],
      },
      {
        id: "pk-pr-2",
        question:
          "Pedagang menjual jaket seharga Rp240.000 dan memperoleh keuntungan 20% dari harga beli. Harga beli jaket tersebut adalah …",
        options: ["Rp180.000", "Rp192.000", "Rp200.000", "Rp210.000", "Rp220.000"],
        answer: 2,
        steps: [
          "Harga jual = 120% dari harga beli.",
          "Harga beli = Rp240.000 ÷ 1,2 = Rp200.000.",
          "Jebakan umum: menghitung 20% × Rp240.000 = Rp48.000 lalu mengurangi (hasilnya Rp192.000, salah!).",
        ],
      },
      {
        id: "pk-pr-3",
        question: "Diketahui perbandingan a : b = 2 : 3 dan b : c = 4 : 5. Jika a + b + c = 70, nilai c adalah …",
        options: ["16", "20", "24", "30", "35"],
        answer: 3,
        steps: [
          "Samakan b pada kedua rasio (KPK 3 dan 4 = 12): a : b = 8 : 12 dan b : c = 12 : 15.",
          "Jadi a : b : c = 8 : 12 : 15. Total bagian = 8 + 12 + 15 = 35.",
          "Nilai c = (15 / 35) × 70 = 30.",
        ],
      },
    ],
  },
  {
    id: "pk-aljabar-fungsi",
    subtest: "PK",
    title: "Aljabar, Persamaan Kuadrat & Fungsi",
    summary: "Gunakan identitas kuadrat dan teorema Vieta agar tidak perlu mencari akar satu per satu.",
    points: [
      "(a + b)² = a² + 2ab + b² dan a² − b² = (a − b)(a + b).",
      "Untuk ax² + bx + c = 0 dengan akar x₁, x₂: x₁ + x₂ = −b/a dan x₁·x₂ = c/a.",
      "Fungsi komposisi (f ∘ g)(x) = f(g(x)): kerjakan dari dalam (g dulu, lalu f).",
      "Pertidaksamaan kuadrat: cek pembuat nol lalu uji tanda pada garis bilangan.",
    ],
    trap: "Mengkuadratkan kedua ruas pertidaksamaan tanpa memperhatikan tanda positif/negatif, atau lupa membalik tanda saat dikali negatif.",
    questions: [
      {
        id: "pk-af-1",
        question: "Jika x + y = 9 dan xy = 14, maka nilai x² + y² adalah …",
        options: ["53", "67", "81", "95", "109"],
        answer: 0,
        steps: [
          "Gunakan identitas x² + y² = (x + y)² − 2xy.",
          "Substitusi: 9² − 2(14) = 81 − 28 = 53.",
        ],
      },
      {
        id: "pk-af-2",
        question: "Akar-akar persamaan 2x² − 6x + 3 = 0 adalah p dan q. Nilai p² + q² adalah …",
        options: ["3", "6", "9", "12", "15"],
        answer: 1,
        steps: [
          "Dengan Vieta: p + q = −(−6)/2 = 3 dan pq = 3/2.",
          "p² + q² = (p + q)² − 2pq = 3² − 2(3/2) = 9 − 3 = 6.",
        ],
      },
      {
        id: "pk-af-3",
        question: "Diketahui f(x) = 2x − 1 dan g(x) = x² + 3. Nilai (f ∘ g)(2) adalah …",
        options: ["11", "12", "13", "15", "19"],
        answer: 2,
        steps: [
          "Hitung g(2) terlebih dahulu: g(2) = 2² + 3 = 7.",
          "Masukkan ke f: f(7) = 2(7) − 1 = 13.",
        ],
      },
    ],
  },
  {
    id: "pk-geometri-peluang",
    subtest: "PK",
    title: "Geometri Sudut, Luas & Peluang Dasar",
    summary: "Pecah bangun kompleks menjadi segitiga/persegi dan bedakan permutasi vs kombinasi.",
    points: [
      "Jumlah sudut segitiga = 180°; sudut berpelurus = 180°; sudut bertolak belakang sama besar.",
      "Tripel Pythagoras wajib hafal: (3,4,5), (5,12,13), (8,15,17), (7,24,25) beserta kelipatannya.",
      "Kombinasi (C) jika urutan TIDAK penting (memilih tim); Permutasi (P) jika urutan penting (ketua & wakil).",
      "Peluang kejadian A: P(A) = n(A)/n(S), dan P(komplemen A) = 1 − P(A).",
    ],
    trap: "Menggunakan permutasi saat soal hanya meminta 'memilih 3 siswa dari 8 siswa' tanpa jabatan berbeda.",
    questions: [
      {
        id: "pk-gp-1",
        question: "Sebuah tangga sepanjang 13 m bersandar pada dinding dengan jarak kaki tangga ke dinding 5 m. Tinggi ujung atas tangga dari lantai adalah …",
        options: ["8 m", "10 m", "11 m", "12 m", "14 m"],
        answer: 3,
        steps: [
          "Tangga, dinding, dan lantai membentuk segitiga siku-siku dengan sisi miring 13 m dan alas 5 m.",
          "Pakai tripel Pythagoras (5, 12, 13): tinggi = √(13² − 5²) = √144 = 12 m.",
        ],
      },
      {
        id: "pk-gp-2",
        question: "Dari 6 siswa putra dan 4 siswa putri akan dipilih 3 orang secara acak untuk menjadi panitia. Banyak cara memilih panitia tanpa syarat adalah …",
        options: ["60", "100", "120", "240", "720"],
        answer: 2,
        steps: [
          "Total calon = 6 + 4 = 10 orang. Karena urutan tidak berpengaruh, gunakan kombinasi C(10, 3).",
          "C(10, 3) = (10 × 9 × 8) / (3 × 2 × 1) = 720 / 6 = 120 cara.",
        ],
      },
      {
        id: "pk-gp-3",
        question: "Dua buah dadu dilempar bersamaan satu kali. Peluang muncul jumlah mata dadu sama dengan 7 adalah …",
        options: ["1/12", "1/9", "1/6", "5/36", "7/36"],
        answer: 2,
        steps: [
          "Total ruang sampel n(S) = 6 × 6 = 36.",
          "Pasangan berjumlah 7: (1,6), (2,5), (3,4), (4,3), (5,2), (6,1) → ada 6 kejadian.",
          "P(A) = 6/36 = 1/6.",
        ],
      },
    ],
  },

  // ==========================================
  // 5. LITERASI ILMU PENGETAHUAN (LIP) — 3 TOPIK
  // ==========================================
  {
    id: "lip-gagasan-utama",
    subtest: "LIP",
    title: "Gagasan Utama & Analisis Teks Ilmiah",
    summary: "Gabungkan topik inti dengan sudut pandang utama teks pengetahuan secara objektif.",
    points: [
      "Baca kalimat pertama dan terakhir tiap paragraf untuk memetakan kerangka teks sains/sosial.",
      "Gagasan utama harus mencakup keseluruhan teks, bukan hanya satu contoh atau satu paragraf.",
      "Bedakan fakta empiris (data/hasil riset) dan interpretasi/opini peneliti.",
    ],
    trap: "Opsi yang terlalu spesifik (hanya satu detail percobaan) atau terlalu luas (menggeneralisasi di luar cakupan teks).",
    questions: [
      {
        id: "lip-gu-1",
        passage:
          "Penggunaan pupuk hayati berbasis mikoriza mampu meningkatkan penyerapan fosfor pada tanaman jagung hingga 30%. Selain memperbaiki kesuburan tanah, mikoriza juga membantu akar bertahan lebih baik saat terjadi kekeringan singkat.",
        question: "Gagasan utama yang paling tepat untuk kutipan teks tersebut adalah …",
        options: [
          "Tanaman jagung tidak dapat tumbuh tanpa pupuk kimia.",
          "Mikoriza memberikan manfaat ganda bagi penyerapan hara dan ketahanan tanaman.",
          "Kekeringan selalu menggagalkan panen jagung di Indonesia.",
          "Fosfor adalah satu-satunya unsur hara yang dibutuhkan akar.",
          "Petani diwajibkan mengganti seluruh pupuk dengan mikoriza.",
        ],
        answer: 1,
        steps: [
          "Kalimat 1 membahas peningkatan penyerapan fosfor; kalimat 2 membahas kesuburan tanah dan ketahanan saat kekeringan.",
          "Pilihan B merangkum kedua manfaat tersebut tanpa melebih-lebihkan.",
        ],
      },
      {
        id: "lip-gu-2",
        passage:
          "Banyak kota besar mulai membangun jalur sepeda. Namun, survei menunjukkan jalur itu jarang dipakai karena terputus-putus dan tidak terhubung dengan halte atau stasiun. Di kota yang jalur sepedanya tersambung dengan transportasi umum, jumlah pesepeda naik tiga kali lipat.",
        question: "Simpulan yang paling tepat berdasarkan teks tersebut adalah …",
        options: [
          "Jalur sepeda tidak diminati warga kota besar.",
          "Semakin panjang jalur sepeda, semakin banyak pesepeda.",
          "Jalur sepeda efektif jika terhubung dengan jaringan transportasi umum.",
          "Transportasi umum sebaiknya diganti dengan sepeda.",
          "Survei tentang jalur sepeda tidak dapat dipercaya.",
        ],
        answer: 2,
        steps: [
          "Masalah: jalur jarang dipakai saat terputus. Pembanding: naik 3x lipat saat tersambung ke transportasi umum.",
          "Jadi faktor penentu efektivitas jalur sepeda adalah keterhubungannya (pilihan C).",
        ],
      },
      {
        id: "lip-gu-3",
        passage:
          "Panel surya generasi baru menggunakan lapisan perovskit yang lebih murah diproduksi dibandingkan silikon murni. Kendati efisiensinya di laboratorium sudah menembus 25%, daya tahannya terhadap kelembapan tinggi masih menjadi tantangan utama sebelum diproduksi massal.",
        question: "Manakah pernyataan yang paling sesuai dengan isi bacaan?",
        options: [
          "Panel perovskit sudah menggantikan seluruh panel silikon di pasaran.",
          "Efisiensi panel perovskit masih di bawah 10%.",
          "Biaya produksi perovskit lebih tinggi daripada silikon murni.",
          "Ketahanan terhadap kelembapan masih membatasi produksi massal panel perovskit.",
          "Panel perovskit tidak bisa diuji di laboratorium.",
        ],
        answer: 3,
        steps: [
          "Teks menyatakan biaya perovskit lebih murah, efisiensi sudah 25%, tetapi daya tahan terhadap kelembapan masih menjadi tantangan sebelum produksi massal.",
          "Pilihan D sesuai secara akurat dengan kalimat kedua.",
        ],
      },
    ],
  },
  {
    id: "lip-data-grafik",
    subtest: "LIP",
    title: "Interpretasi Data, Tabel & Infografik Ilmiah",
    summary: "Cek satuan, sumbu grafik, dan tren perubahan sebelum menyimpulkan hubungan variabel.",
    points: [
      "Periksa judul, satuan (persen vs jumlah absolut), dan rentang tahun pada tabel/grafik.",
      "Persentase naik belum tentu jumlah absolut naik jika populasi dasarnya berbeda.",
      "Simpulan data harus didukung angka di teks, hindari kata ekstrem ('selalu', 'pasti', 'semua').",
    ],
    trap: "Tertukar antara persentase pertumbuhan dan nilai absolut tertinggi pada tabel.",
    questions: [
      {
        id: "lip-dg-1",
        passage:
          "Sebuah studi mencatat jumlah pengguna perpustakaan desa pada Januari sebanyak 120 orang, Februari 135 orang, dan Maret melonjak menjadi 310 orang tepat setelah program penukaran kupon baca dengan sembako diluncurkan.",
        question: "Pernyataan yang paling didukung oleh data tersebut adalah …",
        options: [
          "Minat baca warga desa selalu tinggi setiap bulan.",
          "Program insentif sembako mendorong lonjakan kunjungan perpustakaan pada Maret.",
          "Jumlah pengunjung pada April pasti di atas 500 orang.",
          "Perpustakaan desa kekurangan koleksi buku pada Februari.",
          "Warga hanya datang untuk mengambil sembako tanpa meminjam buku.",
        ],
        answer: 1,
        steps: [
          "Kenaikan drastis dari 135 ke 310 terjadi tepat setelah program insentif sembako dimulai.",
          "Opsi A ('selalu'), C ('pasti'), D dan E tidak memiliki bukti dalam data teks.",
        ],
      },
      {
        id: "lip-dg-2",
        passage:
          "Dalam uji coba 4 jenis baterai (W, X, Y, Z), baterai W bertahan 10 jam dengan waktu isi ulang 2 jam. Baterai X bertahan 12 jam dengan isi ulang 4 jam. Baterai Y bertahan 8 jam dengan isi ulang 1 jam. Baterai Z bertahan 12 jam dengan isi ulang 3 jam.",
        question: "Jika pengguna memprioritaskan daya tahan terlama dengan waktu isi ulang tersingkat di antara opsi terlama, baterai yang dipilih adalah …",
        options: ["Baterai W", "Baterai X", "Baterai Y", "Baterai Z", "Baterai W dan Y"],
        answer: 3,
        steps: [
          "Daya tahan terlama adalah 12 jam (dimiliki baterai X dan Z).",
          "Di antara X (4 jam) dan Z (3 jam), waktu isi ulang tersingkat adalah baterai Z.",
        ],
      },
      {
        id: "lip-dg-3",
        passage:
          "Riset iklim menunjukkan suhu rata-rata permukaan laut di wilayah P naik 0,4°C dalam satu dekade, diikuti pemutihan terumbu karang sebesar 18%. Di wilayah Q yang suhunya stabil, pemutihan karang tercatat di bawah 2%.",
        question: "Peran data wilayah Q dalam bacaan tersebut adalah …",
        options: [
          "membuktikan terumbu karang tidak membutuhkan cahaya matahari",
          "menjadi kelompok pembanding untuk menunjukkan dampak kenaikan suhu",
          "menunjukkan wilayah Q lebih luas daripada wilayah P",
          "membantah seluruh hasil pengukuran di wilayah P",
          "menyatakan pemutihan karang hanya terjadi di laut dalam",
        ],
        answer: 1,
        steps: [
          "Wilayah Q bersuhu stabil dengan pemutihan rendah (<2%), sedangkan wilayah P bersuhu naik dengan pemutihan tinggi (18%).",
          "Artinya wilayah Q berfungsi sebagai pembanding (kontrol) untuk memperkuat dugaan pengaruh suhu.",
        ],
      },
    ],
  },
  {
    id: "lip-evaluasi-argumen",
    subtest: "LIP",
    title: "Evaluasi Bukti, Hipotesis & Implikasi Kebijakan",
    summary: "Uji apakah kesimpulan teks sah secara ilmiah dan relevansinya terhadap penerapan nyata.",
    points: [
      "Identifikasi hipotesis awal vs hasil observasi aktual dalam teks.",
      "Pernyataan tersirat (implikasi) harus berakar pada fakta teks, bukan asumsi pribadi.",
      "Jika teks membahas dua sisi (kelebihan dan kekurangan), simpulan harus seimbang.",
    ],
    trap: "Memilih opsi yang terdengar baik secara moral (seharusnya begini), padahal tidak pernah dibahas oleh teks.",
    questions: [
      {
        id: "lip-ea-1",
        passage:
          "Penggunaan plastik biodegradable berbahan pati singkong dapat terurai dalam 6 bulan di fasilitas kompos industri bersuhu 60°C. Namun, jika dibuang ke tempat pembuangan akhir biasa yang minim oksigen, plastik ini tetap membutuhkan bertahun-tahun untuk terurai.",
        question: "Implikasi kebijakan yang paling tepat berdasarkan teks tersebut adalah …",
        options: [
          "Plastik pati singkong harus dilarang peredarannya.",
          "Penggunaan plastik biodegradable perlu diimbangi sistem pengelolaan kompos industri yang memadai.",
          "Tempat pembuangan akhir biasa sudah mampu mengurai plastik dalam 6 bulan.",
          "Semua plastik konvensional lebih ramah lingkungan.",
          "Pati singkong tidak cocok dijadikan bahan kemasan.",
        ],
        answer: 1,
        steps: [
          "Plastik biodegradable hanya cepat terurai di fasilitas kompos bersuhu 60°C, bukan di TPA biasa.",
          "Maka implikasi paling logis adalah perlunya dukungan sistem pengelolaan kompos industri (pilihan B).",
        ],
      },
      {
        id: "lip-ea-2",
        passage:
          "Sebuah artikel populer mengklaim minum kopi 5 cangkir sehari meningkatkan daya ingat berdasarkan survei 20 mahasiswa selama tiga hari. Peneliti independen menilai klaim tersebut belum dapat digeneralisasi ke populasi umum.",
        question: "Alasan metodologis paling kuat yang mendukung penilaian peneliti independen adalah …",
        options: [
          "Mahasiswa tidak menyukai kopi tanpa gula.",
          "Ukuran sampel terlalu kecil, homogen, dan durasi pengamatan terlalu singkat.",
          "Kopi hanya diproduksi di daerah pegunungan.",
          "Survei dilakukan pada siang hari.",
          "Semua mahasiswa memiliki daya ingat yang identik.",
        ],
        answer: 1,
        steps: [
          "Sampel hanya 20 orang (kecil), semuanya mahasiswa (homogen), dan hanya 3 hari (singkat).",
          "Kelemahan sampel dan durasi membuat hasil tidak bisa digeneralisasi ke populasi luas.",
        ],
      },
      {
        id: "lip-ea-3",
        passage:
          "Urban farming di atap gedung perkantoran terbukti menurunkan suhu ruangan di bawahnya hingga 2°C sekaligus menghasilkan sayuran segar. Meski demikian, biaya pemasangan lapisan kedap air dan irigasi awal masih relatif tinggi.",
        question: "Manakah simpulan yang paling seimbang sesuai bacaan?",
        options: [
          "Urban farming di atap gedung sepenuhnya bebas biaya.",
          "Urban farming bermanfaat bagi suhu gedung dan pangan, tetapi memerlukan investasi awal yang cukup besar.",
          "Semua gedung perkantoran wajib menanam sayuran di atap.",
          "Suhu gedung perkantoran tidak dipengaruhi kondisi atap.",
          "Sayuran dari atap gedung memiliki rasa yang berbeda.",
        ],
        answer: 1,
        steps: [
          "Teks memuat manfaat (suhu turun 2°C, sayuran segar) dan kendala (biaya awal tinggi).",
          "Simpulan seimbang harus mencakup kedua sisi tersebut (pilihan B).",
        ],
      },
    ],
  },

  // ==========================================
  // 6. LITERASI BAHASA INGGRIS (LBE) — 3 TOPIK
  // ==========================================
  {
    id: "lbe-main-idea",
    subtest: "LBE",
    title: "Main Idea, Purpose & Tone",
    summary: "Temukan benang merah antarparagraf, bukan detail di satu kalimat saja.",
    points: [
      "Read the first and last sentence of each paragraph to grasp the main idea.",
      "Author's purpose verbs matter: 'to inform' (neutral), 'to persuade' (call to action), 'to compare' (two sides).",
      "Eliminate options that are too narrow (only one example) or too broad (beyond the passage).",
    ],
    trap: "Memilih opsi karena ada kata persis dari teks, padahal opsi itu hanya detail penjelas.",
    questions: [
      {
        id: "lbe-mi-1",
        passage:
          "Urban gardens are becoming common in crowded cities. Besides providing fresh vegetables, they lower the temperature of surrounding buildings and give neighbors a place to meet. Some schools even use them as outdoor classrooms where students learn biology.",
        question: "What is the main idea of the passage?",
        options: [
          "Urban gardens are expensive to maintain.",
          "Schools should replace classrooms with gardens.",
          "Urban gardens offer several benefits to city residents.",
          "Vegetables grown in cities are healthier.",
          "Crowded cities have no space for gardens.",
        ],
        answer: 2,
        steps: [
          "Every sentence lists a positive effect: food, cooler buildings, social space, outdoor learning.",
          "Option C summarizes all of these benefits accurately.",
        ],
      },
      {
        id: "lbe-mi-2",
        passage:
          "Sleep deprivation among teenagers is often blamed on screen time alone. While late-night phone use plays a role, biological shifts in circadian rhythm and early school start times also make it difficult for teens to fall asleep before 11 p.m.",
        question: "What is the author's main purpose in writing the passage?",
        options: [
          "To ban teenagers from using smartphones.",
          "To explain that teen sleep deprivation has multiple causes beyond screen time.",
          "To criticize parents for not setting bedtimes.",
          "To prove that schools should close earlier.",
          "To advertise a new sleep-tracking app.",
        ],
        answer: 1,
        steps: [
          "The author acknowledges screen time ('While late-night phone use plays a role') and adds biological and school schedule factors.",
          "Thus the purpose is to show multiple causes (option B).",
        ],
      },
      {
        id: "lbe-mi-3",
        passage:
          "Coral reefs cover less than 1% of the ocean floor, yet they support about 25% of all marine species. Protecting these ecosystems is urgent as warming waters threaten their survival.",
        question: "The tone of the passage is best described as …",
        options: [
          "humorous and casual",
          "informative yet urgent",
          "indifferent and bored",
          "sarcastic and critical",
          "doubtful and confused",
        ],
        answer: 1,
        steps: [
          "The first sentence gives factual statistics (informative).",
          "The second sentence uses 'urgent' and 'threaten their survival', showing urgency.",
        ],
      },
    ],
  },
  {
    id: "lbe-inference",
    subtest: "LBE",
    title: "Inference & Author's Attitude",
    summary: "Simpulan tersirat harus 100% berakar pada bukti teks dan hindari kata ekstrem.",
    points: [
      "Watch out for contrast signals: 'however', 'nevertheless', 'despite', 'whereas'.",
      "Extreme modifiers like 'always', 'never', 'all', 'impossible' are usually wrong.",
      "Inference = what must be true based on the text, not your outside knowledge.",
    ],
    trap: "Menggunakan pengetahuan pribadi di luar teks untuk membenarkan opsi yang tidak didukung bacaan.",
    questions: [
      {
        id: "lbe-inf-1",
        passage:
          "The new bus lane was supposed to shorten travel time. However, because many drivers ignore the rule and park in the lane, buses are still stuck in traffic during rush hour.",
        question: "It can be inferred from the passage that …",
        options: [
          "the bus lane has been removed.",
          "buses never use the new lane.",
          "drivers are always fined for parking in the lane.",
          "the bus lane would work better if the rule were enforced.",
          "rush hour traffic has disappeared.",
        ],
        answer: 3,
        steps: [
          "The lane fails specifically because drivers ignore the rule and park there.",
          "Therefore, enforcing the rule would likely improve bus travel time (option D).",
        ],
      },
      {
        id: "lbe-inf-2",
        passage:
          "Although remote work was expected to reduce productivity, several studies found that output remained stable while employees reported higher job satisfaction. Managers, however, noted that spontaneous collaboration declined.",
        question: "What can be inferred from the passage?",
        options: [
          "Remote work always improves productivity.",
          "Employees dislike working from home.",
          "Remote work brings both benefits and drawbacks.",
          "Managers want to end remote work immediately.",
          "Collaboration is impossible online.",
        ],
        answer: 2,
        steps: [
          "Positives: stable output and higher job satisfaction. Drawback: less spontaneous collaboration.",
          "Option C captures both sides without extreme words like 'always' or 'impossible'.",
        ],
      },
      {
        id: "lbe-inf-3",
        passage:
          "Library membership surged by 40% after the city waived late-return fines. Interestingly, the number of overdue books did not increase as critics had feared.",
        question: "Which statement is best supported by the passage?",
        options: [
          "Critics' fears about overdue books proved unfounded in this case.",
          "All books are now returned on the exact same day.",
          "The library lost all its funding after removing fines.",
          "People only joined the library to avoid paying taxes.",
          "Overdue books doubled after fines were waived.",
        ],
        answer: 0,
        steps: [
          "Critics feared overdue books would rise, yet 'the number of overdue books did not increase'.",
          "Therefore, their fears were not supported by the outcome (option A).",
        ],
      },
    ],
  },
  {
    id: "lbe-vocab-reference",
    subtest: "LBE",
    title: "Vocabulary in Context & Pronoun Reference",
    summary: "Gunakan petunjuk konteks kalimat sebelum dan sesudah kata yang ditanyakan.",
    points: [
      "Look for context clues: definitions, synonyms, antonyms ('unlike', 'whereas'), or examples.",
      "Replace the target word with each option and read the sentence aloud in your head.",
      "For pronoun reference ('it', 'they', 'this', 'which'), check singular/plural agreement with prior nouns.",
    ],
    trap: "Memilih arti kata yang paling sering dipakai sehari-hari, padahal konteks kalimat memakai arti sekunder.",
    questions: [
      {
        id: "lbe-vr-1",
        passage:
          "The scientist remained skeptical of the early results until three independent labs replicated the experiment and obtained identical data.",
        question: 'The word "replicated" is closest in meaning to …',
        options: ["rejected", "repeated", "funded", "published", "simplified"],
        answer: 1,
        steps: [
          "Other labs performed the same experiment and got identical data.",
          "In scientific context, 'replicated' means repeated or reproduced.",
        ],
      },
      {
        id: "lbe-vr-2",
        passage:
          "Mangrove forests act as natural barriers against coastal erosion. By trapping sediment with their dense roots, they stabilize shorelines and protect nearby villages.",
        question: 'The word "they" in the second sentence refers to …',
        options: [
          "coastal erosion",
          "dense roots",
          "mangrove forests",
          "nearby villages",
          "sediments",
        ],
        answer: 2,
        steps: [
          "'their dense roots' belongs to mangrove forests, and the plural subject stabilizing shorelines is 'mangrove forests'.",
          "Notice 'coastal erosion' is singular, while 'they' is plural.",
        ],
      },
      {
        id: "lbe-vr-3",
        passage:
          "Unlike the arid desert regions to the west, the coastal valley enjoys abundant rainfall throughout the growing season.",
        question: 'Based on the contrast clue, the word "arid" most likely means …',
        options: ["very dry", "extremely cold", "densely populated", "mountainous", "fertile"],
        answer: 0,
        steps: [
          "The signal word 'Unlike' contrasts 'arid desert regions' with 'abundant rainfall'.",
          "The opposite of abundant rainfall is very dry (option A).",
        ],
      },
    ],
  },

  // ==========================================
  // 7. PENALARAN MATEMATIKA (PM) — 3 TOPIK
  // ==========================================
  {
    id: "pm-soal-cerita",
    subtest: "PM",
    title: "Model Persamaan & Soal Cerita Kontekstual",
    summary: "Separuh soal PM selesai begitu cerita berhasil diterjemahkan ke persamaan.",
    points: [
      "Tetapkan variabel untuk hal yang ditanyakan sebelum menyusun persamaan.",
      '"A dua kali lebih banyak dari B" → A = 2B; "A lebih banyak 2 dari B" → A = B + 2.',
      "Samakan seluruh satuan terlebih dahulu (menit vs jam, cm vs m, ribuan vs jutaan).",
      "Cek kewajaran hasil akhir terhadap logika cerita.",
    ],
    trap: 'Tertukar antara "dua kali lebih banyak" (×2) dan "lebih banyak dua" (+2) pada soal umur atau harga.',
    questions: [
      {
        id: "pm-sc-1",
        question:
          "Umur ayah sekarang tiga kali umur Budi. Sepuluh tahun lagi, jumlah umur mereka 76 tahun. Umur ayah sekarang adalah …",
        options: ["36 tahun", "39 tahun", "42 tahun", "45 tahun", "48 tahun"],
        answer: 2,
        steps: [
          "Misal umur Budi = b, maka umur ayah = 3b.",
          "Sepuluh tahun lagi: (b + 10) + (3b + 10) = 76 → 4b + 20 = 76 → 4b = 56 → b = 14.",
          "Umur ayah sekarang = 3 × 14 = 42 tahun.",
        ],
      },
      {
        id: "pm-sc-2",
        question:
          "Harga 3 buku dan 2 pulpen adalah Rp36.000, sedangkan harga 1 buku dan 2 pulpen adalah Rp20.000. Harga 2 buku dan 1 pulpen adalah …",
        options: ["Rp18.000", "Rp20.000", "Rp22.000", "Rp24.000", "Rp26.000"],
        answer: 2,
        steps: [
          "3b + 2p = 36.000 dan b + 2p = 20.000.",
          "Kurangkan kedua persamaan: 2b = 16.000 → b = 8.000.",
          "Substitusi ke b + 2p = 20.000 → 2p = 12.000 → p = 6.000.",
          "Maka 2b + p = 2(8.000) + 6.000 = Rp22.000.",
        ],
      },
      {
        id: "pm-sc-3",
        question:
          "Sebuah tandon air diisi penuh oleh pompa A dalam 6 jam dan oleh pompa B dalam 3 jam. Jika keduanya dinyalakan bersamaan sejak kosong, tandon penuh dalam …",
        options: ["1,5 jam", "2 jam", "2,5 jam", "4,5 jam", "9 jam"],
        answer: 1,
        steps: [
          "Debit A = 1/6 bagian/jam, debit B = 1/3 bagian/jam.",
          "Gabungan = 1/6 + 1/3 = 3/6 = 1/2 bagian/jam.",
          "Waktu penuh = 1 ÷ (1/2) = 2 jam.",
        ],
      },
    ],
  },
  {
    id: "pm-rata-kecepatan",
    subtest: "PM",
    title: "Rata-Rata Gabungan & Kecepatan Rata-Rata",
    summary: "Rata-rata gabungan pakai bobot jumlah data; kecepatan bolak-balik pakai rata-rata harmonik.",
    points: [
      "Rata-rata gabungan = (n₁·x̄₁ + n₂·x̄₂) / (n₁ + n₂).",
      "Kecepatan rata-rata jarak sama pergi v₁ dan pulang v₂ = 2·v₁·v₂ / (v₁ + v₂).",
      "Selalu ingat: kecepatan rata-rata = Total Jarak ÷ Total Waktu, bukan (v₁ + v₂)/2.",
    ],
    trap: "Menjumlahkan dua rata-rata lalu dibagi dua saat jumlah anggotanya berbeda (atau saat waktu tempuhnya berbeda).",
    questions: [
      {
        id: "pm-rk-1",
        question:
          "Kelas A berisi 20 siswa dengan rata-rata nilai 75, sedangkan kelas B berisi 30 siswa dengan rata-rata nilai 80. Rata-rata nilai gabungan kedua kelas adalah …",
        options: ["77", "77,5", "78", "78,5", "79"],
        answer: 2,
        steps: [
          "Total nilai A = 20 × 75 = 1.500; Total nilai B = 30 × 80 = 2.400.",
          "Rata-rata gabungan = (1.500 + 2.400) ÷ (20 + 30) = 3.900 ÷ 50 = 78.",
        ],
      },
      {
        id: "pm-rk-2",
        question:
          "Raka bersepeda ke sekolah dengan kecepatan 30 km/jam dan pulang lewat jalan yang sama dengan kecepatan 60 km/jam. Kecepatan rata-rata Raka untuk seluruh perjalanan adalah …",
        options: ["36 km/jam", "40 km/jam", "42 km/jam", "45 km/jam", "50 km/jam"],
        answer: 1,
        steps: [
          "Karena jarak pergi dan pulang sama, gunakan rumus 2ab / (a + b).",
          "v = (2 × 30 × 60) / (30 + 60) = 3.600 / 90 = 40 km/jam.",
        ],
      },
      {
        id: "pm-rk-3",
        question:
          "Rata-rata nilai 8 siswa adalah 76. Setelah 2 siswa mengikuti ujian susulan, rata-ratanya menjadi 78. Rata-rata nilai kedua siswa susulan tersebut adalah …",
        options: ["82", "84", "86", "88", "90"],
        answer: 2,
        steps: [
          "Total nilai awal 8 siswa = 8 × 76 = 608.",
          "Total nilai 10 siswa = 10 × 78 = 780.",
          "Jumlah nilai 2 siswa susulan = 780 − 608 = 172, sehingga rata-ratanya = 172 ÷ 2 = 86.",
        ],
      },
    ],
  },
  {
    id: "pm-optimasi-tabel",
    subtest: "PM",
    title: "Optimasi Biaya, Paket & Analisis Tabel",
    summary: "Bandingkan biaya total per skenario (satuan vs paket) dan cek syarat minimum dalam tabel.",
    points: [
      "Hitung total biaya setiap opsi paket secara utuh, jangan hanya membandingkan harga satuan.",
      "Perhatikan syarat batas (misal: minimal pembelian, kapasitas maksimal kendaraan, atau kuota kursi).",
      "Untuk soal jadwal/antrean, buat garis waktu sederhana agar tidak ada tumpang tindih.",
    ],
    trap: "Memilih paket dengan harga per unit termurah padahal sisa kuotanya terbuang dan total bayarnya lebih mahal.",
    questions: [
      {
        id: "pm-ot-1",
        question:
          "Sebuah rombongan berisi 42 orang akan menyewa minibus berkapasitas 12 orang (Rp600.000/unit) atau mobil berkapasitas 7 orang (Rp380.000/unit). Biaya sewa termurah untuk mengangkut seluruh rombongan adalah …",
        options: ["Rp2.100.000", "Rp2.180.000", "Rp2.220.000", "Rp2.280.000", "Rp2.400.000"],
        answer: 1,
        steps: [
          "Cek kombinasi pas untuk 42 orang: 3 minibus (36 orang) + 1 mobil (6 orang) = 42 kursi, biaya = 3(600.000) + 380.000 = Rp2.180.000.",
          "Bandingkan dengan 4 minibus = Rp2.400.000 atau 6 mobil = Rp2.280.000.",
          "Kombinasi 3 minibus + 1 mobil paling hemat (Rp2.180.000).",
        ],
      },
      {
        id: "pm-ot-2",
        question:
          "Paket A berisi 5 buku seharga Rp45.000, Paket B berisi 3 buku seharga Rp28.500, dan harga satuan Rp10.500. Untuk membeli tepat 11 buku, biaya minimum yang harus dibayar adalah …",
        options: ["Rp100.500", "Rp102.000", "Rp103.500", "Rp105.000", "Rp109.500"],
        answer: 0,
        steps: [
          "Kombinasi 1: 2 Paket A (10 buku) + 1 satuan = 90.000 + 10.500 = Rp100.500.",
          "Kombinasi 2: 1 Paket A (5) + 2 Paket B (6) = 45.000 + 57.000 = Rp102.000.",
          "Biaya minimum adalah Rp100.500.",
        ],
      },
      {
        id: "pm-ot-3",
        question:
          "Tarif parkir sebuah gedung adalah Rp5.000 untuk 2 jam pertama dan Rp2.000 untuk setiap jam berikutnya (dibulatkan ke atas). Jika Dika parkir selama 5 jam 20 menit, biaya parkirnya adalah …",
        options: ["Rp11.000", "Rp13.000", "Rp15.000", "Rp17.000", "Rp19.000"],
        answer: 1,
        steps: [
          "5 jam 20 menit dibulatkan ke atas menjadi 6 jam.",
          "2 jam pertama = Rp5.000; sisa 4 jam berikutnya = 4 × Rp2.000 = Rp8.000.",
          "Total biaya = Rp5.000 + Rp8.000 = Rp13.000.",
        ],
      },
    ],
  },
];

/** Soal pilihan ganda A–E datar untuk kompatibilitas & ringkasan latihan cepat. */
export interface PracticeQuestion {
  id: string;
  subtest: SubtestId;
  topicId?: string;
  passage?: string;
  question: string;
  options: readonly [string, string, string, string, string];
  answer: number;
  explanation: string;
}

export const LATIHAN: PracticeQuestion[] = MATERI.flatMap((m) =>
  m.questions.map((q) => ({
    id: q.id,
    subtest: m.subtest,
    topicId: m.id,
    ...(q.passage !== undefined ? { passage: q.passage } : {}),
    question: q.question,
    options: q.options,
    answer: q.answer,
    explanation: q.steps.join(" "),
  })),
);
