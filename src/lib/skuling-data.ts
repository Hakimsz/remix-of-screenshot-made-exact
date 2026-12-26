/** Konten statis halaman Program Intensif & Voucher Skuling. */

export interface SkulingBenefit {
  id: "irt" | "hots" | "pembahasan";
  title: string;
  desc: string;
}

export interface SkulingFeatureGroup {
  id: "freestyle" | "xplain" | "tryout" | "battle" | "other";
  title: string;
  items: string[];
}

export interface SkulingPlan {
  id: string;
  name: string;
  users: "1 User" | "4 User";
  price: string;
  originalPrice?: string;
  subtitle: string;
  badge?: string;
  tagline: string;
}

export const SKULING_BENEFITS: SkulingBenefit[] = [
  {
    id: "irt",
    title: "Tryout IRT",
    desc: "Paket soal HOTS sesuai framework UTBK, TKA, Mandiri & Kedinasan dengan skoring IRT, retake tanpa batas, dan cek probabilitas.",
  },
  {
    id: "hots",
    title: "Bank Soal HOTS",
    desc: "36.000+ soal di Freestyle Pro per topik (termasuk soal asli) + atur jumlah soal & batas waktu + asisten AI.",
  },
  {
    id: "pembahasan",
    title: "Pembahasan Lengkap",
    desc: "300+ modul Xplain Pro (audio materi & section), unlock pembahasan tiap soal, serta Battle Pro tanpa batas SmartEnergy.",
  },
];

export const SKULING_FEATURE_GROUPS: SkulingFeatureGroup[] = [
  {
    id: "freestyle",
    title: "Latsol di Freestyle Pro",
    items: [
      "36.000+ soal ujian masuk PTN, TKA, Sekolah, Mandiri, dan Kedinasan",
      "Unlock pembahasan lengkap",
      "Latihan soal per topik, termasuk soal asli",
      "Tentukan sendiri jumlah soal & batas waktu",
      "Tanya asisten AI kalau masih bingung",
    ],
  },
  {
    id: "xplain",
    title: "Belajar di Xplain Pro",
    items: [
      "300+ modul belajar di UTBK-SNBT, TKA, Sekolah, Mandiri, dan Kedinasan",
      "Dirancang dengan gaya bahasa asik ala Skuling",
      "Latihan soal per section pembelajaran",
      "Audio materi & integrasi Freestyle + Skully AI",
    ],
  },
  {
    id: "tryout",
    title: "Simulasi di Tryout Pro",
    items: [
      "Paket soal HOTS seperti ujian aslinya",
      "Tipe soal sesuai framework UTBK, TKA, Mandiri, dan Kedinasan",
      "Skoring berbasis IRT maupun benar/salah",
      "Retake TO berkali-kali tanpa batas",
      "Cek probabilitas jurusan & kampus idaman sesuai skor TO",
    ],
  },
  {
    id: "battle",
    title: "Tanding di Battle Pro",
    items: [
      "Battle sepuasnya tanpa batasan SmartEnergy",
      "Bisa blacklist sampai 3 subtes",
      "Unlock semua pembahasan tiap soal",
      "Tantang semua Battle Star & Duel Elite (coming soon)",
    ],
  },
  {
    id: "other",
    title: "Benefits Pro Lainnya",
    items: [
      "Komunitas grup eksklusif untuk diskusi & tanya jawab 24/7",
      "Support group dengan SkulChamps Pro ambis lainnya",
      "History & Review + Competency Analysis tanpa batas",
      "Translasi di 10+ subtes bahasa & Squad eksklusif SkulChamps Pro",
    ],
  },
];

