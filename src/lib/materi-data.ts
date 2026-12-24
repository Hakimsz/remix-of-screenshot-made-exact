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
      "Ingkaran p → q adalah p ∧ ~q (\"p terjadi tetapi q tidak\").",
      "Ingkaran \"semua A adalah B\" = \"ada A yang bukan B\". Ingkaran \"ada/beberapa\" = \"semua ... tidak\".",
      "Silogisme: p → q dan q → r, maka p → r. Modus ponens: p → q, p ∴ q. Modus tollens: p → q, ~q ∴ ~p.",
    ],
    trap: "\"Jika hujan maka jalan basah. Jalan basah.\" Kesimpulan \"hujan\" itu SALAH — jalan bisa basah karena hal lain. Dari q benar, p tidak bisa disimpulkan.",
    example: "\"Jika rajin latihan maka skor naik. Skor Dita tidak naik.\" ∴ Dita tidak rajin latihan (modus tollens).",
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
      "Hubungan antarparagraf: lihat kata penanda seperti \"namun\" (pertentangan), \"oleh karena itu\" (akibat), \"selain itu\" (penambahan).",
    ],
    trap: "Sinonim versi kamus sering jadi pengecoh. Kata \"menekan\" dalam \"menekan angka inflasi\" berarti mengurangi, bukan menindih.",
  },
  {
    id: "pbm-konjungsi-haram",
    subtest: "PBM",
    title: "Pasangan Konjungsi Haram Kalimat Efektif",
    summary: "Dua konjungsi dalam satu kalimat majemuk bertingkat membuat kalimat tidak punya induk.",
    points: [
      "HARAM: meskipun/walaupun … tetapi/namun • karena … maka/sehingga • jika … maka • bukan … tetapi • tidak … melainkan • baik … ataupun • antara … dengan.",
      "BENAR: bukan … melainkan • tidak … tetapi • baik … maupun • antara … dan • tidak hanya … tetapi juga.",
      "Cukup pakai SATU konjungsi: \"Meskipun hujan, ia tetap berangkat.\"",
      "Subjek tidak boleh diawali kata depan: \"Bagi siswa yang terlambat harap lapor\" → \"Siswa yang terlambat harap lapor\".",
    ],
    trap: "\"Karena sakit, maka ia tidak masuk\" terdengar wajar, tetapi tidak efektif. Buang \"maka\".",
    example: "Salah: \"Meskipun lelah, tetapi ia tetap belajar.\" Benar: \"Meskipun lelah, ia tetap belajar.\"",
  },
  {
    id: "pbm-ejaan",
    subtest: "PBM",
    title: "di- Awalan vs di Kata Depan",
    summary: "Cek cepat: bisa diubah jadi me-? Berarti disambung.",
    points: [
      "di- + kata kerja → disambung: ditulis, dibaca, dikerjakan (bisa jadi menulis, membaca).",
      "di + tempat/waktu → dipisah: di rumah, di atas, di antara, di mana, di sana.",
      "Partikel \"pun\" dipisah (apa pun, siapa pun) kecuali konjungsi baku: walaupun, meskipun, adapun, bagaimanapun.",
    ],
    trap: "\"Dimana\" dan \"diantara\" salah. Yang baku: \"di mana\" dan \"di antara\".",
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
    summary: "Uji dengan angka-angka \"aneh\" sebelum yakin.",
    points: [
      "Coba minimal 4 jenis angka: positif, negatif, nol, dan pecahan antara 0 dan 1.",
      "Jika hasil perbandingan berubah-ubah → jawabannya \"hubungan tidak dapat ditentukan\".",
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
      "Inference (\"it can be inferred…\"): pilih yang didukung bukti di teks, bukan opini pribadimu.",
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
    example: "Kelas A (20 siswa) rata-rata 80, kelas B (30 siswa) rata-rata 70 → gabungan = (1600 + 2100) ÷ 50 = 74.",
  },
  {
    id: "pm-soal-cerita",
    subtest: "PM",
    title: "Menerjemahkan Soal Cerita ke Persamaan",
    summary: "Separuh soal PM selesai begitu persamaannya benar.",
    points: [
      "Tulis yang diketahui dan yang ditanya; beri nama variabel untuk hal yang ditanya.",
      "\"Lebih dari\" → +, \"kurang dari\" → −, \"kali lipat\" → ×, \"per\" → ÷.",
      "Cek satuan sebelum menghitung (menit vs jam, cm vs m, ribuan vs jutaan).",
      "Baca tabel/grafik: perhatikan judul sumbu dan satuannya dulu.",
    ],
    trap: "\"A dua kali lebih banyak dari B\" berarti A = 2B, sedangkan \"A lebih banyak 2 dari B\" berarti A = B + 2.",
  },
];
