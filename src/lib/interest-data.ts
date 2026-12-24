import { CAMPUSES, type Campus, type CampusMajor } from "./campus-data";
import type { RiasecType } from "./types";

export const INTEREST_TYPES: Record<RiasecType, { name: string; desc: string }> = {
  R: {
    name: "Realistic — Praktis",
    desc: "Suka praktik langsung, alat, teknologi, dan memecahkan masalah nyata.",
  },
  I: {
    name: "Investigative — Analitis",
    desc: "Suka meneliti, mencari pola, bereksperimen, dan memahami alasan di balik sesuatu.",
  },
  A: {
    name: "Artistic — Kreatif",
    desc: "Suka mengekspresikan ide, merancang karya, bahasa, dan komunikasi kreatif.",
  },
  S: {
    name: "Social — Pendamping",
    desc: "Suka membantu orang, mengajar, mendengarkan, dan bekerja bersama.",
  },
  E: {
    name: "Enterprising — Penggerak",
    desc: "Suka memimpin, menawarkan ide, mengambil inisiatif, dan membangun usaha.",
  },
  C: {
    name: "Conventional — Terstruktur",
    desc: "Suka data yang rapi, ketelitian, aturan jelas, dan perencanaan sistematis.",
  },
};

export const INTEREST_QUESTIONS = [
  "Saat ada proyek kelompok, peran mana yang paling kamu nikmati?",
  "Kegiatan akhir pekan yang paling menarik buatmu?",
  "Saat menemukan masalah baru, kamu ingin…",
  "Cara belajar yang paling membuatmu betah?",
  "Kalau boleh ikut klub sekolah, kamu memilih…",
  "Tugas seperti apa yang bikin kamu lupa waktu?",
  "Saat presentasi kelompok, kamu lebih suka…",
  "Lingkungan kerja impianmu seperti apa?",
  "Karya yang paling ingin kamu buat?",
  "Topik yang paling ingin kamu pelajari lebih dalam?",
] as const;

/** Tiap soal memiliki enam pilihan setara; satu jawaban menyumbang satu poin minat. */
export const INTEREST_OPTIONS: Record<RiasecType, string[]> = {
  R: [
    "Membuat alat atau prototipe",
    "Merakit atau memperbaiki barang",
    "Mencoba solusi langsung",
    "Praktikum dengan alat nyata",
    "Robotika atau teknik",
    "Membangun sesuatu yang berfungsi",
    "Mendemonstrasikan alat",
    "Lapangan, bengkel, atau laboratorium praktik",
    "Produk yang menyelesaikan masalah sehari-hari",
    "Cara mesin dan teknologi bekerja",
  ],
  I: [
    "Mencari data dan menguji ide",
    "Eksperimen atau teka-teki sains",
    "Menelusuri sebab dan bukti",
    "Menganalisis konsep dan melakukan eksperimen",
    "Riset atau sains",
    "Menyelidiki pola dan hipotesis",
    "Menjelaskan temuan penelitian",
    "Ruang riset yang penuh pertanyaan baru",
    "Penemuan atau hasil penelitian",
    "Sains, kesehatan, dan logika",
  ],
  A: [
    "Merancang visual dan cerita",
    "Menggambar, menulis, atau membuat konten",
    "Mencari sudut pandang yang unik",
    "Belajar lewat karya, cerita, dan visual",
    "Seni, bahasa, atau media",
    "Mengolah ide menjadi karya",
    "Membuat desain dan narasi",
    "Studio kreatif dengan kebebasan berekspresi",
    "Film, desain, atau cerita",
    "Seni, bahasa, dan komunikasi",
  ],
  S: [
    "Membantu anggota yang kesulitan",
    "Mengajar atau kegiatan sosial",
    "Mendengarkan kebutuhan orang",
    "Diskusi dan menjelaskan ke teman",
    "Relawan atau tutor sebaya",
    "Mendampingi dan mengajar orang",
    "Membantu audiens memahami materi",
    "Tempat kolaboratif yang membantu masyarakat",
    "Program pendidikan atau pendampingan",
    "Perilaku manusia dan pendidikan",
  ],
  E: [
    "Memimpin dan membagi strategi",
    "Merencanakan acara atau usaha",
    "Mengajak orang menjalankan ide",
    "Debat, studi kasus, dan tantangan bisnis",
    "Wirausaha atau organisasi",
    "Merancang strategi dan memimpin tim",
    "Meyakinkan audiens tentang ide",
    "Tim dinamis dengan target dan inisiatif",
    "Usaha atau kampanye baru",
    "Bisnis, kepemimpinan, dan kebijakan",
  ],
  C: [
    "Merapikan jadwal dan anggaran",
    "Menyusun rencana atau mengelola data",
    "Menyusun langkah yang tertib",
    "Catatan rapi dan latihan bertahap",
    "Administrasi atau klub data",
    "Memeriksa angka dan detail",
    "Menyiapkan data dan alur yang rapi",
    "Tempat dengan proses dan tanggung jawab jelas",
    "Sistem data atau laporan yang akurat",
    "Akuntansi, data, dan pengelolaan sistem",
  ],
};

