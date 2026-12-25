/** Konten statis halaman Program Intensif & Voucher Skuling. */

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
