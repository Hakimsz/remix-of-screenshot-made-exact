/** Konten statis portal informasi: jadwal seleksi PTN dan artikel. */

export const JALUR = ["SNBP", "SNBT", "TKA", "Mandiri"] as const;
export type Jalur = (typeof JALUR)[number];

export type SeleksiEvent = {
  id: string;
  jalur: Jalur;
  title: string;
  /** Tanggal ISO (YYYY-MM-DD); `end` sama dengan `start` untuk agenda satu hari. */
  start: string;
  end: string;
  note: string;
  /** true = sudah dirilis panitia; false = perkiraan dari pola tahun sebelumnya. */
  official: boolean;
};

export const SNPMB_SOURCE_URL = "https://www.snpmb.id/jadwal-penting";

export const SELEKSI_EVENTS: SeleksiEvent[] = [
  // TKA — perkiraan
  {
    id: "tka-pelaksanaan",
    jalur: "TKA",
    title: "Pelaksanaan TKA SMA/SMK/sederajat",
    start: "2026-11-02",
    end: "2026-11-08",
    note: "Nilai TKA lengkap menjadi syarat pendaftar SNBP 2027. Cek tanggal pasti di sekolahmu.",
    official: false,
  },
  {
    id: "tka-susulan",
    jalur: "TKA",
    title: "TKA susulan",
    start: "2026-11-16",
    end: "2026-11-22",
    note: "Untuk peserta yang berhalangan dengan alasan sah pada jadwal utama.",
    official: false,
  },
  {
    id: "tka-hasil",
    jalur: "TKA",
    title: "Pengumuman hasil & sertifikat TKA",
    start: "2027-01-04",
    end: "2027-01-10",
    note: "Simpan sertifikat hasil TKA; nilainya dipakai untuk validasi rapor.",
    official: false,
  },
  // SNBP — resmi
  {
    id: "snbp-kuota",
    jalur: "SNBP",
    title: "Pengumuman kuota sekolah",
    start: "2026-12-29",
    end: "2026-12-29",
    note: "Sekolah mengetahui jumlah siswa yang eligible mengikuti SNBP.",
    official: true,
  },
  {
    id: "snbp-sanggah",
    jalur: "SNBP",
    title: "Masa sanggah kuota sekolah",
    start: "2026-12-29",
    end: "2027-01-15",
    note: "Sekolah dapat mengajukan sanggahan bila kuota tidak sesuai.",
    official: true,
  },
  {
    id: "snbp-akun-sekolah",
    jalur: "SNBP",
    title: "Registrasi akun SNPMB sekolah",
    start: "2027-01-04",
    end: "2027-01-22",
    note: "Dilakukan pihak sekolah di Portal SNPMB.",
    official: true,
  },
  {
    id: "snbp-pdss",
    jalur: "SNBP",
    title: "Pengisian PDSS oleh sekolah",
    start: "2027-01-04",
    end: "2027-02-01",
    note: "Pastikan nilai rapormu tercatat benar di PDSS.",
    official: true,
  },
  {
    id: "snbp-akun-siswa",
    jalur: "SNBP",
    title: "Registrasi akun SNPMB siswa (SNBP)",
    start: "2027-01-13",
    end: "2027-02-16",
    note: "Buat akun lebih awal, jangan menunggu hari terakhir.",
    official: true,
  },
  {
    id: "snbp-daftar",
    jalur: "SNBP",
    title: "Pendaftaran SNBP",
    start: "2027-02-02",
    end: "2027-02-16",
    note: "Pilih prodi dan finalisasi pendaftaran sebelum pukul 15.00 WIB.",
    official: true,
  },
  {
    id: "snbp-hasil",
    jalur: "SNBP",
    title: "Pengumuman hasil SNBP",
    start: "2027-03-30",
    end: "2027-03-30",
    note: "Yang lulus SNBP tidak dapat mendaftar UTBK-SNBT maupun Jalur Mandiri PTN.",
    official: true,
  },
  // SNBT — resmi
  {
    id: "snbt-akun",
    jalur: "SNBT",
    title: "Registrasi akun SNPMB siswa (SNBT)",
    start: "2027-01-13",
    end: "2027-04-05",
    note: "Lulusan gap year wajib membuat akun baru.",
    official: true,
  },
  {
    id: "snbt-daftar",
    jalur: "SNBT",
    title: "Pendaftaran UTBK-SNBT",
    start: "2027-03-29",
    end: "2027-04-05",
    note: "Pembayaran biaya UTBK dibuka sampai 6 April 2027.",
    official: true,
  },
  {
    id: "snbt-kartu",
    jalur: "SNBT",
    title: "Unduh kartu peserta UTBK-SNBT",
    start: "2027-04-11",
    end: "2027-04-14",
    note: "Cek lokasi dan sesi ujianmu di kartu peserta.",
    official: true,
  },
  {
    id: "snbt-utbk",
    jalur: "SNBT",
    title: "Pelaksanaan UTBK",
    start: "2027-04-20",
    end: "2027-04-29",
    note: "Datang lebih awal dan bawa kartu peserta serta identitas.",
    official: true,
  },
  {
    id: "snbt-hasil",
    jalur: "SNBT",
    title: "Pengumuman hasil SNBT",
    start: "2027-06-01",
    end: "2027-06-01",
    note: "Sertifikat UTBK dapat diunduh 1 Juni – 23 Juli 2027.",
    official: true,
  },
  // Mandiri — perkiraan
  {
    id: "mandiri-daftar",
    jalur: "Mandiri",
    title: "Pendaftaran Seleksi Mandiri PTN",
    start: "2027-06-02",
    end: "2027-06-30",
    note: "Tiap PTN punya jadwal sendiri; banyak yang memakai nilai UTBK 2027.",
    official: false,
  },
  {
    id: "mandiri-ujian",
    jalur: "Mandiri",
    title: "Ujian tulis mandiri (PTN tertentu)",
    start: "2027-06-14",
    end: "2027-07-11",
    note: "Contoh: SIMAK UI, UM UGM, dan ujian mandiri PTN lain. Cek laman PTN tujuan.",
    official: false,
  },
  {
    id: "mandiri-hasil",
    jalur: "Mandiri",
    title: "Pengumuman hasil Seleksi Mandiri",
    start: "2027-07-05",
    end: "2027-07-25",
    note: "Setelah lulus, perhatikan batas daftar ulang masing-masing PTN.",
    official: false,
  },
];