const MAJOR_MATCHES: Record<RiasecType, { terms: string[]; career: string }[]> = {
  R: [
    {
      terms: ["Teknik Sipil"],
      career: "Insinyur sipil, perencana konstruksi (sesuai kompetensi dan sertifikasi).",
    },
    { terms: ["Teknik Telekomunikasi"], career: "Engineer jaringan dan telekomunikasi." },
    {
      terms: ["FTI — Teknik Industri"],
      career: "Analis proses, engineer operasi, dan pengelola rantai pasok.",
    },
    {
      terms: ["Arsitektur"],
      career: "Perancang bangunan dan arsitek (memerlukan pendidikan profesi/registrasi).",
    },
  ],
  I: [
    {
      terms: ["Ilmu Komputer"],
      career: "Pengembang perangkat lunak, peneliti komputasi, dan analis sistem.",
    },
    { terms: ["Statistika & Sains Data"], career: "Analis data, statistisi, dan data scientist." },
    {
      terms: ["Farmasi"],
      career: "Peneliti obat, industri farmasi, atau apoteker setelah pendidikan profesi.",
    },
    {
      terms: ["Kedokteran", "Pendidikan Dokter"],
      career: "Dokter setelah pendidikan profesi dan persyaratan praktik.",
    },
  ],
  A: [
    {
      terms: ["Desain Komunikasi Visual"],
      career: "Desainer visual, ilustrator, dan creative designer.",
    },
    {
      terms: ["Ilmu Komunikasi"],
      career: "Content strategist, jurnalis, dan praktisi komunikasi.",
    },
    {
      terms: ["Arsitektur"],
      career: "Perancang ruang dan visualisasi arsitektur; jalur arsitek memerlukan profesi.",
    },
    {
      terms: ["Pendidikan Bahasa Inggris"],
      career: "Pengajar bahasa, penulis, dan pengembang materi pembelajaran.",
    },
  ],
  S: [
    {
      terms: ["Psikologi"],
      career: "Peneliti perilaku, HR, atau psikolog setelah pendidikan profesi.",
    },
    {
      terms: ["Pendidikan Guru SD"],
      career: "Guru SD dan pengembang pembelajaran (ikuti persyaratan profesi guru).",
    },
    {
      terms: ["Pendidikan Bahasa Inggris"],
      career: "Guru bahasa, tutor, dan pengembang materi pembelajaran.",
    },
    {
      terms: ["Ilmu Komunikasi"],
      career: "Praktisi komunikasi publik, community manager, dan humas.",
    },
  ],
  E: [
    { terms: ["Manajemen"], career: "Pengelola bisnis, entrepreneur, dan analis pemasaran." },
    { terms: ["Ilmu Administrasi Bisnis"], career: "Analis bisnis dan pengelola operasi usaha." },
    {
      terms: ["Ilmu Hukum", "Hukum"],
      career: "Legal analyst dan profesi hukum sesuai pendidikan/sertifikasi lanjutan.",
    },
    {
      terms: ["Hubungan Internasional"],
      career: "Analis kebijakan, hubungan eksternal, dan organisasi internasional.",
    },
  ],
  C: [
    {
      terms: ["Akuntansi"],
      career: "Akuntan, auditor, dan analis keuangan; sertifikasi sesuai jalur profesi.",
    },
    {
      terms: ["Sistem Informasi"],
      career: "Analis sistem, business analyst, dan pengelola sistem informasi.",
    },
    { terms: ["Statistika & Sains Data"], career: "Statistisi dan analis data." },
    { terms: ["Agribisnis"], career: "Analis usaha pertanian dan pengelola rantai pasok pangan." },
  ],
};

export interface InterestMajor {
  campus: Campus;
  major: CampusMajor;
  career: string;
}

/** Empat bidang berbeda, masing-masing dengan satu contoh kampus dari katalog. */
export function interestRecommendations(type: RiasecType): InterestMajor[] {
  return MAJOR_MATCHES[type].flatMap((match) => {
    for (const campus of CAMPUSES) {
      const major = campus.majors.find((m) => match.terms.includes(m.name));
      if (major) return [{ campus, major, career: match.career }];
    }
    return [];
  });
}
