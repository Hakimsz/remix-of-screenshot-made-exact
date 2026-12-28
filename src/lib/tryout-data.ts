import type { PracticeQuestion } from "./materi-data";

export interface TryoutQuestion extends Omit<PracticeQuestion, "explanation"> {
  /** Pembahasan langkah demi langkah. */
  steps: string[];
}

export const TRYOUT_MINUTES = 10;

/** Satu soal HOTS untuk tiap subtes SNBT, berurutan PU → PM. */
export const TRYOUT_QUESTIONS: TryoutQuestion[] = [
  {
    id: "to-pu",
    subtest: "PU",
    question:
      "Semua peserta yang lolos seleksi mengikuti pelatihan. Sebagian peserta pelatihan mendapat beasiswa. Rina tidak mengikuti pelatihan. Simpulan yang PASTI benar adalah …",
    options: [
      "Rina mendapat beasiswa.",
      "Rina tidak lolos seleksi.",
      "Rina lolos seleksi, tetapi tidak mendapat beasiswa.",
      "Semua peserta yang lolos seleksi mendapat beasiswa.",
      "Rina tidak mendapat beasiswa.",
    ],
    answer: 1,
    steps: [
      "Ubah premis pertama jadi simbol: lolos seleksi → ikut pelatihan.",
      "Kontraposisinya setara: tidak ikut pelatihan → tidak lolos seleksi.",
      "Rina tidak ikut pelatihan, jadi Rina pasti tidak lolos seleksi (modus tollens).",
      "Soal beasiswa tidak bisa dipastikan: teks hanya menyebut sebagian peserta pelatihan mendapatkannya, tanpa menyatakan beasiswa hanya untuk mereka.",
    ],
  },
  {
    id: "to-ppu",
    subtest: "PPU",
    passage:
      "Pemerintah memberlakukan moratorium izin pembukaan lahan gambut selama evaluasi berlangsung. Setelah evaluasi selesai, pengajuan izin akan dibuka kembali dengan syarat yang lebih ketat.",
    question: "Makna kata moratorium yang sesuai dengan konteks teks tersebut adalah …",
    options: [
      "pencabutan secara permanen",
      "penangguhan untuk sementara",
      "percepatan proses penerbitan",
      "pengalihan wewenang",
      "perpanjangan secara otomatis",
    ],
    answer: 1,
    steps: [
      'Cari petunjuk di kalimat sekitar: "selama evaluasi berlangsung" menunjukkan ada batas waktu.',
      'Kalimat kedua menyebut izin "akan dibuka kembali", berarti penghentiannya tidak permanen.',
      'Substitusikan pilihan: "memberlakukan penangguhan sementara izin" paling cocok dengan kedua kalimat.',
    ],
  },
  {
    id: "to-pbm",
    subtest: "PBM",
    question: "Kalimat berikut yang efektif adalah …",
    options: [
      "Walaupun sudah diperingatkan, namun ia tetap datang terlambat.",
      "Kepada seluruh siswa diharapkan hadir tepat waktu.",
      "Jika nilai tryout naik, maka rasa percaya diri pun meningkat.",
      "Tidak hanya rajin berlatih, tetapi ia juga disiplin mengevaluasi kesalahan.",
      "Panitia memutuskan bahwa jadwal ujian diundur satu minggu.",
    ],
    answer: 4,
    steps: [
      "A dan C memakai dua konjungsi sekaligus (walaupun … namun, jika … maka) sehingga tidak ada induk kalimat.",
      'B tidak bersubjek karena diawali kata depan "kepada".',
      'D tidak sejajar: "tidak hanya" seharusnya terletak setelah subjek ("Ia tidak hanya rajin berlatih, tetapi juga disiplin …").',
      "E memiliki subjek, predikat, dan objek yang jelas tanpa kata mubazir, jadi E yang efektif.",
    ],
  },
  {
    id: "to-pk",
    subtest: "PK",
    question:
      "Harga sebuah tas dinaikkan 25%, kemudian diberi diskon 20% dari harga baru. Dibandingkan harga semula, harga akhir tas tersebut …",
    options: [
      "lebih mahal 5%",
      "lebih mahal 1%",
      "sama dengan harga semula",
      "lebih murah 4%",
      "lebih murah 5%",
    ],
    answer: 2,
    steps: [
      "Persen beruntun dikalikan, bukan dijumlah.",
      "Naik 25% berarti dikali 1,25; diskon 20% berarti dikali 0,8.",
      "1,25 × 0,8 = 1,00, jadi harga akhir sama dengan harga semula.",
      "Cek dengan rumus: 25 − 20 − (25 × 20)/100 = 0%.",
    ],
  },
  {
    id: "to-lip",
    subtest: "LIP",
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
      "Tentukan masalahnya: jalur jarang dipakai karena terputus dan tidak terhubung.",
      "Lihat pembandingnya: di kota yang jalurnya tersambung, pesepeda naik tiga kali lipat.",
      "Simpulan harus mencakup keduanya: faktor penentunya adalah keterhubungan.",
      "A terlalu umum, B tidak dibahas (yang dibahas keterhubungan, bukan panjang), D dan E melebihi isi teks.",
    ],
  },
  {
    id: "to-lbe",
    subtest: "LBE",
    passage:
      "Although remote work was expected to reduce productivity, several studies found that output remained stable while employees reported higher job satisfaction. Managers, however, noted that spontaneous collaboration declined.",
    question: "What can be inferred from the passage?",
    options: [
      "Remote work always improves productivity.",
      "Employees dislike working from home.",
      "Remote work brings both benefits and drawbacks.",
      "Managers want to end remote work.",
      "Collaboration is impossible online.",
    ],
    answer: 2,
    steps: [
      "List the positives: output stayed stable and job satisfaction rose.",
      'Notice the signal word "however": it introduces a drawback, less spontaneous collaboration.',
      "An inference must cover both sides, so the answer is that remote work has benefits and drawbacks.",
      "Reject extreme options (always, impossible) and claims the text never makes (managers wanting to end it).",
    ],
  },
  {
    id: "to-pm",
    subtest: "PM",
    question:
      "Sebuah tandon air dapat diisi penuh oleh pompa A dalam 6 jam dan oleh pompa B dalam 3 jam. Jika kedua pompa dinyalakan bersamaan sejak tandon kosong, tandon akan penuh dalam …",
    options: ["1,5 jam", "2 jam", "2,5 jam", "4,5 jam", "9 jam"],
    answer: 1,
    steps: [
      "Ubah ke bagian per jam: pompa A mengisi 1/6 tandon, pompa B mengisi 1/3 tandon.",
      "Bersama-sama: 1/6 + 1/3 = 1/6 + 2/6 = 3/6 = 1/2 tandon per jam.",
      "Waktu = 1 ÷ (1/2) = 2 jam.",
      "Cek logika: hasilnya harus lebih cepat daripada pompa tercepat (3 jam), jadi 4,5 dan 9 jam pasti salah.",
    ],
  },
];
