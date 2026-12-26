/** Konten statis halaman Program Intensif & Voucher Skuling. */

export interface SkulingPlan {
  id: string;
  name: string;
  duration: string;
  /** Isi sesuai pricelist resmi di screenshot (mis. "Rp49.000" atau "Hubungi / Cek di App"). */
  priceLabel: string;
  highlight?: string;
  features: string[];
}

export const SKULING_PLANS: SkulingPlan[] = [
  {
    id: "starter",
    name: "Gratis / Eksplorasi",
    duration: "Akses dasar",
    priceLabel: "Gratis",
    features: [
      "Latihan soal dasar per subtes",
      "Tryout percobaan terbatas",
      "Terintegrasi dengan tracker Sobat PTN",
    ],
  },
  {
    id: "pro",
    name: "Paket Pro / Intensif",
    duration: "Sesuai pricelist Skuling",
    priceLabel: "Diskon 10% (SKL-GASAMBIS)",
    highlight: "Paling Populer",
    features: [
      "Tryout penuh 7 subtes dengan penilaian IRT",
      "Akses seluruh Bank Soal HOTS",
      "Pembahasan langkah demi langkah & analisis subtes",
    ],
  },
];

export const SKULING_BENEFITS = [
  {
    id: "irt",
    title: "Tryout IRT",
    desc: "Tryout 7 subtes dengan penilaian IRT, jadi skormu dihitung dengan cara yang mendekati UTBK asli.",
  },
  {
    id: "hots",
    title: "Bank Soal HOTS",
    desc: "Kumpulan soal penalaran tingkat tinggi per subtes untuk menambal subtes terlemahmu.",
  },
  {
    id: "pembahasan",
    title: "Pembahasan Lengkap",
    desc: "Penjelasan langkah demi langkah di setiap soal supaya kamu paham letak salahnya.",
  },
] as const;

export const SKULING_COMPARISON: { feature: string; free: boolean; pro: boolean }[] = [
  { feature: "Latihan soal dasar per subtes", free: true, pro: true },
  { feature: "Tryout percobaan", free: true, pro: true },
  { feature: "Tryout penuh 7 subtes dengan penilaian IRT", free: false, pro: true },
  { feature: "Akses seluruh Bank Soal HOTS", free: false, pro: true },
  { feature: "Pembahasan lengkap setiap soal", free: false, pro: true },
  { feature: "Rapor & analisis hasil per subtes", free: false, pro: true },
  { feature: "Diskon 10% dengan kode Sobat PTN", free: false, pro: true },
];