export const ARTICLE_TAGS = [
  "SNPMB",
  "TKA",
  "SNBP",
  "SNBT",
  "Olimpiade/OSN",
  "Review Skuling",
] as const;
export type ArticleTag = (typeof ARTICLE_TAGS)[number];

export type ArticleBlock =
  | { type: "p"; text: string }
  | { type: "h"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "steps"; items: string[] }
  | { type: "coupon" }
  | { type: "source"; label: string; url: string };

export type Article = {
  id: string;
  tag: ArticleTag;
  title: string;
  date: string;
  excerpt: string;
  readMin: number;
  featured: boolean;
  body: ArticleBlock[];
};

const SNPMB_SOURCE: ArticleBlock = {
  type: "source",
  label: "Sumber: laman resmi SNPMB (snpmb.id)",
  url: "https://www.snpmb.id",
};

export const ARTICLES: Article[] = [
  {
    id: "review-skuling",
    tag: "Review Skuling",
    title: "Review Jujur & Cara Dapat Diskon 10% Langganan Skuling untuk Pejuang SNBT",
    date: "2026-12-22",
    excerpt:
      "Apa saja yang kamu dapat di Skuling, untuk siapa platform ini cocok, dan cara memakai kode SKL-GASAMBIS dalam 3 langkah.",
    readMin: 4,
    featured: true,
    body: [
      {
        type: "p",
        text: "Banyak yang bertanya: perlu nggak sih langganan platform tryout kalau sudah punya tracker gratis seperti Sobat PTN? Jawaban jujurnya: tracker membantu kamu melihat progres, tetapi skor hanya naik kalau kamu rutin mengerjakan soal setara UTBK dan membedah pembahasannya. Di situlah Skuling berguna.",
      },
      { type: "h", text: "Yang kami suka" },
      {
        type: "ul",
        items: [
          "Tryout dengan penilaian IRT, jadi skormu dihitung dengan cara yang mirip UTBK asli, bukan sekadar jumlah benar.",
          "Bank soal HOTS per subtes, cocok untuk menambal subtes terlemah yang muncul di SNBT Tracker.",
          "Pembahasan lengkap langkah demi langkah, sehingga kamu paham kenapa jawabanmu salah.",
        ],
      },
      { type: "h", text: "Yang perlu kamu tahu" },
      {
        type: "ul",
        items: [
          "Fitur terbaiknya ada di paket berbayar. Coba dulu yang gratis sebelum memutuskan.",
          "Tryout panjang butuh waktu fokus 3 jam lebih. Jadwalkan di akhir pekan lewat Jadwal & Pomodoro.",
          "Platform apa pun tidak menggantikan disiplin: tetap catat hasil tryout dan evaluasi tiap minggu.",
        ],
      },
      { type: "h", text: "Cocok untuk siapa?" },
      {
        type: "p",
        text: "Paling terasa manfaatnya untuk pejuang SNBT yang sudah tahu subtes lemahnya dan butuh banyak soal berkualitas, serta siswa eligible SNBP yang ingin curi start SNBT sebagai rencana cadangan.",
      },
      { type: "h", text: "Cara dapat diskon 10% dalam 3 langkah" },
      {
        type: "steps",
        items: [
          "Salin kode SKL-GASAMBIS dengan tombol di bawah.",
          "Buka skuling.id, lalu pilih paket langganan yang kamu mau.",
          "Tempel kode di kolom voucher saat pembayaran. Harga langsung terpotong 10%.",
        ],
      },
      { type: "coupon" },
      {
        type: "p",
        text: "Catatan: ulasan ini ditulis oleh tim Sobat PTN. Kode voucher adalah kode kemitraan, jadi kamu ikut mendukung Sobat PTN tetap gratis saat memakainya.",
      },
    ],
  },
  {
    id: "snpmb-2027-perubahan",
    tag: "SNPMB",
    title: "SNPMB 2027 Resmi Diluncurkan: 5 Perubahan yang Wajib Kamu Tahu",
    date: "2026-12-15",
    excerpt:
      "Kuota SNBP sekolah akreditasi B dan C naik, nilai TKA jadi syarat SNBP, dan satu subtes UTBK berganti nama.",
    readMin: 3,
    featured: false,
    body: [
      {
        type: "p",
        text: "Tim Pelaksana SNPMB meluncurkan informasi SNPMB 2027 pada 15 Desember 2026. Tiga jalur tetap berlaku: SNBP, SNBT, dan Seleksi Mandiri PTN. Ada lima perubahan dibanding tahun sebelumnya.",
      },
      {
        type: "ul",
        items: [
          "Kuota SNBP untuk sekolah terakreditasi B menjadi 30%, sedangkan akreditasi C dan lainnya menjadi 20%.",
          "Nilai lengkap Tes Kemampuan Akademik (TKA) Kemendikdasmen menjadi syarat pendaftar SNBP.",
          "Subtes UTBK Literasi dalam Bahasa Indonesia berganti nama menjadi Literasi Ilmu Pengetahuan. Subtes lain tidak berubah.",
          "Pengisian PDSS mendapat opsi baru Cara Hybrid: sekolah menarik nilai e-Rapor lalu menambahkan mapel yang belum terdaftar.",
          "Peserta yang lulus SNBP tidak dapat mendaftar UTBK-SNBT dan Jalur Mandiri di PTN mana pun.",
        ],
      },
      {
        type: "p",
        text: "Artinya, pilihan prodi di SNBP harus benar-benar kamu inginkan, dan TKA tidak bisa lagi dianggap ujian sampingan.",
      },
      SNPMB_SOURCE,
    ],
  },
  {
    id: "snbp-2027-checklist",
    tag: "SNBP",
    title: "Jadwal SNBP 2027 dan Checklist Siswa Eligible",
    date: "2026-12-17",
    excerpt:
      "Pendaftaran SNBP dibuka 2–16 Februari 2027 dan hasilnya diumumkan 30 Maret 2027. Ini yang perlu kamu siapkan.",
    readMin: 3,
    featured: false,
    body: [
      {
        type: "p",
        text: "Rangkaian SNBP 2027 dimulai dari pengumuman kuota sekolah pada 29 Desember 2026. Registrasi akun SNPMB siswa dibuka 13 Januari – 16 Februari 2027, pendaftaran SNBP 2–16 Februari 2027, dan pengumuman hasil pada 30 Maret 2027.",
      },
      { type: "h", text: "Checklist sebelum mendaftar" },
      {
        type: "ul",
        items: [
          "Tanyakan ke sekolah apakah kamu masuk kuota eligible dan pastikan nilai di PDSS benar.",
          "Buat akun SNPMB di awal masa registrasi, jangan di tiga hari terakhir.",
          "Pastikan nilai TKA-mu lengkap karena menjadi syarat pendaftar SNBP 2027.",
          "Bandingkan rata-rata rapormu dengan estimasi prodi tujuan di Analisis PTN.",
          "Siapkan portofolio bila prodi pilihanmu di bidang seni atau olahraga.",
        ],
      },
      SNPMB_SOURCE,
    ],
  },
  {
    id: "snbt-2027-strategi",
    tag: "SNBT",
    title: "UTBK-SNBT 2027 Digelar 20–29 April: Strategi Belajar 4 Bulan",
    date: "2026-12-18",
    excerpt:
      "Pendaftaran UTBK-SNBT 29 Maret – 5 April 2027, hasil diumumkan 1 Juni 2027. Begini cara membagi waktu belajarnya.",
    readMin: 4,
    featured: false,
    body: [
      {
        type: "p",
        text: "UTBK 2027 berlangsung 20–29 April 2027. Pendaftaran UTBK-SNBT dibuka 29 Maret – 5 April 2027 dan hasil SNBT diumumkan 1 Juni 2027. Dari akhir Desember, kamu punya sekitar empat bulan.",
      },
      { type: "h", text: "Pembagian waktu yang realistis" },
      {
        type: "ul",
        items: [
          "Januari: kuasai konsep dasar tiap subtes dan ukur posisi awal dengan satu tryout.",
          "Februari: fokus ke dua subtes terlemah, 20–30 soal per hari.",
          "Maret: tryout penuh tiap akhir pekan, evaluasi di SNBT Tracker.",
          "April: latihan berwaktu, rapikan strategi mengerjakan, jaga tidur.",
        ],
      },
      {
        type: "p",
        text: "Catat setiap hasil tryout supaya kamu melihat tren, bukan hanya satu angka.",
      },
      SNPMB_SOURCE,
    ],
  },
  {
    id: "snbt-literasi-ilmu-pengetahuan",
    tag: "SNBT",
    title: "Subtes Literasi dalam Bahasa Indonesia Berganti Nama Jadi Literasi Ilmu Pengetahuan",
    date: "2026-12-19",
    excerpt: "Hanya satu subtes UTBK yang namanya disesuaikan di 2027. Subtes lain tetap sama.",
    readMin: 2,
    featured: false,
    body: [
      {
        type: "p",
        text: "Dalam peluncuran SNPMB 2027 disampaikan bahwa nama subtes Literasi dalam Bahasa Indonesia disesuaikan menjadi Literasi Ilmu Pengetahuan. Subtes UTBK lainnya tidak mengalami perubahan.",
      },
      {
        type: "p",
        text: "Sampai panitia merilis contoh soal terbaru, tetap latih kemampuan membaca teks panjang: menentukan gagasan utama, menarik simpulan, dan menilai argumen penulis, terutama pada teks bertema sains dan sosial.",
      },
      SNPMB_SOURCE,
    ],
  },
  {
    id: "tka-syarat-snbp",
    tag: "TKA",
    title: "Nilai TKA Jadi Syarat SNBP 2027: Apa Artinya untuk Kamu?",
    date: "2026-12-20",
    excerpt:
      "TKA kini wajib lengkap bagi pendaftar SNBP. Pahami perannya sebagai pembanding nilai rapor.",
    readMin: 3,
    featured: false,
    body: [
      {
        type: "p",
        text: "Mulai SNPMB 2027, nilai lengkap Tes Kemampuan Akademik (TKA) dari Kemendikdasmen diberlakukan sebagai syarat untuk pendaftar SNBP. Tanpa nilai TKA yang lengkap, kamu tidak dapat mendaftar jalur prestasi.",
      },
      { type: "h", text: "Yang sebaiknya kamu lakukan" },
      {
        type: "ul",
        items: [
          "Pastikan seluruh mata uji TKA-mu memiliki nilai, termasuk mapel pilihan.",
          "Simpan sertifikat hasil TKA dan cocokkan datanya dengan data sekolah.",
          "Bandingkan rapor dan skor TKA-mu di halaman Rasionalisasi TKA & Rapor untuk melihat apakah keduanya selaras.",
        ],
      },
      SNPMB_SOURCE,
    ],
  },
  {
    id: "snbp-lulus-tidak-bisa-snbt",
    tag: "SNPMB",
    title: "Lulus SNBP Tidak Bisa Ikut SNBT dan Mandiri: Pilih Prodi dengan Matang",
    date: "2026-12-21",
    excerpt:
      "Aturan 2027 menegaskan peserta yang lulus SNBP tidak dapat mendaftar UTBK-SNBT maupun Jalur Mandiri PTN.",
    readMin: 2,
    featured: false,
    body: [
      {
        type: "p",
        text: "Peserta SNBP yang dinyatakan lulus tidak dapat mendaftar UTBK-SNBT dan Jalur Mandiri pada PTN mana pun. Jadi, jangan memilih prodi SNBP hanya sebagai coba-coba.",
      },
      {
        type: "ul",
        items: [
          "Pilih prodi yang memang siap kamu jalani kalau diterima.",
          "Diskusikan urutan pilihan dengan guru BK dan orang tua.",
          "Kalau masih ragu dengan minatmu, coba Tes Minat Jurusan lebih dulu.",
        ],
      },
      SNPMB_SOURCE,
    ],
  },
  {
    id: "osn-prestasi-snbp",
    tag: "Olimpiade/OSN",
    title: "Sertifikat OSN dan Lomba: Seberapa Berguna untuk Masuk PTN?",
    date: "2026-12-12",
    excerpt:
      "Prestasi olimpiade bisa memperkuat SNBP dan membuka jalur prestasi mandiri. Ini cara memanfaatkannya.",
    readMin: 3,
    featured: false,
    body: [
      {
        type: "p",
        text: "SNBP menilai prestasi akademik dan dapat mempertimbangkan prestasi nonakademik. Sertifikat Olimpiade Sains Nasional (OSN) dan lomba berjenjang lain bisa menjadi nilai tambah, terutama bila relevan dengan prodi yang kamu pilih.",
      },
      { type: "h", text: "Tips memanfaatkan prestasi" },
      {
        type: "ul",
        items: [
          "Utamakan lomba berjenjang resmi; tingkat provinsi dan nasional lebih diperhitungkan.",
          "Pilih prodi yang sejalan dengan bidang lombamu, misalnya OSN Biologi untuk rumpun kesehatan atau hayati.",
          "Simpan sertifikat asli dan pindaiannya; unggah maksimal tiga prestasi terbaik saat pendaftaran.",
          "Cek jalur prestasi di seleksi mandiri PTN tujuan, karena syaratnya berbeda-beda.",
        ],
      },
      {
        type: "p",
        text: "Prestasi adalah pelengkap, bukan pengganti: nilai rapor yang stabil tetap jadi dasar penilaian.",
      },
    ],
  },
];
