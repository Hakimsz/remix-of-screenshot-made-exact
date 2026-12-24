import type { SubtestId } from "./types";

export interface Materi {
  id: string;
  subtest: SubtestId;
  title: string;
  summary: string;
  points: string[];
  trap: string;
  example?: string;
}

export const MATERI: Materi[] = [
  {
    id: "pu-implikasi",
    subtest: "PU",
    title: "Jebakan Implikasi, Silogisme & Ingkaran",
    summary: "Kunci soal logika: cuma kontraposisi yang setara dengan implikasi awal.",
    points: [
      "p → q setara dengan ~q → ~p (kontraposisi).",
      "p → q TIDAK setara dengan q → p (konvers) maupun ~p → ~q (invers).",
      'Ingkaran p → q adalah p ∧ ~q ("p terjadi tetapi q tidak").',
      'Ingkaran "semua A adalah B" = "ada A yang bukan B". Ingkaran "ada/beberapa" = "semua ... tidak".',
      "Silogisme: p → q dan q → r, maka p → r. Modus ponens: p → q, p ∴ q. Modus tollens: p → q, ~q ∴ ~p.",
    ],
    trap: '"Jika hujan maka jalan basah. Jalan basah." Kesimpulan "hujan" itu SALAH — jalan bisa basah karena hal lain. Dari q benar, p tidak bisa disimpulkan.',
    example:
      '"Jika rajin latihan maka skor naik. Skor Dita tidak naik." ∴ Dita tidak rajin latihan (modus tollens).',
  },
  {
    id: "pu-sebab-akibat",
    subtest: "PU",
    title: "Memperkuat & Memperlemah Argumen",
    summary: "Cari asumsi yang menghubungkan data dengan kesimpulan.",
    points: [
      "Tentukan dulu kesimpulan penulis, baru cari data pendukungnya.",
      "Pernyataan memperkuat = menambah bukti atau menutup celah asumsi.",
      "Pernyataan memperlemah = menunjukkan penyebab lain atau contoh yang berlawanan.",
      "Korelasi belum tentu sebab-akibat: dua hal naik bersamaan bisa dipengaruhi faktor ketiga.",
    ],
    trap: "Pilihan yang benar faktanya tetapi tidak menyentuh kesimpulan adalah pengecoh. Yang ditanya dampaknya ke argumen, bukan kebenarannya.",
  },
  {
    id: "ppu-makna-konteks",
    subtest: "PPU",
    title: "Makna Kata Sesuai Konteks & Kata Rujukan",
    summary: "Jawaban ada di kalimat sekitar, bukan di hafalan kamus.",
    points: [
      "Ganti kata yang ditanya dengan tiap pilihan, lalu cek mana yang tidak mengubah makna kalimat.",
      "Kata rujukan (ini, itu, tersebut, -nya) hampir selalu merujuk ke hal yang disebut SEBELUMNYA.",
      'Hubungan antarparagraf: lihat kata penanda seperti "namun" (pertentangan), "oleh karena itu" (akibat), "selain itu" (penambahan).',
    ],
    trap: 'Sinonim versi kamus sering jadi pengecoh. Kata "menekan" dalam "menekan angka inflasi" berarti mengurangi, bukan menindih.',
  },
  {
    id: "pbm-konjungsi-haram",
    subtest: "PBM",
    title: "Pasangan Konjungsi Haram Kalimat Efektif",
    summary:
      "Dua konjungsi dalam satu kalimat majemuk bertingkat membuat kalimat tidak punya induk.",
    points: [
      "HARAM: meskipun/walaupun … tetapi/namun • karena … maka/sehingga • jika … maka • bukan … tetapi • tidak … melainkan • baik … ataupun • antara … dengan.",
      "BENAR: bukan … melainkan • tidak … tetapi • baik … maupun • antara … dan • tidak hanya … tetapi juga.",
      'Cukup pakai SATU konjungsi: "Meskipun hujan, ia tetap berangkat."',
      'Subjek tidak boleh diawali kata depan: "Bagi siswa yang terlambat harap lapor" → "Siswa yang terlambat harap lapor".',
    ],
    trap: '"Karena sakit, maka ia tidak masuk" terdengar wajar, tetapi tidak efektif. Buang "maka".',
    example:
      'Salah: "Meskipun lelah, tetapi ia tetap belajar." Benar: "Meskipun lelah, ia tetap belajar."',
  },
  {
    id: "pbm-ejaan",
    subtest: "PBM",
    title: "di- Awalan vs di Kata Depan",
    summary: "Cek cepat: bisa diubah jadi me-? Berarti disambung.",
    points: [
      "di- + kata kerja → disambung: ditulis, dibaca, dikerjakan (bisa jadi menulis, membaca).",
      "di + tempat/waktu → dipisah: di rumah, di atas, di antara, di mana, di sana.",
      'Partikel "pun" dipisah (apa pun, siapa pun) kecuali konjungsi baku: walaupun, meskipun, adapun, bagaimanapun.',
    ],
    trap: '"Dimana" dan "diantara" salah. Yang baku: "di mana" dan "di antara".',
  },
  {
    id: "pk-persen-bertingkat",
    subtest: "PK",
    title: "Trik Persentase Bertingkat",
    summary: "Persen beruntun tidak boleh langsung dijumlah.",
    points: [
      "Perubahan a% lalu b% → total = a + b + (a × b)/100 (pakai tanda minus untuk penurunan).",
      "Naik 20% lalu naik 10% → 20 + 10 + 2 = naik 32%.",
      "Naik 20% lalu turun 20% → 20 − 20 − 4 = turun 4% (bukan kembali ke awal).",
      "Diskon 50% + 20% → −50 − 20 + 10 = diskon 60%, bukan 70%.",
    ],
    trap: "Diskon bertingkat selalu LEBIH KECIL dari jumlah persennya, karena diskon kedua dihitung dari harga yang sudah turun.",
    example: "Harga Rp200.000 diskon 50% + 20% → bayar 40% × 200.000 = Rp80.000.",
  },
  {
    id: "pk-banding-kuantitas",
    subtest: "PK",
    title: "Soal Perbandingan Kuantitas P vs Q",
    summary: 'Uji dengan angka-angka "aneh" sebelum yakin.',
    points: [
      "Coba minimal 4 jenis angka: positif, negatif, nol, dan pecahan antara 0 dan 1.",
      'Jika hasil perbandingan berubah-ubah → jawabannya "hubungan tidak dapat ditentukan".',
      "Sederhanakan dulu kedua ruas (coret bagian yang sama) sebelum menghitung.",
    ],
    trap: "x² belum tentu lebih besar dari x. Untuk x = ½, x² = ¼ justru lebih kecil.",
  },
  {
    id: "lbi-gagasan-utama",
    subtest: "LBI",
    title: "Menemukan Gagasan Utama dengan Cepat",
    summary: "Gagasan utama adalah hal yang dijelaskan oleh semua kalimat lain.",
    points: [
      "Cek kalimat pertama (deduktif) dan kalimat terakhir (induktif) lebih dulu.",
      "Kalimat utama bersifat umum; kalimat penjelas berisi contoh, data, atau alasan.",
      "Simpulan harus didukung seluruh teks, bukan satu paragraf saja.",
      "Judul yang baik mencakup topik + fokus pembahasan.",
    ],
    trap: "Pilihan yang terlalu luas (melebihi isi teks) atau terlalu sempit (cuma satu detail) sama-sama salah.",
  },
  {
    id: "lbe-inference",
    subtest: "LBE",
    title: "Main Idea, Inference & Signal Words",
    summary: "Inference = tidak tertulis langsung, tetapi pasti benar berdasarkan teks.",
    points: [
      "Main idea: baca kalimat pertama & terakhir tiap paragraf, lalu cari benang merahnya.",
      'Inference ("it can be inferred…"): pilih yang didukung bukti di teks, bukan opini pribadimu.',
      "Signal words: however/yet (kontras), therefore/thus (akibat), moreover/furthermore (penambahan), for instance (contoh).",
      "Vocabulary in context: tebak dari kalimat sekitar, lalu substitusikan pilihan jawabannya.",
    ],
    trap: "Pilihan dengan kata ekstrem (always, never, all, only) jarang benar kecuali teks menyatakannya secara tegas.",
  },
  {
    id: "pm-kecepatan-rata",
    subtest: "PM",
    title: "Kecepatan Rata-rata & Rata-rata Gabungan",
    summary: "Rata-rata dari rata-rata hampir selalu jebakan.",
    points: [
      "Kecepatan rata-rata = total jarak ÷ total waktu.",
      "Jika jarak pergi = jarak pulang dengan kecepatan a dan b → rata-rata = 2ab ÷ (a + b).",
      "Rata-rata gabungan = (n₁·x̄₁ + n₂·x̄₂) ÷ (n₁ + n₂) — perhatikan jumlah anggotanya.",
    ],
    trap: "Pergi 60 km/jam, pulang 40 km/jam → rata-rata BUKAN 50, melainkan 2·60·40 ÷ 100 = 48 km/jam.",
    example:
      "Kelas A (20 siswa) rata-rata 80, kelas B (30 siswa) rata-rata 70 → gabungan = (1600 + 2100) ÷ 50 = 74.",
  },
  {
    id: "pm-soal-cerita",
    subtest: "PM",
    title: "Menerjemahkan Soal Cerita ke Persamaan",
    summary: "Separuh soal PM selesai begitu persamaannya benar.",
    points: [
      "Tulis yang diketahui dan yang ditanya; beri nama variabel untuk hal yang ditanya.",
      '"Lebih dari" → +, "kurang dari" → −, "kali lipat" → ×, "per" → ÷.',
      "Cek satuan sebelum menghitung (menit vs jam, cm vs m, ribuan vs jutaan).",
      "Baca tabel/grafik: perhatikan judul sumbu dan satuannya dulu.",
    ],
    trap: '"A dua kali lebih banyak dari B" berarti A = 2B, sedangkan "A lebih banyak 2 dari B" berarti A = B + 2.',
  },
];

