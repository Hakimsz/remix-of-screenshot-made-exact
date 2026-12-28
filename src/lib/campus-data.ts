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
  province: string;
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
  province: string,
  majors: [string, number, number][],
): Campus => ({
  id,
  short,
  name,
  type,
  city,
  province,
  majors: majors.map(([n, snbt, rapor]) => ({ name: n, snbt, rapor })),
});

/** Angka di bawah adalah estimasi berdasarkan tingkat persaingan historis, bukan data resmi. */
export const CAMPUSES: Campus[] = [
  // ========================
  // PTN AKADEMIK — JAWA
  // ========================
  c("ui", "UI", "Universitas Indonesia", "PTN", "Depok", "Jawa Barat", [
    ["Pendidikan Dokter", 745, 94],
    ["Ilmu Komputer", 735, 94],
    ["Manajemen", 705, 92],
    ["Ilmu Hukum", 695, 91],
  ]),
  c("itb", "ITB", "Institut Teknologi Bandung", "PTN", "Bandung", "Jawa Barat", [
    ["STEI — Komputasi", 740, 94],
    ["FTI — Teknik Industri", 715, 93],
    ["SBM — Manajemen", 700, 92],
  ]),
  c("ugm", "UGM", "Universitas Gadjah Mada", "PTN", "Yogyakarta", "DI Yogyakarta", [
    ["Kedokteran", 735, 94],
    ["Teknologi Informasi", 715, 93],
    ["Psikologi", 695, 91],
    ["Akuntansi", 690, 91],
  ]),
  c("its", "ITS", "Institut Teknologi Sepuluh Nopember", "PTN", "Surabaya", "Jawa Timur", [
    ["Teknik Informatika", 710, 92],
    ["Sistem Informasi", 690, 91],
    ["Teknik Sipil", 665, 89],
  ]),
  c("unpad", "Unpad", "Universitas Padjadjaran", "PTN", "Bandung", "Jawa Barat", [
    ["Pendidikan Dokter", 720, 93],
    ["Ilmu Komunikasi", 665, 89],
    ["Psikologi", 680, 90],
  ]),
  c("undip", "Undip", "Universitas Diponegoro", "PTN", "Semarang", "Jawa Tengah", [
    ["Kedokteran", 715, 93],
    ["Teknik Informatika", 675, 90],
    ["Hukum", 655, 88],
  ]),
  c("unair", "Unair", "Universitas Airlangga", "PTN", "Surabaya", "Jawa Timur", [
    ["Kedokteran", 725, 93],
    ["Farmasi", 680, 90],
    ["Manajemen", 670, 89],
  ]),
  c("ub", "UB", "Universitas Brawijaya", "PTN", "Malang", "Jawa Timur", [
    ["Kedokteran", 705, 92],
    ["Teknik Informatika", 670, 89],
    ["Ilmu Administrasi Bisnis", 640, 87],
  ]),
  c("ipb", "IPB", "IPB University", "PTN", "Bogor", "Jawa Barat", [
    ["Ilmu Komputer", 670, 89],
    ["Agribisnis", 640, 87],
    ["Statistika & Sains Data", 665, 89],
  ]),
  c("uns", "UNS", "Universitas Sebelas Maret", "PTN", "Surakarta", "Jawa Tengah", [
    ["Kedokteran", 700, 92],
    ["Informatika", 650, 88],
    ["Manajemen", 640, 87],
  ]),
  c("upi", "UPI", "Universitas Pendidikan Indonesia", "PTN", "Bandung", "Jawa Barat", [
    ["Pendidikan Guru SD", 620, 87],
    ["Ilmu Komputer", 640, 87],
    ["Psikologi", 635, 87],
  ]),
  c("uny", "UNY", "Universitas Negeri Yogyakarta", "PTN", "Yogyakarta", "DI Yogyakarta", [
    ["Psikologi", 635, 87],
    ["Pendidikan Bahasa Inggris", 620, 86],
    ["Manajemen", 630, 87],
  ]),
  c("unj", "UNJ", "Universitas Negeri Jakarta", "PTN", "Jakarta", "DKI Jakarta", [
    ["Ilmu Komunikasi", 645, 88],
    ["Psikologi", 640, 87],
    ["Pendidikan Guru SD", 615, 86],
  ]),
  c("upnvj", "UPNVJ", "UPN Veteran Jakarta", "PTN", "Jakarta", "DKI Jakarta", [
    ["Kedokteran", 695, 91],
    ["Ilmu Komunikasi", 635, 87],
    ["Informatika", 640, 87],
  ]),
  c("upnvyk", "UPNVYK", "UPN Veteran Yogyakarta", "PTN", "Yogyakarta", "DI Yogyakarta", [
    ["Teknik Pertambangan", 655, 88],
    ["Teknik Perminyakan", 650, 88],
    ["Ilmu Komunikasi", 625, 86],
  ]),
  c("unnes", "UNNES", "Universitas Negeri Semarang", "PTN", "Semarang", "Jawa Tengah", [
    ["Teknik Informatika", 630, 87],
    ["Ilmu Hukum", 615, 86],
    ["Pendidikan Guru SD", 605, 85],
  ]),
  c("unesa", "UNESA", "Universitas Negeri Surabaya", "PTN", "Surabaya", "Jawa Timur", [
    ["Psikologi", 625, 86],
    ["Teknik Informatika", 620, 86],
    ["Manajemen", 615, 86],
  ]),
  c("unsoed", "Unsoed", "Universitas Jenderal Soedirman", "PTN", "Purwokerto", "Jawa Tengah", [
    ["Pendidikan Dokter", 695, 91],
    ["Keperawatan", 625, 86],
    ["Manajemen", 615, 86],
  ]),
  c("unej", "Unej", "Universitas Jember", "PTN", "Jember", "Jawa Timur", [
    ["Pendidikan Dokter", 690, 91],
    ["Farmasi", 635, 87],
    ["Ilmu Hukum", 605, 85],
  ]),
  c("untirta", "Untirta", "Universitas Sultan Ageng Tirtayasa", "PTN", "Serang", "Banten", [
    ["Kedokteran", 680, 90],
    ["Teknik Industri", 615, 86],
    ["Ilmu Komunikasi", 605, 85],
  ]),

  // ========================
  // PTN AKADEMIK — SUMATRA
  // ========================
  c("usu", "USU", "Universitas Sumatera Utara", "PTN", "Medan", "Sumatera Utara", [
    ["Pendidikan Dokter", 690, 91],
    ["Ilmu Hukum", 625, 86],
    ["Ilmu Komputer", 635, 87],
  ]),
  c("unand", "Unand", "Universitas Andalas", "PTN", "Padang", "Sumatera Barat", [
    ["Kedokteran", 690, 91],
    ["Farmasi", 640, 87],
    ["Teknik Sipil", 615, 86],
  ]),
  c("unri", "Unri", "Universitas Riau", "PTN", "Pekanbaru", "Riau", [
    ["Pendidikan Dokter", 675, 90],
    ["Teknik Informatika", 615, 86],
    ["Akuntansi", 600, 85],
  ]),
  c("unsri", "Unsri", "Universitas Sriwijaya", "PTN", "Palembang", "Sumatera Selatan", [
    ["Pendidikan Dokter", 685, 91],
    ["Teknik Pertambangan", 630, 87],
    ["Ilmu Hukum", 610, 85],
  ]),
  c("unila", "Unila", "Universitas Lampung", "PTN", "Bandar Lampung", "Lampung", [
    ["Pendidikan Dokter", 680, 90],
    ["Teknik Informatika", 615, 86],
    ["Manajemen", 600, 85],
  ]),
  c("usk", "USK", "Universitas Syiah Kuala", "PTN", "Banda Aceh", "Aceh", [
    ["Pendidikan Dokter", 675, 90],
    ["Teknik Sipil", 605, 85],
    ["Informatika", 610, 85],
  ]),
  c("unja", "Unja", "Universitas Jambi", "PTN", "Jambi", "Jambi", [
    ["Kedokteran", 665, 89],
    ["Sistem Informasi", 595, 84],
    ["Akuntansi", 585, 84],
  ]),
  c("unib", "Unib", "Universitas Bengkulu", "PTN", "Bengkulu", "Bengkulu", [
    ["Kedokteran", 660, 89],
    ["Informatika", 590, 84],
    ["Ilmu Hukum", 580, 83],
  ]),

  // ========================
  // PTKIN (UIN)
  // ========================
  c("uinjkt", "UIN Jakarta", "UIN Syarif Hidayatullah Jakarta", "PTN", "Tangerang Selatan", "Banten", [
    ["Kedokteran", 685, 91],
    ["Psikologi", 625, 86],
    ["Teknik Informatika", 620, 86],
  ]),
  c("uinsuka", "UIN Suka", "UIN Sunan Kalijaga Yogyakarta", "PTN", "Yogyakarta", "DI Yogyakarta", [
    ["Psikologi", 615, 86],
    ["Teknik Informatika", 610, 85],
    ["Ilmu Komunikasi", 605, 85],
  ]),
  c("uinsgd", "UIN SGD", "UIN Sunan Gunung Djati Bandung", "PTN", "Bandung", "Jawa Barat", [
    ["Teknik Informatika", 605, 85],
    ["Psikologi", 600, 85],
    ["Manajemen", 595, 84],
  ]),
  c("uinmalang", "UIN Malang", "UIN Maulana Malik Ibrahim Malang", "PTN", "Malang", "Jawa Timur", [
    ["Pendidikan Dokter", 670, 90],
    ["Farmasi", 615, 86],
    ["Teknik Informatika", 600, 85],
  ]),
  c("uinws", "UIN Walisongo", "UIN Walisongo Semarang", "PTN", "Semarang", "Jawa Tengah", [
    ["Gizi", 595, 84],
    ["Psikologi", 590, 84],
    ["Teknologi Informasi", 585, 83],
  ]),

  // ========================
  // PTN AKADEMIK — BALI & NUSA TENGGARA
  // ========================
  c("unud", "Unud", "Universitas Udayana", "PTN", "Denpasar", "Bali", [
    ["Kedokteran", 700, 92],
    ["Pariwisata", 620, 86],
    ["Teknologi Informasi", 625, 86],
  ]),
  c("undiksha", "Undiksha", "Universitas Pendidikan Ganesha", "PTN", "Singaraja", "Bali", [
    ["Kedokteran", 665, 89],
    ["Ilmu Komputer", 595, 84],
    ["Pendidikan Bahasa Inggris", 580, 83],
  ]),
  c("unram", "Unram", "Universitas Mataram", "PTN", "Mataram", "Nusa Tenggara Barat", [
    ["Pendidikan Dokter", 675, 90],
    ["Teknik Informatika", 600, 85],
    ["Ilmu Hukum", 585, 84],
  ]),
  c("undana", "Undana", "Universitas Nusa Cendana", "PTN", "Kupang", "Nusa Tenggara Timur", [
    ["Pendidikan Dokter", 660, 89],
    ["Ilmu Komputer", 580, 83],
    ["Kesehatan Masyarakat", 575, 83],
  ]),

  // ========================
  // PTN AKADEMIK — KALIMANTAN
  // ========================
  c("untan", "Untan", "Universitas Tanjungpura", "PTN", "Pontianak", "Kalimantan Barat", [
    ["Pendidikan Dokter", 670, 90],
    ["Informatika", 595, 84],
    ["Manajemen", 585, 84],
  ]),
  c("ulm", "ULM", "Universitas Lambung Mangkurat", "PTN", "Banjarmasin", "Kalimantan Selatan", [
    ["Kedokteran", 675, 90],
    ["Ilmu Komputer", 595, 84],
    ["Ilmu Hukum", 585, 84],
  ]),
  c("unmul", "Unmul", "Universitas Mulawarman", "PTN", "Samarinda", "Kalimantan Timur", [
    ["Kedokteran", 680, 90],
    ["Teknik Pertambangan", 615, 86],
    ["Informatika", 600, 85],
  ]),
  c("itk", "ITK", "Institut Teknologi Kalimantan", "PTN", "Balikpapan", "Kalimantan Timur", [
    ["Informatika", 610, 85],
    ["Teknik Industri", 600, 85],
    ["Sistem Informasi", 595, 84],
  ]),
  c("upr", "UPR", "Universitas Palangka Raya", "PTN", "Palangka Raya", "Kalimantan Tengah", [
    ["Pendidikan Dokter", 655, 89],
    ["Teknik Informatika", 580, 83],
    ["Manajemen", 570, 82],
  ]),

  // ========================
  // PTN AKADEMIK — SULAWESI
  // ========================
  c("unhas", "Unhas", "Universitas Hasanuddin", "PTN", "Makassar", "Sulawesi Selatan", [
    ["Pendidikan Dokter", 695, 92],
    ["Teknik Informatika", 635, 87],
    ["Ilmu Hubungan Internasional", 625, 86],
  ]),
  c("unm", "UNM", "Universitas Negeri Makassar", "PTN", "Makassar", "Sulawesi Selatan", [
    ["Psikologi", 610, 85],
    ["Pendidikan Guru SD", 590, 84],
    ["Teknik Informatika & Komputer", 605, 85],
  ]),
  c("unsrat", "Unsrat", "Universitas Sam Ratulangi", "PTN", "Manado", "Sulawesi Utara", [
    ["Pendidikan Dokter", 675, 90],
    ["Teknik Informatika", 595, 84],
    ["Akuntansi", 585, 84],
  ]),
  c("untad", "Untad", "Universitas Tadulako", "PTN", "Palu", "Sulawesi Tengah", [
    ["Kedokteran", 660, 89],
    ["Teknik Informatika", 585, 84],
    ["Farmasi", 590, 84],
  ]),
  c("uho", "UHO", "Universitas Halu Oleo", "PTN", "Kendari", "Sulawesi Tenggara", [
    ["Pendidikan Dokter", 660, 89],
    ["Teknik Informatika", 580, 83],
    ["Kesehatan Masyarakat", 575, 83],
  ]),
  c("ung", "UNG", "Universitas Negeri Gorontalo", "PTN", "Gorontalo", "Gorontalo", [
    ["Kedokteran", 655, 89],
    ["Sistem Informasi", 575, 83],
    ["Farmasi", 585, 84],
  ]),

  // ========================
  // PTN AKADEMIK — MALUKU & PAPUA
  // ========================
  c("unpatti", "Unpatti", "Universitas Pattimura", "PTN", "Ambon", "Maluku", [
    ["Pendidikan Dokter", 655, 89],
    ["Ilmu Hukum", 575, 83],
    ["Teknik Kelautan", 570, 82],
  ]),
  c("unkhair", "Unkhair", "Universitas Khairun", "PTN", "Ternate", "Maluku Utara", [
    ["Pendidikan Dokter", 650, 88],
    ["Teknik Pertambangan", 585, 84],
    ["Informatika", 570, 82],
  ]),
  c("uncen", "Uncen", "Universitas Cenderawasih", "PTN", "Jayapura", "Papua", [
    ["Pendidikan Dokter", 650, 88],
    ["Teknik Informatika", 570, 82],
    ["Ilmu Pemerintahan", 565, 82],
  ]),
  c("unipa", "Unipa", "Universitas Papua", "PTN", "Manokwari", "Papua Barat", [
    ["Pendidikan Dokter", 645, 88],
    ["Teknik Informatika", 565, 82],
    ["Kehutanan", 560, 81],
  ]),

  // ========================
  // PTN VOKASI & POLITEKNIK NEGERI
  // ========================
  c("polban", "Polban", "Politeknik Negeri Bandung", "Vokasi", "Bandung", "Jawa Barat", [
    ["D4 Teknik Informatika", 650, 88],
    ["D4 Akuntansi Manajemen Pemerintahan", 625, 86],
    ["D3 Teknik Mesin", 605, 85],
  ]),
  c("pens", "PENS", "Politeknik Elektronika Negeri Surabaya", "Vokasi", "Surabaya", "Jawa Timur", [
    ["D4 Teknik Informatika", 655, 89],
    ["D4 Teknik Telekomunikasi", 620, 86],
    ["D4 Teknologi Game", 615, 86],
  ]),
  c("pnj", "PNJ", "Politeknik Negeri Jakarta", "Vokasi", "Depok", "Jawa Barat", [
    ["D4 Teknik Multimedia & Jaringan", 635, 87],
    ["D4 Keuangan & Perbankan", 615, 86],
    ["D4 Administrasi Bisnis Terapan", 600, 85],
  ]),
  c("sv-ugm", "SV UGM", "Sekolah Vokasi UGM", "Vokasi", "Yogyakarta", "DI Yogyakarta", [
    ["D4 Teknologi Rekayasa Perangkat Lunak", 665, 89],
    ["D4 Manajemen & Penilaian Properti", 625, 86],
    ["D4 Bahasa Inggris", 610, 85],
  ]),
  c("vokasi-ui", "Vokasi UI", "Program Pendidikan Vokasi UI", "Vokasi", "Depok", "Jawa Barat", [
    ["D3 Akuntansi", 630, 87],
    ["D3 Humas", 615, 86],
    ["D3 Manajemen Rumah Sakit", 605, 85],
  ]),
  c("sv-ipb", "SV IPB", "Sekolah Vokasi IPB University", "Vokasi", "Bogor", "Jawa Barat", [
    ["D4 Teknologi Rekayasa Komputer", 615, 86],
    ["D4 Manajemen Agribisnis", 595, 84],
    ["D4 Paramedik Veteriner", 620, 86],
  ]),
  c("polinema", "Polinema", "Politeknik Negeri Malang", "Vokasi", "Malang", "Jawa Timur", [
    ["D4 Teknik Informatika", 630, 87],
    ["D4 Akuntansi Manajemen", 600, 85],
  ]),
  c("ppns", "PPNS", "Politeknik Perkapalan Negeri Surabaya", "Vokasi", "Surabaya", "Jawa Timur", [
    ["D4 Teknik Keselamatan & Kesehatan Kerja", 625, 86],
    ["D4 Teknik Bangunan Kapal", 585, 83],
  ]),
  c("polines", "Polines", "Politeknik Negeri Semarang", "Vokasi", "Semarang", "Jawa Tengah", [
    ["D4 Komputerisasi Akuntansi", 605, 85],
    ["D4 Teknik Telekomunikasi", 595, 84],
  ]),
  c("polmed", "Polmed", "Politeknik Negeri Medan", "Vokasi", "Medan", "Sumatera Utara", [
    ["D4 Teknologi Rekayasa Perangkat Lunak", 595, 84],
    ["D4 Akuntansi Keuangan Publik", 585, 84],
  ]),
  c("pnp", "PNP", "Politeknik Negeri Padang", "Vokasi", "Padang", "Sumatera Barat", [
    ["D4 Teknologi Rekayasa Perangkat Lunak", 590, 84],
    ["D3 Teknik Sipil", 575, 83],
  ]),
  c("polsri", "Polsri", "Politeknik Negeri Sriwijaya", "Vokasi", "Palembang", "Sumatera Selatan", [
    ["D4 Manajemen Informatika", 590, 84],
    ["D4 Teknik Energi", 585, 84],
  ]),
  c("poliban", "Poliban", "Politeknik Negeri Banjarmasin", "Vokasi", "Banjarmasin", "Kalimantan Selatan", [
    ["D4 Sistem Informasi Kota Cerdas", 575, 83],
    ["D3 Teknik Pertambangan", 585, 84],
  ]),
  c("pnup", "PNUP", "Politeknik Negeri Ujung Pandang", "Vokasi", "Makassar", "Sulawesi Selatan", [
    ["D4 Teknik Multimedia & Jaringan", 585, 84],
    ["D4 Administrasi Bisnis", 575, 83],
  ]),
  c("polnam", "Polnam", "Politeknik Negeri Ambon", "Vokasi", "Ambon", "Maluku", [
    ["D4 Teknologi Rekayasa Sistem Kelistrikan Migas", 570, 82],
    ["D3 Administrasi Bisnis", 555, 81],
  ]),

  // ========================
  // PTS UNGGULAN
  // ========================
  c("binus", "Binus", "Universitas Bina Nusantara", "PTS", "Jakarta", "DKI Jakarta", [
    ["Computer Science", 610, 85],
    ["Desain Komunikasi Visual", 580, 83],
    ["International Business", 590, 84],
  ]),
  c("telkom", "Tel-U", "Telkom University", "PTS", "Bandung", "Jawa Barat", [
    ["S1 Informatika", 600, 85],
    ["Teknik Telekomunikasi", 580, 83],
    ["Manajemen Bisnis Telekomunikasi", 570, 82],
  ]),
  c("umy", "UMY", "Universitas Muhammadiyah Yogyakarta", "PTS", "Yogyakarta", "DI Yogyakarta", [
    ["Kedokteran", 620, 86],
    ["Hubungan Internasional", 550, 81],
  ]),
  c("uii", "UII", "Universitas Islam Indonesia", "PTS", "Yogyakarta", "DI Yogyakarta", [
    ["Kedokteran", 625, 86],
    ["Informatika", 565, 82],
    ["Ilmu Hukum", 560, 82],
  ]),
  c("trisakti", "Usakti", "Universitas Trisakti", "PTS", "Jakarta", "DKI Jakarta", [
    ["Kedokteran Gigi", 600, 85],
    ["Akuntansi", 555, 81],
  ]),
  c("unpar", "Unpar", "Universitas Katolik Parahyangan", "PTS", "Bandung", "Jawa Barat", [
    ["Hubungan Internasional", 590, 84],
    ["Arsitektur", 585, 84],
  ]),
  c("atmajaya", "UAJ", "Universitas Katolik Atma Jaya", "PTS", "Jakarta", "DKI Jakarta", [
    ["Kedokteran", 615, 86],
    ["Psikologi", 565, 82],
  ]),
  c("umm", "UMM", "Universitas Muhammadiyah Malang", "PTS", "Malang", "Jawa Timur", [
    ["Kedokteran", 605, 85],
    ["Informatika", 540, 80],
  ]),
  c("gunadarma", "UG", "Universitas Gunadarma", "PTS", "Depok", "Jawa Barat", [
    ["Sistem Informasi", 545, 80],
    ["Teknik Informatika", 550, 81],
  ]),
  c("uph", "UPH", "Universitas Pelita Harapan", "PTS", "Tangerang", "Banten", [
    ["Kedokteran", 615, 86],
    ["Manajemen", 560, 82],
    ["Hukum", 555, 81],
  ]),
  c("prasmul", "Prasmul", "Universitas Prasetiya Mulya", "PTS", "Tangerang", "Banten", [
    ["Business", 595, 84],
    ["Finance & Banking", 585, 84],
    ["Software Engineering", 580, 83],
  ]),
  c("ubaya", "Ubaya", "Universitas Surabaya", "PTS", "Surabaya", "Jawa Timur", [
    ["Kedokteran", 605, 85],
    ["Farmasi", 570, 82],
    ["Psikologi", 555, 81],
  ]),
  c("ums", "UMS", "Universitas Muhammadiyah Surakarta", "PTS", "Surakarta", "Jawa Tengah", [
    ["Kedokteran", 610, 85],
    ["Teknik Informatika", 550, 81],
    ["Farmasi", 565, 82],
  ]),
  c("udinus", "Udinus", "Universitas Dian Nuswantoro", "PTS", "Semarang", "Jawa Tengah", [
    ["Teknik Informatika", 550, 81],
    ["Sistem Informasi", 540, 80],
    ["Desain Komunikasi Visual", 535, 80],
  ]),
  c("umsu", "UMSU", "Universitas Muhammadiyah Sumatera Utara", "PTS", "Medan", "Sumatera Utara", [
    ["Kedokteran", 600, 85],
    ["Ilmu Hukum", 535, 80],
    ["Manajemen", 530, 80],
  ]),
  c("unibos", "Unibos", "Universitas Bosowa", "PTS", "Makassar", "Sulawesi Selatan", [
    ["Kedokteran", 595, 84],
    ["Teknik Sipil", 525, 79],
    ["Manajemen", 520, 79],
  ]),
];

export const CAMPUS_PROVINCES: string[] = Array.from(
  new Set(CAMPUSES.map((campus) => campus.province)),
).sort((a, b) => a.localeCompare(b));

export const CAMPUS_DISCLAIMER =
  "Data merupakan estimasi skor aman berdasarkan tingkat persaingan historis.";