export const SKULING_PLANS: SkulingPlan[] = [
  {
    id: "ambis-1m",
    name: "Paket Ambis 1 Bulan",
    users: "1 User",
    price: "Rp79.000",
    subtitle: "Bonus 400 SmartCoins (setara 4x tryout)",
    tagline: "Siap ngambis!",
  },
  {
    id: "ambis-3m",
    name: "Paket Ambis 3 Bulan",
    users: "1 User",
    price: "Rp199.000",
    originalPrice: "Rp237.000",
    badge: "Hemat 16%",
    subtitle: "Setara Rp66.334/bulan · Bonus 1200 SmartCoins (12x TO)",
    tagline: "Siap ngambis!",
  },
  {
    id: "utbk-2027-1u",
    name: "Paket SAMPAI UTBK 2027",
    users: "1 User",
    price: "Rp249.000",
    badge: "Rekomendasi",
    subtitle: "Aktif 25 Des 2026 – 30 Apr 2027 · Bonus 1600 SmartCoins (16x TO)",
    tagline: "Siap keterima PTN 2027!",
  },
  {
    id: "ambis-6m",
    name: "Paket Ambis 6 Bulan",
    users: "1 User",
    price: "Rp329.000",
    originalPrice: "Rp474.000",
    badge: "Hemat 30%",
    subtitle: "Setara Rp54.834/bulan · Bonus 2400 SmartCoins (24x TO)",
    tagline: "Siap ngambis!",
  },
  {
    id: "ambis-12m",
    name: "Paket Ambis 12 Bulan",
    users: "1 User",
    price: "Rp429.000",
    originalPrice: "Rp948.000",
    badge: "Hemat 54%",
    subtitle: "Setara Rp35.750/bulan · Bonus 3400 SmartCoins (34x TO)",
    tagline: "Siap ngambis!",
  },
  {
    id: "patungan-3m",
    name: "Paket Patungan 4 Akun 3 Bulan",
    users: "4 User",
    price: "Rp640.000",
    originalPrice: "Rp948.000",
    badge: "Hemat 32%",
    subtitle: "Setara Rp53.334/bulan/user · 1200 SmartCoins/akun",
    tagline: "Ngambis bareng!",
  },
  {
    id: "patungan-utbk-2027",
    name: "Paket Patungan SAMPAI UTBK 2027",
    users: "4 User",
    price: "Rp799.000",
    originalPrice: "Rp996.000",
    badge: "Hemat 19%",
    subtitle: "Aktif 25 Des 2026 – 30 Apr 2027 · 1600 SmartCoins/akun",
    tagline: "Siap keterima PTN 2027! barengan!",
  },
  {
    id: "patungan-6m",
    name: "Paket Patungan 4 Akun 6 Bulan",
    users: "4 User",
    price: "Rp1.000.000",
    originalPrice: "Rp1.896.000",
    badge: "Hemat 47%",
    subtitle: "Setara Rp41.667/bulan/user · 2400 SmartCoins/akun",
    tagline: "Ngambis bareng!",
  },
  {
    id: "patungan-12m",
    name: "Paket Patungan 4 Akun 12 Bulan",
    users: "4 User",
    price: "Rp1.400.000",
    originalPrice: "Rp3.792.000",
    badge: "Hemat 63%",
    subtitle: "Setara Rp29.167/bulan/user · 3400 SmartCoins/akun",
    tagline: "Ngambis bareng!",
  },
];

export const SKULING_COMPARISON: { feature: string; free: boolean; pro: boolean }[] = [
  { feature: "Latihan soal dasar per subtes", free: true, pro: true },
  { feature: "Tryout percobaan", free: true, pro: true },
  { feature: "Freestyle Pro (36.000+ soal & AI)", free: false, pro: true },
  { feature: "Xplain Pro (300+ modul & audio)", free: false, pro: true },
  { feature: "Tryout Pro (IRT, retake & probabilitas)", free: false, pro: true },
  { feature: "Battle Pro (tanpa batas SmartEnergy)", free: false, pro: true },
  { feature: "Komunitas SkulChamps Pro & History", free: false, pro: true },
  { feature: "Diskon 10% dengan kode Sobat PTN", free: false, pro: true },
];
