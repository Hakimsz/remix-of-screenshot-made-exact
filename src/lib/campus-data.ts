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
  // ==========================================
  // PTN AKADEMIK — JAWA BARAT, BANTEN & DKI JAKARTA
  // ==========================================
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
  c("ipb", "IPB", "IPB University", "PTN", "Bogor", "Jawa Barat", [
    ["Ilmu Komputer", 670, 89],
    ["Agribisnis", 640, 87],
    ["Statistika & Sains Data", 665, 89],
  ]),
  c("unpad", "Unpad", "Universitas Padjadjaran", "PTN", "Bandung", "Jawa Barat", [
    ["Pendidikan Dokter", 720, 93],
    ["Ilmu Komunikasi", 665, 89],
    ["Psikologi", 680, 90],
  ]),
  c("upi", "UPI", "Universitas Pendidikan Indonesia", "PTN", "Bandung", "Jawa Barat", [
    ["Pendidikan Guru SD", 620, 87],
    ["Ilmu Komputer", 640, 87],
    ["Psikologi", 635, 87],
  ]),
  c("isbi-bandung", "ISBI Bandung", "ISBI Bandung", "PTN", "Bandung", "Jawa Barat", [
    ["Tari", 560, 81],
    ["Televisi dan Film", 585, 83],
  ]),
  c("unsil", "Unsil", "Universitas Siliwangi", "PTN", "Tasikmalaya", "Jawa Barat", [
    ["Informatika", 605, 85],
    ["Kesehatan Masyarakat", 595, 84],
    ["Manajemen", 590, 84],
  ]),
  c("unsika", "Unsika", "Universitas Singaperbangsa Karawang", "PTN", "Karawang", "Jawa Barat", [
    ["Teknik Informatika", 605, 85],
    ["Ilmu Komunikasi", 590, 84],
    ["Ilmu Hukum", 585, 84],
  ]),
  c("untirta", "Untirta", "Universitas Sultan Ageng Tirtayasa", "PTN", "Serang", "Banten", [
    ["Kedokteran", 680, 90],
    ["Teknik Industri", 615, 86],
    ["Ilmu Komunikasi", 605, 85],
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

  // ==========================================
  // PTN AKADEMIK — JAWA TENGAH & DIY
  // ==========================================
  c("ugm", "UGM", "Universitas Gadjah Mada", "PTN", "Yogyakarta", "DI Yogyakarta", [
    ["Kedokteran", 735, 94],
    ["Teknologi Informasi", 715, 93],
    ["Psikologi", 695, 91],
    ["Akuntansi", 690, 91],
  ]),
  c("uny", "UNY", "Universitas Negeri Yogyakarta", "PTN", "Yogyakarta", "DI Yogyakarta", [
    ["Psikologi", 635, 87],
    ["Pendidikan Bahasa Inggris", 620, 86],
    ["Manajemen", 630, 87],
  ]),
  c("upnvyk", "UPNVYK", "UPN Veteran Yogyakarta", "PTN", "Yogyakarta", "DI Yogyakarta", [
    ["Teknik Pertambangan", 655, 88],
    ["Teknik Perminyakan", 650, 88],
    ["Ilmu Komunikasi", 625, 86],
  ]),
  c("isi-yogyakarta", "ISI Yogya", "ISI Yogyakarta", "PTN", "Yogyakarta", "DI Yogyakarta", [
    ["Desain Komunikasi Visual", 615, 86],
    ["Film dan Televisi", 605, 85],
  ]),
  c("undip", "Undip", "Universitas Diponegoro", "PTN", "Semarang", "Jawa Tengah", [
    ["Kedokteran", 715, 93],
    ["Teknik Informatika", 675, 90],
    ["Hukum", 655, 88],
  ]),
  c("unnes", "UNNES", "Universitas Negeri Semarang", "PTN", "Semarang", "Jawa Tengah", [
    ["Teknik Informatika", 630, 87],
    ["Ilmu Hukum", 615, 86],
    ["Pendidikan Guru SD", 605, 85],
  ]),
  c("unsoed", "Unsoed", "Universitas Jenderal Soedirman", "PTN", "Purwokerto", "Jawa Tengah", [
    ["Pendidikan Dokter", 695, 91],
    ["Keperawatan", 625, 86],
    ["Manajemen", 615, 86],
  ]),
  c("uns", "UNS", "Universitas Sebelas Maret", "PTN", "Surakarta", "Jawa Tengah", [
    ["Kedokteran", 700, 92],
    ["Informatika", 650, 88],
    ["Manajemen", 640, 87],
  ]),
  c("untidar", "Untidar", "Universitas Tidar", "PTN", "Magelang", "Jawa Tengah", [
    ["Teknologi Informasi", 595, 84],
    ["Manajemen", 585, 84],
    ["Ilmu Komunikasi", 585, 84],
  ]),
  c("isi-surakarta", "ISI Solo", "ISI Surakarta", "PTN", "Surakarta", "Jawa Tengah", [
    ["Desain Komunikasi Visual", 590, 84],
    ["Film dan Televisi", 580, 83],
  ]),

  // ==========================================
  // PTN AKADEMIK — JAWA TIMUR
  // ==========================================
  c("unair", "Unair", "Universitas Airlangga", "PTN", "Surabaya", "Jawa Timur", [
    ["Kedokteran", 725, 93],
    ["Farmasi", 680, 90],
    ["Manajemen", 670, 89],
  ]),
  c("its", "ITS", "Institut Teknologi Sepuluh Nopember", "PTN", "Surabaya", "Jawa Timur", [
    ["Teknik Informatika", 710, 92],
    ["Sistem Informasi", 690, 91],
    ["Teknik Sipil", 665, 89],
  ]),
  c("unesa", "UNESA", "Universitas Negeri Surabaya", "PTN", "Surabaya", "Jawa Timur", [
    ["Psikologi", 625, 86],
    ["Teknik Informatika", 620, 86],
    ["Manajemen", 615, 86],
  ]),
  c("upnvjt", "UPNVJT", "UPN Veteran Jawa Timur", "PTN", "Surabaya", "Jawa Timur", [
    ["Informatika", 625, 86],
    ["Ilmu Komunikasi", 615, 86],
    ["Teknik Industri", 610, 85],
  ]),
  c("ub", "UB", "Universitas Brawijaya", "PTN", "Malang", "Jawa Timur", [
    ["Kedokteran", 705, 92],
    ["Teknik Informatika", 670, 89],
    ["Ilmu Administrasi Bisnis", 640, 87],
  ]),
  c("um", "UM", "Universitas Negeri Malang", "PTN", "Malang", "Jawa Timur", [
    ["Psikologi", 630, 87],
    ["Teknik Informatika", 625, 86],
    ["Pendidikan Guru SD", 610, 85],
  ]),
  c("unej", "Unej", "Universitas Jember", "PTN", "Jember", "Jawa Timur", [
    ["Pendidikan Dokter", 690, 91],
    ["Farmasi", 635, 87],
    ["Ilmu Hukum", 605, 85],
  ]),
  c("utm", "UTM", "Universitas Trunojoyo Madura", "PTN", "Bangkalan", "Jawa Timur", [
    ["Teknik Informatika", 585, 84],
    ["Ilmu Hukum", 575, 83],
    ["Manajemen", 575, 83],
  ]),

  // ==========================================
  // PTN AKADEMIK — SUMATRA
  // ==========================================
  c("usk", "USK", "Universitas Syiah Kuala", "PTN", "Banda Aceh", "Aceh", [
    ["Pendidikan Dokter", 675, 90],
    ["Teknik Sipil", 605, 85],
    ["Informatika", 610, 85],
  ]),
  c("unimal", "Unimal", "Universitas Malikussaleh", "PTN", "Lhokseumawe", "Aceh", [
    ["Kedokteran", 655, 89],
    ["Teknik Informatika", 585, 84],
    ["Ilmu Komunikasi", 570, 82],
  ]),
  c("utu", "UTU", "Universitas Teuku Umar", "PTN", "Meulaboh", "Aceh", [
    ["Kesehatan Masyarakat", 565, 82],
    ["Teknik Sipil", 560, 81],
  ]),
  c("unsam", "Unsam", "Universitas Samudra", "PTN", "Langsa", "Aceh", [
    ["Informatika", 560, 81],
    ["Ilmu Hukum", 555, 81],
  ]),
  c("usu", "USU", "Universitas Sumatera Utara", "PTN", "Medan", "Sumatera Utara", [
    ["Pendidikan Dokter", 690, 91],
    ["Ilmu Hukum", 625, 86],
    ["Ilmu Komputer", 635, 87],
  ]),
  c("unimed", "Unimed", "Universitas Negeri Medan", "PTN", "Medan", "Sumatera Utara", [
    ["Pendidikan Guru SD", 595, 84],
    ["Ilmu Komputer", 605, 85],
    ["Manajemen", 595, 84],
  ]),
  c("unri", "Unri", "Universitas Riau", "PTN", "Pekanbaru", "Riau", [
    ["Pendidikan Dokter", 675, 90],
    ["Teknik Informatika", 615, 86],
    ["Akuntansi", 600, 85],
  ]),
  c("umrah", "UMRAH", "Universitas Maritim Raja Ali Haji", "PTN", "Tanjungpinang", "Kepulauan Riau", [
    ["Teknik Informatika", 575, 83],
    ["Ilmu Pemerintahan", 565, 82],
  ]),
  c("unand", "Unand", "Universitas Andalas", "PTN", "Padang", "Sumatera Barat", [
    ["Kedokteran", 690, 91],
    ["Farmasi", 640, 87],
    ["Teknik Sipil", 615, 86],
  ]),
  c("unp", "UNP", "Universitas Negeri Padang", "PTN", "Padang", "Sumatera Barat", [
    ["Informatika", 605, 85],
    ["Psikologi", 600, 85],
    ["Pendidikan Guru SD", 590, 84],
  ]),
  c("isi-padangpanjang", "ISI PP", "ISI Padang Panjang", "PTN", "Padang Panjang", "Sumatera Barat", [
    ["Desain Komunikasi Visual", 565, 82],
    ["Televisi dan Film", 560, 81],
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
  c("unsri", "Unsri", "Universitas Sriwijaya", "PTN", "Palembang", "Sumatera Selatan", [
    ["Pendidikan Dokter", 685, 91],
    ["Teknik Pertambangan", 630, 87],
    ["Ilmu Hukum", 610, 85],
  ]),
  c("ubb", "UBB", "Universitas Bangka Belitung", "PTN", "Pangkalpinang", "Kepulauan Bangka Belitung", [
    ["Teknik Pertambangan", 575, 83],
    ["Ilmu Hukum", 565, 82],
  ]),
  c("unila", "Unila", "Universitas Lampung", "PTN", "Bandar Lampung", "Lampung", [
    ["Pendidikan Dokter", 680, 90],
    ["Teknik Informatika", 615, 86],
    ["Manajemen", 600, 85],
  ]),
  c("itera", "ITERA", "Institut Teknologi Sumatera", "PTN", "Lampung Selatan", "Lampung", [
    ["Teknik Informatika", 605, 85],
    ["Teknik Sipil", 585, 84],
    ["Farmasi", 595, 84],
  ]),

  // ==========================================
  // PTKIN (UIN)
  // ==========================================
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

  // ==========================================
  // PTN AKADEMIK — KALIMANTAN
  // ==========================================
  c("untan", "Untan", "Universitas Tanjungpura", "PTN", "Pontianak", "Kalimantan Barat", [
    ["Pendidikan Dokter", 670, 90],
    ["Informatika", 595, 84],
    ["Manajemen", 585, 84],
  ]),
  c("upr", "UPR", "Universitas Palangka Raya", "PTN", "Palangka Raya", "Kalimantan Tengah", [
    ["Pendidikan Dokter", 655, 89],
    ["Teknik Informatika", 580, 83],
    ["Manajemen", 570, 82],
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
  c("ubt", "UBT", "Universitas Borneo Tarakan", "PTN", "Tarakan", "Kalimantan Utara", [
    ["Teknik Sipil", 565, 82],
    ["Manajemen", 560, 81],
    ["Keperawatan", 575, 83],
  ]),

  // ==========================================
  // PTN AKADEMIK — BALI, NUSA TENGGARA & SULAWESI
  // ==========================================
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
  c("isi-bali", "ISI Bali", "ISI Denpasar / ISI Bali", "PTN", "Denpasar", "Bali", [
    ["Desain Komunikasi Visual", 585, 84],
    ["Desain Interior", 575, 83],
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
  c("unimor", "Unimor", "Universitas Timor", "PTN", "Kefamenanu", "Nusa Tenggara Timur", [
    ["Teknologi Informasi", 550, 81],
    ["Agribisnis", 545, 80],
  ]),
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
  c("ith", "ITH", "Institut Teknologi B.J. Habibie", "PTN", "Parepare", "Sulawesi Selatan", [
    ["Ilmu Komputer", 575, 83],
    ["Sistem Informasi", 570, 82],
  ]),
  c("unsrat", "Unsrat", "Universitas Sam Ratulangi", "PTN", "Manado", "Sulawesi Utara", [
    ["Pendidikan Dokter", 675, 90],
    ["Teknik Informatika", 595, 84],
    ["Akuntansi", 585, 84],
  ]),
  c("unima", "Unima", "Universitas Negeri Manado", "PTN", "Tondano", "Sulawesi Utara", [
    ["Teknik Informatika", 570, 82],
    ["Psikologi", 565, 82],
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
  c("usn-kolaka", "USN", "Universitas Sembilanbelas November Kolaka", "PTN", "Kolaka", "Sulawesi Tenggara", [
    ["Sistem Informasi", 555, 81],
    ["Teknik Pertambangan", 565, 82],
  ]),
  c("unsulbar", "Unsulbar", "Universitas Sulawesi Barat", "PTN", "Majene", "Sulawesi Barat", [
    ["Teknik Informatika", 555, 81],
    ["Keperawatan", 560, 81],
  ]),
  c("ung", "UNG", "Universitas Negeri Gorontalo", "PTN", "Gorontalo", "Gorontalo", [
    ["Kedokteran", 655, 89],
    ["Sistem Informasi", 575, 83],
    ["Farmasi", 585, 84],
  ]),

  // ==========================================
  // PTN AKADEMIK — MALUKU & PAPUA
  // ==========================================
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
  c("unmus", "Unmus", "Universitas Musamus Merauke", "PTN", "Merauke", "Papua Selatan", [
    ["Teknik Informatika", 555, 81],
    ["Teknik Sipil", 550, 81],
  ]),
  c("isbi-papua", "ISBI Papua", "ISBI Tanah Papua", "PTN", "Jayapura", "Papua", [
    ["Desain Komunikasi Visual", 545, 80],
    ["Seni Tari", 540, 80],
  ]),

  // ==========================================
  // PTN VOKASI & POLITEKNIK NEGERI — SUMATRA
  // ==========================================
  c("pnl", "PNL", "Politeknik Negeri Lhokseumawe", "Vokasi", "Lhokseumawe", "Aceh", [
    ["D4 Teknik Informatika", 575, 83],
    ["D4 Teknologi Rekayasa Kimia Industri", 570, 82],
  ]),
  c("polmed", "Polmed", "Politeknik Negeri Medan", "Vokasi", "Medan", "Sumatera Utara", [
    ["D4 Teknologi Rekayasa Perangkat Lunak", 595, 84],
    ["D4 Akuntansi Keuangan Publik", 585, 84],
  ]),
  c("pnp", "PNP", "Politeknik Negeri Padang", "Vokasi", "Padang", "Sumatera Barat", [
    ["D4 Teknologi Rekayasa Perangkat Lunak", 590, 84],
    ["D3 Teknik Sipil", 575, 83],
  ]),
  c("ppnp", "Politani Payakumbuh", "Politeknik Pertanian Negeri Payakumbuh", "Vokasi", "Payakumbuh", "Sumatera Barat", [
    ["D4 Agribisnis", 560, 81],
    ["D4 Teknologi Rekayasa Pangan", 565, 82],
  ]),
  c("polbeng", "Polbeng", "Politeknik Negeri Bengkalis", "Vokasi", "Bengkalis", "Riau", [
    ["D4 Rekayasa Perangkat Lunak", 565, 82],
    ["D4 Akuntansi Keuangan Publik", 560, 81],
  ]),
  c("polibatam", "Polibatam", "Politeknik Negeri Batam", "Vokasi", "Batam", "Kepulauan Riau", [
    ["D4 Teknologi Rekayasa Perangkat Lunak", 600, 85],
    ["D4 Akuntansi Manajerial", 585, 84],
  ]),
  c("polsri", "Polsri", "Politeknik Negeri Sriwijaya", "Vokasi", "Palembang", "Sumatera Selatan", [
    ["D4 Manajemen Informatika", 590, 84],
    ["D4 Teknik Energi", 585, 84],
  ]),
  c("polman-babel", "Polman Babel", "Politeknik Manufaktur Negeri Bangka Belitung", "Vokasi", "Sungailiat", "Kepulauan Bangka Belitung", [
    ["D4 Teknologi Rekayasa Perangkat Lunak", 565, 82],
    ["D4 Teknik Mesin dan Manufaktur", 560, 81],
  ]),
  c("polinela", "Polinela", "Politeknik Negeri Lampung", "Vokasi", "Bandar Lampung", "Lampung", [
    ["D4 Teknologi Rekayasa Internet", 575, 83],
    ["D4 Pengelolaan Agribisnis", 565, 82],
  ]),
  c("akn-rl", "AKN RL", "Akademi Komunitas Negeri Rejang Lebong", "Vokasi", "Rejang Lebong", "Bengkulu", [
    ["D2 Teknik Komputer", 535, 79],
    ["D2 Budidaya Tanaman Hortikultura", 530, 79],
  ]),

  // ==========================================
  // PTN VOKASI & POLITEKNIK NEGERI — JAWA
  // ==========================================
  c("pnj", "PNJ", "Politeknik Negeri Jakarta", "Vokasi", "Depok", "Jawa Barat", [
    ["D4 Teknik Multimedia & Jaringan", 635, 87],
    ["D4 Keuangan & Perbankan", 615, 86],
    ["D4 Administrasi Bisnis Terapan", 600, 85],
  ]),
  c("polimedia", "Polimedia", "Politeknik Negeri Media Kreatif", "Vokasi", "Jakarta", "DKI Jakarta", [
    ["D4 Desain Mode", 590, 84],
    ["D4 Teknologi Rekayasa Multimedia", 600, 85],
    ["D3 Desain Grafis", 585, 84],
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
  c("polban", "Polban", "Politeknik Negeri Bandung", "Vokasi", "Bandung", "Jawa Barat", [
    ["D4 Teknik Informatika", 650, 88],
    ["D4 Akuntansi Manajemen Pemerintahan", 625, 86],
    ["D3 Teknik Mesin", 605, 85],
  ]),
  c("polman-bandung", "Polman Bandung", "Politeknik Manufaktur Bandung", "Vokasi", "Bandung", "Jawa Barat", [
    ["D4 Teknologi Rekayasa Otomasi", 615, 86],
    ["D4 Teknologi Rekayasa Manufaktur", 610, 85],
  ]),
  c("polindra", "Polindra", "Politeknik Negeri Indramayu", "Vokasi", "Indramayu", "Jawa Barat", [
    ["D4 Rekayasa Perangkat Lunak", 575, 83],
    ["D3 Teknik Informatika", 565, 82],
  ]),
  c("polsub", "Polsub", "Politeknik Negeri Subang", "Vokasi", "Subang", "Jawa Barat", [
    ["D4 Teknologi Rekayasa Perangkat Lunak", 570, 82],
    ["D3 Keperawatan", 575, 83],
  ]),
  c("sv-ugm", "SV UGM", "Sekolah Vokasi UGM", "Vokasi", "Yogyakarta", "DI Yogyakarta", [
    ["D4 Teknologi Rekayasa Perangkat Lunak", 665, 89],
    ["D4 Manajemen & Penilaian Properti", 625, 86],
    ["D4 Bahasa Inggris", 610, 85],
  ]),
  c("polines", "Polines", "Politeknik Negeri Semarang", "Vokasi", "Semarang", "Jawa Tengah", [
    ["D4 Komputerisasi Akuntansi", 605, 85],
    ["D4 Teknik Telekomunikasi", 595, 84],
  ]),
  c("polimarin", "Polimarin", "Politeknik Maritim Negeri Indonesia", "Vokasi", "Semarang", "Jawa Tengah", [
    ["D4 Transportasi Laut", 585, 84],
    ["D3 Nautika", 575, 83],
  ]),
  c("pnc", "PNC", "Politeknik Negeri Cilacap", "Vokasi", "Cilacap", "Jawa Tengah", [
    ["D4 Rekayasa Keamanan Siber", 580, 83],
    ["D3 Teknik Informatika", 565, 82],
  ]),
  c("pens", "PENS", "Politeknik Elektronika Negeri Surabaya", "Vokasi", "Surabaya", "Jawa Timur", [
    ["D4 Teknik Informatika", 655, 89],
    ["D4 Teknik Telekomunikasi", 620, 86],
    ["D4 Teknologi Game", 615, 86],
  ]),
  c("ppns", "PPNS", "Politeknik Perkapalan Negeri Surabaya", "Vokasi", "Surabaya", "Jawa Timur", [
    ["D4 Teknik Keselamatan & Kesehatan Kerja", 625, 86],
    ["D4 Teknik Bangunan Kapal", 585, 83],
  ]),
  c("polinema", "Polinema", "Politeknik Negeri Malang", "Vokasi", "Malang", "Jawa Timur", [
    ["D4 Teknik Informatika", 630, 87],
    ["D4 Akuntansi Manajemen", 600, 85],
  ]),
  c("polije", "Polije", "Politeknik Negeri Jember", "Vokasi", "Jember", "Jawa Timur", [
    ["D4 Teknik Informatika", 595, 84],
    ["D4 Gizi Klinik", 600, 85],
  ]),
  c("poliwangi", "Poliwangi", "Politeknik Negeri Banyuwangi", "Vokasi", "Banyuwangi", "Jawa Timur", [
    ["D4 Teknologi Rekayasa Perangkat Lunak", 570, 82],
    ["D4 Manajemen Bisnis Pariwisata", 565, 82],
  ]),
  c("pnm", "PNM", "Politeknik Negeri Madiun", "Vokasi", "Madiun", "Jawa Timur", [
    ["D4 Perkeretaapian", 585, 84],
    ["D3 Teknologi Informasi", 565, 82],
  ]),
  c("poltera", "Poltera", "Politeknik Negeri Madura", "Vokasi", "Sampang", "Jawa Timur", [
    ["D4 Teknologi Rekayasa Otomasi", 555, 81],
    ["D3 Keperawatan", 565, 82],
  ]),
  c("akn-blitar", "AKN Blitar", "AKN Putra Sang Fajar Blitar", "Vokasi", "Blitar", "Jawa Timur", [
    ["D2 Administrasi Server dan Jaringan Komputer", 540, 80],
    ["D2 Pengolahan Hasil Ternak Unggas", 535, 79],
  ]),
  c("akn-pacitan", "AKN Pacitan", "Akademi Komunitas Negeri Pacitan", "Vokasi", "Pacitan", "Jawa Timur", [
    ["D2 Pemeliharaan Komputer dan Jaringan", 535, 79],
    ["D2 Tata Laksana Studio Produksi", 530, 79],
  ]),

  // ==========================================
  // PTN VOKASI & POLITEKNIK NEGERI — KALIMANTAN
  // ==========================================
  c("polnep", "Polnep", "Politeknik Negeri Pontianak", "Vokasi", "Pontianak", "Kalimantan Barat", [
    ["D4 Arsitektur Bangunan Gedung", 575, 83],
    ["D3 Teknik Informatika", 570, 82],
  ]),
  c("politap", "Politap", "Politeknik Negeri Ketapang", "Vokasi", "Ketapang", "Kalimantan Barat", [
    ["D4 Teknologi Rekayasa Konstruksi Jalan", 555, 81],
    ["D3 Teknologi Informasi", 550, 81],
  ]),
  c("poltesa", "Poltesa", "Politeknik Negeri Sambas", "Vokasi", "Sambas", "Kalimantan Barat", [
    ["D4 Akuntansi Sektor Publik", 550, 81],
    ["D3 Manajemen Informatika", 545, 80],
  ]),
  c("poliban", "Poliban", "Politeknik Negeri Banjarmasin", "Vokasi", "Banjarmasin", "Kalimantan Selatan", [
    ["D4 Sistem Informasi Kota Cerdas", 575, 83],
    ["D3 Teknik Pertambangan", 585, 84],
  ]),
  c("politala", "Politala", "Politeknik Negeri Tanah Laut", "Vokasi", "Tanah Laut", "Kalimantan Selatan", [
    ["D4 Teknologi Rekayasa Komputer Jaringan", 555, 81],
    ["D3 Teknologi Informasi", 550, 81],
  ]),
  c("polnes", "Polnes", "Politeknik Negeri Samarinda", "Vokasi", "Samarinda", "Kalimantan Timur", [
    ["D4 Teknik Informatika Multimedia", 580, 83],
    ["D4 Akuntansi Manajerial", 570, 82],
  ]),
  c("politani-samarinda", "Politani Samarinda", "Politeknik Pertanian Negeri Samarinda", "Vokasi", "Samarinda", "Kalimantan Timur", [
    ["D4 Teknologi Rekayasa Perangkat Lunak", 560, 81],
    ["D4 Pengelolaan Hutan", 555, 81],
  ]),
  c("poltekba", "Poltekba", "Politeknik Negeri Balikpapan", "Vokasi", "Balikpapan", "Kalimantan Timur", [
    ["D4 Pengelolaan Perhotelan", 570, 82],
    ["D3 Teknik Elektronika", 565, 82],
  ]),
  c("pnn", "PNN", "Politeknik Negeri Nunukan", "Vokasi", "Nunukan", "Kalimantan Utara", [
    ["D3 Administrasi Bisnis", 540, 80],
    ["D3 Teknik Alat Berat", 550, 81],
  ]),

  // ==========================================
  // PTN VOKASI — BALI, NUSA TENGGARA, SULAWESI, MALUKU & PAPUA
  // ==========================================
  c("pnb", "PNB", "Politeknik Negeri Bali", "Vokasi", "Badung", "Bali", [
    ["D4 Manajemen Bisnis Pariwisata", 595, 84],
    ["D4 Teknologi Rekayasa Perangkat Lunak", 590, 84],
  ]),
  c("poltekpar-lombok", "Poltekpar Lombok", "Politeknik Pariwisata Lombok", "Vokasi", "Lombok Tengah", "Nusa Tenggara Barat", [
    ["D4 Usaha Perjalanan Wisata", 565, 82],
    ["D3 Tata Hidang", 550, 81],
  ]),
  c("pnk", "PNK", "Politeknik Negeri Kupang", "Vokasi", "Kupang", "Nusa Tenggara Timur", [
    ["D4 Teknik Mesin Produksi dan Perawatan", 555, 81],
    ["D3 Akuntansi", 550, 81],
  ]),
  c("politani-kupang", "Politani Kupang", "Politeknik Pertanian Negeri Kupang", "Vokasi", "Kupang", "Nusa Tenggara Timur", [
    ["D4 Pengelolaan Agribisnis", 545, 80],
    ["D3 Kesehatan Hewan", 550, 81],
  ]),
  c("pnup", "PNUP", "Politeknik Negeri Ujung Pandang", "Vokasi", "Makassar", "Sulawesi Selatan", [
    ["D4 Teknik Multimedia & Jaringan", 585, 84],
    ["D4 Administrasi Bisnis", 575, 83],
  ]),
  c("politani-pangkep", "Politani Pangkep", "Politeknik Pertanian Negeri Pangkajene Kepulauan", "Vokasi", "Pangkep", "Sulawesi Selatan", [
    ["D4 Agroindustri", 550, 81],
    ["D4 Teknologi Pembenihan Ikan", 545, 80],
  ]),
  c("polimdo", "Polimdo", "Politeknik Negeri Manado", "Vokasi", "Manado", "Sulawesi Utara", [
    ["D4 Teknik Informatika", 575, 83],
    ["D4 Manajemen Bisnis", 565, 82],
  ]),
  c("polnustar", "Polnustar", "Politeknik Negeri Nusa Utara", "Vokasi", "Sangihe", "Sulawesi Utara", [
    ["D3 Keperawatan", 550, 81],
    ["D3 Sistem Informasi", 540, 80],
  ]),
  c("polnam", "Polnam", "Politeknik Negeri Ambon", "Vokasi", "Ambon", "Maluku", [
    ["D4 Teknologi Rekayasa Sistem Kelistrikan Migas", 570, 82],
    ["D3 Administrasi Bisnis", 555, 81],
  ]),
  c("polikant", "Polikant", "Politeknik Perikanan Negeri Tual", "Vokasi", "Tual", "Maluku", [
    ["D4 Teknologi Rekayasa Pengolahan Hasil Perikanan", 540, 80],
    ["D3 Agribisnis Perikanan", 535, 79],
  ]),
  c("polinef", "Polinef", "Politeknik Negeri Fakfak", "Vokasi", "Fakfak", "Papua Barat", [
    ["D3 Manajemen Informatika", 535, 79],
    ["D3 Teknik Sipil", 535, 79],
  ]),

  // ==========================================
  // PTS UNGGULAN — JABODETABEK & BANTEN
  // ==========================================
  c("binus", "Binus", "Universitas Bina Nusantara", "PTS", "Jakarta", "DKI Jakarta", [
    ["Computer Science", 610, 85],
    ["Desain Komunikasi Visual", 580, 83],
    ["International Business", 590, 84],
  ]),
  c("trisakti", "Usakti", "Universitas Trisakti", "PTS", "Jakarta", "DKI Jakarta", [
    ["Kedokteran Gigi", 600, 85],
    ["Akuntansi", 555, 81],
  ]),
  c("untar", "Untar", "Universitas Tarumanagara", "PTS", "Jakarta", "DKI Jakarta", [
    ["Kedokteran", 605, 85],
    ["Manajemen", 560, 82],
    ["Psikologi", 560, 82],
  ]),
  c("atmajaya", "UAJ", "Universitas Katolik Atma Jaya", "PTS", "Jakarta", "DKI Jakarta", [
    ["Kedokteran", 615, 86],
    ["Psikologi", 565, 82],
  ]),
  c("uhamka", "Uhamka", "Universitas Muhammadiyah Prof. Dr. Hamka", "PTS", "Jakarta", "DKI Jakarta", [
    ["Kedokteran", 595, 84],
    ["Farmasi", 555, 81],
    ["Psikologi", 545, 80],
  ]),
  c("mercubuana", "UMB", "Universitas Mercu Buana", "PTS", "Jakarta", "DKI Jakarta", [
    ["Ilmu Komunikasi", 545, 80],
    ["Teknik Informatika", 545, 80],
    ["Manajemen", 540, 80],
  ]),
  c("uph", "UPH", "Universitas Pelita Harapan", "PTS", "Tangerang", "Banten", [
    ["Kedokteran", 615, 86],
    ["Manajemen", 560, 82],
    ["Hukum", 555, 81],
  ]),
  c("umn", "UMN", "Universitas Multimedia Nusantara", "PTS", "Tangerang", "Banten", [
    ["Informatika", 575, 83],
    ["Desain Komunikasi Visual", 570, 82],
    ["Ilmu Komunikasi", 565, 82],
  ]),
  c("prasmul", "Prasmul", "Universitas Prasetiya Mulya", "PTS", "Tangerang", "Banten", [
    ["Business", 595, 84],
    ["Finance & Banking", 585, 84],
    ["Software Engineering", 580, 83],
  ]),
  c("gunadarma", "UG", "Universitas Gunadarma", "PTS", "Depok", "Jawa Barat", [
    ["Sistem Informasi", 545, 80],
    ["Teknik Informatika", 550, 81],
  ]),

  // ==========================================
  // PTS UNGGULAN — JAWA BARAT
  // ==========================================
  c("telkom", "Tel-U", "Telkom University", "PTS", "Bandung", "Jawa Barat", [
    ["S1 Informatika", 600, 85],
    ["Teknik Telekomunikasi", 580, 83],
    ["Manajemen Bisnis Telekomunikasi", 570, 82],
  ]),
  c("unpar", "Unpar", "Universitas Katolik Parahyangan", "PTS", "Bandung", "Jawa Barat", [
    ["Hubungan Internasional", 590, 84],
    ["Arsitektur", 585, 84],
  ]),
  c("unisba", "Unisba", "Universitas Islam Bandung", "PTS", "Bandung", "Jawa Barat", [
    ["Kedokteran", 600, 85],
    ["Ilmu Komunikasi", 550, 81],
    ["Ilmu Hukum", 545, 80],
  ]),
  c("unpas", "Unpas", "Universitas Pasundan", "PTS", "Bandung", "Jawa Barat", [
    ["Teknik Informatika", 545, 80],
    ["Hubungan Internasional", 540, 80],
  ]),
  c("unikom", "Unikom", "Universitas Komputer Indonesia", "PTS", "Bandung", "Jawa Barat", [
    ["Teknik Informatika", 545, 80],
    ["Desain Komunikasi Visual", 540, 80],
  ]),
  c("presuniv", "PresUniv", "Universitas Presiden", "PTS", "Cikarang", "Jawa Barat", [
    ["International Relations", 565, 82],
    ["Informatics", 565, 82],
    ["Management", 560, 82],
  ]),

  // ==========================================
  // PTS UNGGULAN — JAWA TENGAH & DIY
  // ==========================================
  c("umy", "UMY", "Universitas Muhammadiyah Yogyakarta", "PTS", "Yogyakarta", "DI Yogyakarta", [
    ["Kedokteran", 620, 86],
    ["Hubungan Internasional", 550, 81],
  ]),
  c("uii", "UII", "Universitas Islam Indonesia", "PTS", "Yogyakarta", "DI Yogyakarta", [
    ["Kedokteran", 625, 86],
    ["Informatika", 565, 82],
    ["Ilmu Hukum", 560, 82],
  ]),
  c("uad", "UAD", "Universitas Ahmad Dahlan", "PTS", "Yogyakarta", "DI Yogyakarta", [
    ["Kedokteran", 600, 85],
    ["Farmasi", 560, 82],
    ["Informatika", 545, 80],
  ]),
  c("uajy", "UAJY", "Universitas Atma Jaya Yogyakarta", "PTS", "Yogyakarta", "DI Yogyakarta", [
    ["Informatika", 565, 82],
    ["Ilmu Komunikasi", 560, 82],
    ["Arsitektur", 560, 82],
  ]),
  c("uksw", "UKSW", "Universitas Kristen Satya Wacana", "PTS", "Salatiga", "Jawa Tengah", [
    ["Teknik Informatika", 550, 81],
    ["Psikologi", 545, 80],
    ["Manajemen", 540, 80],
  ]),
  c("udinus", "Udinus", "Universitas Dian Nuswantoro", "PTS", "Semarang", "Jawa Tengah", [
    ["Teknik Informatika", 550, 81],
    ["Sistem Informasi", 540, 80],
    ["Desain Komunikasi Visual", 535, 80],
  ]),
  c("ums", "UMS", "Universitas Muhammadiyah Surakarta", "PTS", "Surakarta", "Jawa Tengah", [
    ["Kedokteran", 610, 85],
    ["Teknik Informatika", 550, 81],
    ["Farmasi", 565, 82],
  ]),

  // ==========================================
  // PTS UNGGULAN — JAWA TIMUR
  // ==========================================
  c("umm", "UMM", "Universitas Muhammadiyah Malang", "PTS", "Malang", "Jawa Timur", [
    ["Kedokteran", 605, 85],
    ["Informatika", 540, 80],
  ]),
  c("ubaya", "Ubaya", "Universitas Surabaya", "PTS", "Surabaya", "Jawa Timur", [
    ["Kedokteran", 605, 85],
    ["Farmasi", 570, 82],
    ["Psikologi", 555, 81],
  ]),
  c("petra", "UK Petra", "Universitas Kristen Petra", "PTS", "Surabaya", "Jawa Timur", [
    ["Arsitektur", 575, 83],
    ["Informatika", 570, 82],
    ["Desain Komunikasi Visual", 565, 82],
  ]),
  c("ukwms", "UKWMS", "Universitas Katolik Widya Mandala", "PTS", "Surabaya", "Jawa Timur", [
    ["Kedokteran", 600, 85],
    ["Farmasi", 565, 82],
    ["Manajemen", 545, 80],
  ]),
  c("ciputra", "UC", "Universitas Ciputra", "PTS", "Surabaya", "Jawa Timur", [
    ["International Business Management", 570, 82],
    ["Informatics", 560, 82],
    ["Kedokteran", 600, 85],
  ]),

  // ==========================================
  // PTS UNGGULAN — LUAR PULAU JAWA
  // ==========================================
  c("umsu", "UMSU", "Universitas Muhammadiyah Sumatera Utara", "PTS", "Medan", "Sumatera Utara", [
    ["Kedokteran", 600, 85],
    ["Ilmu Hukum", 535, 80],
    ["Manajemen", 530, 80],
  ]),
  c("uir", "UIR", "Universitas Islam Riau", "PTS", "Pekanbaru", "Riau", [
    ["Teknik Perminyakan", 555, 81],
    ["Teknik Informatika", 535, 80],
    ["Ilmu Hukum", 530, 80],
  ]),
  c("umi-makassar", "UMI", "Universitas Muslim Indonesia", "PTS", "Makassar", "Sulawesi Selatan", [
    ["Kedokteran", 600, 85],
    ["Farmasi", 555, 81],
    ["Teknik Sipil", 535, 80],
  ]),
  c("unismuh-makassar", "Unismuh", "Universitas Muhammadiyah Makassar", "PTS", "Makassar", "Sulawesi Selatan", [
    ["Kedokteran", 595, 84],
    ["Pendidikan Guru SD", 525, 79],
    ["Manajemen", 525, 79],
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
