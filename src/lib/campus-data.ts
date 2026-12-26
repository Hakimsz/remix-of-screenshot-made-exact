export interface CampusMajor {
  name: string;
  /** Estimasi skor aman SNBT (skala 0–1000) */
  snbt: number;
  /** Estimasi rata-rata rapor aman SNBP (skala 0–100) */
  rapor: number;
}

export type CampusType = "PTN" | "PTS" | "Vokasi";

export interface Campus {
  id: string;
  name: string;
  short: string;
  type: CampusType;
  city: string;
  majors: CampusMajor[];
}

/** Path logo kampus di folder `public/logos/<id>.png`. */
export const campusLogoUrl = (id: string) => `/logos/${id}.png`;

const c = (
  id: string,
  short: string,
  name: string,
  type: CampusType,
  city: string,
  majors: [string, number, number][],
): Campus => ({
  id,
  short,
  name,
  type,
  city,
  majors: majors.map(([n, snbt, rapor]) => ({ name: n, snbt, rapor })),
});

/** Angka di bawah adalah estimasi berdasarkan tingkat persaingan historis, bukan data resmi. */
export const CAMPUSES: Campus[] = [
  c("ui", "UI", "Universitas Indonesia", "PTN", "Depok", [
    ["Pendidikan Dokter", 745, 94],
    ["Ilmu Komputer", 735, 94],
    ["Manajemen", 705, 92],
    ["Ilmu Hukum", 695, 91],
  ]),
  c("itb", "ITB", "Institut Teknologi Bandung", "PTN", "Bandung", [
    ["STEI — Komputasi", 740, 94],
    ["FTI — Teknik Industri", 715, 93],
    ["SBM — Manajemen", 700, 92],
  ]),
  c("ugm", "UGM", "Universitas Gadjah Mada", "PTN", "Yogyakarta", [
    ["Kedokteran", 735, 94],
    ["Teknologi Informasi", 715, 93],
    ["Psikologi", 695, 91],
    ["Akuntansi", 690, 91],
  ]),
  c("its", "ITS", "Institut Teknologi Sepuluh Nopember", "PTN", "Surabaya", [
    ["Teknik Informatika", 710, 92],
    ["Sistem Informasi", 690, 91],
    ["Teknik Sipil", 665, 89],
  ]),
  c("unpad", "Unpad", "Universitas Padjadjaran", "PTN", "Bandung", [
    ["Pendidikan Dokter", 720, 93],
    ["Ilmu Komunikasi", 665, 89],
    ["Psikologi", 680, 90],
  ]),
  c("undip", "Undip", "Universitas Diponegoro", "PTN", "Semarang", [
    ["Kedokteran", 715, 93],
    ["Teknik Informatika", 675, 90],
    ["Hukum", 655, 88],
  ]),
  c("unair", "Unair", "Universitas Airlangga", "PTN", "Surabaya", [
    ["Kedokteran", 725, 93],
    ["Farmasi", 680, 90],
    ["Manajemen", 670, 89],
  ]),
  c("ub", "UB", "Universitas Brawijaya", "PTN", "Malang", [
    ["Kedokteran", 705, 92],
    ["Teknik Informatika", 670, 89],
    ["Ilmu Administrasi Bisnis", 640, 87],
  ]),
  c("ipb", "IPB", "IPB University", "PTN", "Bogor", [
    ["Ilmu Komputer", 670, 89],
    ["Agribisnis", 640, 87],
    ["Statistika & Sains Data", 665, 89],
  ]),
  c("uns", "UNS", "Universitas Sebelas Maret", "PTN", "Surakarta", [
    ["Kedokteran", 700, 92],
    ["Informatika", 650, 88],
    ["Manajemen", 640, 87],
  ]),
  c("usu", "USU", "Universitas Sumatera Utara", "PTN", "Medan", [
    ["Pendidikan Dokter", 690, 91],
    ["Ilmu Hukum", 625, 86],
  ]),
  c("unhas", "Unhas", "Universitas Hasanuddin", "PTN", "Makassar", [
    ["Pendidikan Dokter", 695, 92],
    ["Teknik Informatika", 635, 87],
  ]),
  c("upi", "UPI", "Universitas Pendidikan Indonesia", "PTN", "Bandung", [
    ["Pendidikan Guru SD", 620, 87],
    ["Ilmu Komputer", 640, 87],
  ]),
  c("uny", "UNY", "Universitas Negeri Yogyakarta", "PTN", "Yogyakarta", [
    ["Psikologi", 635, 87],
    ["Pendidikan Bahasa Inggris", 620, 86],
  ]),

  // PTN Vokasi & Politeknik Negeri
  c("polban", "Polban", "Politeknik Negeri Bandung", "Vokasi", "Bandung", [
    ["D4 Teknik Informatika", 650, 88],
    ["D4 Akuntansi Manajemen Pemerintahan", 625, 86],
    ["D3 Teknik Mesin", 605, 85],
  ]),
  c("pens", "PENS", "Politeknik Elektronika Negeri Surabaya", "Vokasi", "Surabaya", [
    ["D4 Teknik Informatika", 655, 89],
    ["D4 Teknik Telekomunikasi", 620, 86],
    ["D4 Teknologi Game", 615, 86],
  ]),
  c("pnj", "PNJ", "Politeknik Negeri Jakarta", "Vokasi", "Depok", [
    ["D4 Teknik Multimedia & Jaringan", 635, 87],
    ["D4 Keuangan & Perbankan", 615, 86],
    ["D4 Administrasi Bisnis Terapan", 600, 85],
  ]),
  c("sv-ugm", "SV UGM", "Sekolah Vokasi UGM", "Vokasi", "Yogyakarta", [
    ["D4 Teknologi Rekayasa Perangkat Lunak", 665, 89],
    ["D4 Manajemen & Penilaian Properti", 625, 86],
    ["D4 Bahasa Inggris", 610, 85],
  ]),
  c("vokasi-ui", "Vokasi UI", "Program Pendidikan Vokasi UI", "Vokasi", "Depok", [
    ["D3 Akuntansi", 630, 87],
    ["D3 Humas", 615, 86],
    ["D3 Manajemen Rumah Sakit", 605, 85],
  ]),
  c("sv-ipb", "SV IPB", "Sekolah Vokasi IPB University", "Vokasi", "Bogor", [
    ["D4 Teknologi Rekayasa Komputer", 615, 86],
    ["D4 Manajemen Agribisnis", 595, 84],
    ["D4 Paramedik Veteriner", 620, 86],
  ]),
  c("polinema", "Polinema", "Politeknik Negeri Malang", "Vokasi", "Malang", [
    ["D4 Teknik Informatika", 630, 87],
    ["D4 Akuntansi Manajemen", 600, 85],
  ]),
  c("ppns", "PPNS", "Politeknik Perkapalan Negeri Surabaya", "Vokasi", "Surabaya", [
    ["D4 Teknik Keselamatan & Kesehatan Kerja", 625, 86],
    ["D4 Teknik Bangunan Kapal", 585, 83],
  ]),

  // PTS
  c("binus", "Binus", "Universitas Bina Nusantara", "PTS", "Jakarta", [
    ["Computer Science", 610, 85],
    ["Desain Komunikasi Visual", 580, 83],
    ["International Business", 590, 84],
  ]),
  c("telkom", "Tel-U", "Telkom University", "PTS", "Bandung", [
    ["S1 Informatika", 600, 85],
    ["Teknik Telekomunikasi", 580, 83],
    ["Manajemen Bisnis Telekomunikasi", 570, 82],
  ]),
  c("umy", "UMY", "Universitas Muhammadiyah Yogyakarta", "PTS", "Yogyakarta", [
    ["Kedokteran", 620, 86],
    ["Hubungan Internasional", 550, 81],
  ]),
  c("uii", "UII", "Universitas Islam Indonesia", "PTS", "Yogyakarta", [
    ["Kedokteran", 625, 86],
    ["Informatika", 565, 82],
    ["Ilmu Hukum", 560, 82],
  ]),
  c("trisakti", "Usakti", "Universitas Trisakti", "PTS", "Jakarta", [
    ["Kedokteran Gigi", 600, 85],
    ["Akuntansi", 555, 81],
  ]),
  c("unpar", "Unpar", "Universitas Katolik Parahyangan", "PTS", "Bandung", [
    ["Hubungan Internasional", 590, 84],
    ["Arsitektur", 585, 84],
  ]),
  c("atmajaya", "UAJ", "Universitas Katolik Atma Jaya", "PTS", "Jakarta", [
    ["Kedokteran", 615, 86],
    ["Psikologi", 565, 82],
  ]),
  c("umm", "UMM", "Universitas Muhammadiyah Malang", "PTS", "Malang", [
    ["Kedokteran", 605, 85],
    ["Informatika", 540, 80],
  ]),
  c("gunadarma", "UG", "Universitas Gunadarma", "PTS", "Depok", [
    ["Sistem Informasi", 545, 80],
    ["Teknik Informatika", 550, 81],
  ]),
];

export const CAMPUS_DISCLAIMER =
  "Data merupakan estimasi skor aman berdasarkan tingkat persaingan historis.";