/** Soal pilihan ganda A–E. `answer` adalah indeks opsi yang benar (0 = A). */
export interface PracticeQuestion {
  id: string;
  subtest: SubtestId;
  passage?: string;
  question: string;
  options: readonly [string, string, string, string, string];
  answer: number;
  explanation: string;
}

export const OPTION_LETTERS = ["A", "B", "C", "D", "E"] as const;

export const LATIHAN: PracticeQuestion[] = [
  {
    id: "lat-pu-1",
    subtest: "PU",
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
    explanation:
      'Modus tollens: p → q dan ~q, maka ~p. "Tidak naik" belum tentu "turun" (bisa tetap), jadi yang pasti hanya "harga BBM tidak naik".',
  },
  {
    id: "lat-pu-2",
    subtest: "PU",
    question: 'Ingkaran dari pernyataan "Semua siswa kelas XII mengikuti tryout" adalah …',
    options: [
      "Semua siswa kelas XII tidak mengikuti tryout.",
      "Tidak ada siswa kelas XII yang mengikuti tryout.",
      "Ada siswa kelas XII yang tidak mengikuti tryout.",
      "Ada siswa kelas XII yang mengikuti tryout.",
      "Beberapa siswa kelas XI mengikuti tryout.",
    ],
    answer: 2,
    explanation:
      'Ingkaran "semua A adalah B" adalah "ada A yang bukan B". Cukup satu siswa yang tidak ikut untuk membuat pernyataan awal salah.',
  },
  {
    id: "lat-pu-3",
    subtest: "PU",
    question:
      "Data menunjukkan penjualan es krim dan jumlah kasus orang tenggelam naik pada bulan yang sama. Seorang penulis menyimpulkan bahwa makan es krim menyebabkan orang tenggelam. Pernyataan yang paling MEMPERLEMAH simpulan itu adalah …",
    options: [
      "Es krim mengandung banyak gula.",
      "Penjualan es krim tahun ini lebih tinggi daripada tahun lalu.",
      "Sebagian korban tenggelam adalah anak-anak.",
      "Kedua hal itu sama-sama naik pada musim panas, saat lebih banyak orang berenang.",
      "Penjual es krim banyak berjualan di kota besar.",
    ],
    answer: 3,
    explanation:
      "Simpulan dilemahkan dengan menunjukkan faktor ketiga (musim panas) yang menjelaskan keduanya. Korelasi belum tentu sebab-akibat.",
  },
  {
    id: "lat-ppu-1",
    subtest: "PPU",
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
    explanation:
      'Petunjuk konteks: "pesanan menurun" dan "hingga akhir tahun" menandakan karyawan tidak bekerja untuk sementara waktu, bukan diberi rumah.',
  },
  {
    id: "lat-ppu-2",
    subtest: "PPU",
    question:
      '"Curah hujan tahun ini jauh di bawah normal. …, produksi padi di sejumlah daerah menurun." Kata penghubung yang tepat untuk melengkapi kalimat tersebut adalah …',
    options: ["Namun", "Selain itu", "Akibatnya", "Sebaliknya", "Misalnya"],
    answer: 2,
    explanation:
      "Kalimat kedua adalah akibat dari kalimat pertama (hujan kurang → produksi turun), sehingga dipakai penanda hubungan akibat.",
  },
  {
    id: "lat-pbm-1",
    subtest: "PBM",
    question:
      '"Ia bukan malas, … kurang tidur." Kata yang tepat untuk melengkapi kalimat tersebut adalah …',
    options: ["tetapi", "melainkan", "namun", "sedangkan", "padahal"],
    answer: 1,
    explanation:
      'Pasangan baku: bukan … melainkan, dan tidak … tetapi. "Bukan … tetapi" tidak baku.',
  },
  {
    id: "lat-pbm-2",
    subtest: "PBM",
    question: "Penulisan kata yang tepat terdapat pada kalimat …",
    options: [
      "Buku itu di simpan diatas meja.",
      "Buku itu disimpan diatas meja.",
      "Buku itu disimpan di atas meja.",
      "Buku itu di simpan di atas meja.",
      "Buku itu di-simpan di atas meja.",
    ],
    answer: 2,
    explanation:
      '"disimpan" adalah kata kerja pasif (bisa jadi "menyimpan") sehingga disambung; "di atas" menunjukkan tempat sehingga dipisah.',
  },
  {
    id: "lat-pbm-3",
    subtest: "PBM",
    question: "Kalimat berikut yang efektif adalah …",
    options: [
      "Meskipun hujan deras, tetapi panitia tetap melanjutkan acara.",
      "Bagi peserta yang terlambat tidak diperkenankan masuk ruangan.",
      "Penelitian itu membahas tentang dampak media sosial.",
      "Karena datanya belum lengkap, penerbitan laporan itu ditunda.",
      "Para hadirin sekalian dimohon berdiri.",
    ],
    answer: 3,
    explanation:
      'A memakai konjungsi ganda, B tidak bersubjek karena diawali "bagi", C boros kata ("membahas tentang"), dan E menjamakkan dua kali ("para … sekalian").',
  },
  {
    id: "lat-pk-1",
    subtest: "PK",
    question:
      "Sebuah jaket seharga Rp500.000 mendapat diskon 30%, lalu diskon tambahan 10% dari harga setelah diskon pertama. Harga yang harus dibayar adalah …",
    options: ["Rp300.000", "Rp315.000", "Rp320.000", "Rp335.000", "Rp350.000"],
    answer: 1,
    explanation:
      "Sisa bayar = 70% × 90% = 63%. Jadi 63% × 500.000 = Rp315.000. Diskonnya 37%, bukan 40%.",
  },
  {
    id: "lat-pk-2",
    subtest: "PK",
    question:
      "Diketahui 0 < x < 1. Jika P = x² dan Q = x, hubungan yang benar antara P dan Q adalah …",
    options: ["P > Q", "Q > P", "P = Q", "P = 2Q", "Hubungan P dan Q tidak dapat ditentukan."],
    answer: 1,
    explanation:
      "Mengalikan bilangan positif dengan pecahan di antara 0 dan 1 membuatnya lebih kecil: x² = x · x < x. Contoh x = ½ → x² = ¼.",
  },
  {
    id: "lat-pk-3",
    subtest: "PK",
    question:
      "Uang saku Dimas naik 10% pada bulan Januari, lalu turun 10% pada bulan Februari. Dibandingkan sebelum Januari, uang saku Dimas sekarang …",
    options: ["sama saja", "naik 1%", "turun 1%", "turun 2%", "turun 10%"],
    answer: 2,
    explanation: "1,1 × 0,9 = 0,99 → turun 1%. Dengan rumus: 10 − 10 − (10 × 10)/100 = −1%.",
  },
  {
    id: "lat-lbi-1",
    subtest: "LBI",
    passage:
      "Banyak orang mengira tidur siang hanya membuang waktu. Padahal, sejumlah penelitian menunjukkan bahwa tidur siang selama 15–20 menit dapat memulihkan konsentrasi dan memperbaiki suasana hati. Tidur siang yang terlalu lama justru membuat tubuh lemas dan mengganggu tidur malam. Dengan durasi yang tepat, tidur siang menjadi cara sederhana untuk menjaga produktivitas.",
    question: "Gagasan utama paragraf tersebut adalah …",
    options: [
      "Tidur siang hanya membuang waktu.",
      "Tidur siang terlalu lama membuat tubuh lemas.",
      "Tidur siang berdurasi singkat bermanfaat bagi produktivitas.",
      "Penelitian tentang tidur siang masih sedikit.",
      "Tidur malam lebih penting daripada tidur siang.",
    ],
    answer: 2,
    explanation:
      "Kalimat terakhir merangkum seluruh paragraf (pola induktif). B hanya satu detail, sedangkan A adalah anggapan yang justru dibantah penulis.",
  },
  {
    id: "lat-lbi-2",
    subtest: "LBI",
    passage:
      "Program bank sampah di Kelurahan Sukamaju awalnya hanya diikuti dua puluh keluarga. Setelah pengurus mengizinkan tabungan sampah ditukar dengan sembako, jumlah anggota melonjak menjadi tiga ratus keluarga dalam setahun. Volume sampah yang dikirim ke tempat pembuangan akhir pun berkurang hampir sepertiganya.",
    question: "Simpulan yang paling sesuai dengan teks tersebut adalah …",
    options: [
      "Warga Sukamaju tidak peduli pada kebersihan lingkungan.",
      "Insentif yang langsung terasa mendorong warga ikut memilah sampah.",
      "Bank sampah selalu berhasil di setiap kelurahan.",
      "Sembako lebih penting daripada kebersihan lingkungan.",
      "Tempat pembuangan akhir di Sukamaju akan segera ditutup.",
    ],
    answer: 1,
    explanation:
      'Lonjakan anggota terjadi setelah ada penukaran sembako, jadi insentiflah pendorongnya. C terlalu luas ("selalu", "setiap") dan E tidak didukung teks.',
  },
  {
    id: "lat-lbe-1",
    subtest: "LBE",
    passage:
      "Urban gardens are becoming common in crowded cities. Besides providing fresh vegetables, they lower the temperature of surrounding buildings and give neighbors a place to meet. Some schools even use them as outdoor classrooms where students learn biology by growing their own food.",
    question: "What is the main idea of the passage?",
    options: [
      "Urban gardens are expensive to maintain.",
      "Schools should replace classrooms with gardens.",
      "Urban gardens offer several benefits to city residents.",
      "Vegetables grown in cities are healthier.",
      "Crowded cities have no space for gardens.",
    ],
    answer: 2,
    explanation:
      "Every sentence lists a different benefit (food, cooler buildings, social space, learning), so the main idea is that urban gardens bring several benefits.",
  },
  {
    id: "lat-lbe-2",
    subtest: "LBE",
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
    explanation:
      "The lane fails because drivers ignore the rule, so enforcing it would likely help. Options with extreme words (never, always) are not supported by the text.",
  },
  {
    id: "lat-pm-1",
    subtest: "PM",
    question:
      "Kelas A berisi 20 siswa dengan rata-rata nilai 75, sedangkan kelas B berisi 30 siswa dengan rata-rata nilai 80. Rata-rata nilai gabungan kedua kelas adalah …",
    options: ["77", "77,5", "78", "78,5", "79"],
    answer: 2,
    explanation:
      "(20 × 75 + 30 × 80) ÷ 50 = (1.500 + 2.400) ÷ 50 = 78. Bukan 77,5 karena jumlah siswanya berbeda.",
  },
  {
    id: "lat-pm-2",
    subtest: "PM",
    question:
      "Raka bersepeda ke sekolah dengan kecepatan 30 km/jam dan pulang lewat jalan yang sama dengan kecepatan 60 km/jam. Kecepatan rata-rata Raka untuk seluruh perjalanan adalah …",
    options: ["36 km/jam", "40 km/jam", "42 km/jam", "45 km/jam", "50 km/jam"],
    answer: 1,
    explanation:
      "Jarak sama → rata-rata = 2ab ÷ (a + b) = 2 × 30 × 60 ÷ 90 = 40 km/jam. Bukan 45, karena waktu tempuh saat pergi lebih lama.",
  },
  {
    id: "lat-pm-3",
    subtest: "PM",
    question:
      "Umur ayah sekarang tiga kali umur Budi. Sepuluh tahun lagi, jumlah umur mereka 76 tahun. Umur ayah sekarang adalah …",
    options: ["36 tahun", "39 tahun", "42 tahun", "45 tahun", "48 tahun"],
    answer: 2,
    explanation:
      "Misal umur Budi = b, ayah = 3b. Sepuluh tahun lagi: (b + 10) + (3b + 10) = 76 → 4b = 56 → b = 14. Umur ayah = 3 × 14 = 42 tahun.",
  },
];
