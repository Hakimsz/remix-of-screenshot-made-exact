import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ChevronDown, LayoutGrid, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { useIsMobile } from "@/hooks/use-mobile";
import { cn } from "@/lib/utils";

const FEATURES = [
  {
    to: "/",
    title: "Dashboard",
    desc: "Ringkasan progres dan target harian.",
    badge: "POPULER",
    emoji: "🏠",
    iconBg: "bg-blue-50 border-blue-100",
  },
  {
    to: "/target",
    title: "Target Kampus",
    desc: "Temukan kampus dan prodi impian.",
    badge: "GRATIS",
    emoji: "🎯",
    iconBg: "bg-indigo-50 border-indigo-100",
  },
  {
    to: "/snbp",
    title: "SNBP Tracker",
    desc: "Pantau nilai rapor semester 1–5.",
    badge: "GRATIS",
    emoji: "🧮",
    iconBg: "bg-emerald-50 border-emerald-100",
  },
  {
    to: "/snbt",
    title: "SNBT Tracker",
    desc: "Evaluasi skor dan subtes tryout.",
    badge: "POPULER",
    emoji: "📈",
    iconBg: "bg-violet-50 border-violet-100",
  },
  {
    to: "/tryout-mini",
    title: "Tryout UTBK",
    desc: "Tryout 7 subtes IRT langsung di Skuling.",
    badge: "SKULING",
    emoji: "🚀",
    iconBg: "bg-purple-50 border-purple-100",
  },
  {
    to: "/analisis-ptn",
    title: "Analisis PTN",
    desc: "Rasionalisasi SNBP & gap SNBT.",
    badge: "GRATIS",
    emoji: "📊",
    iconBg: "bg-fuchsia-50 border-fuchsia-100",
  },
  {
    to: "/minat-jurusan",
    title: "Tes Minat Jurusan",
    desc: "Temukan minat & jurusan yang cocok.",
    badge: "GRATIS",
    emoji: "🧭",
    iconBg: "bg-amber-50 border-amber-100",
  },
  {
    to: "/kuota-sekolah",
    title: "Cek Kuota Sekolah",
    desc: "Simulasikan peringkat eligible SNBP.",
    badge: "GRATIS",
    emoji: "🏫",
    iconBg: "bg-teal-50 border-teal-100",
  },
  {
    to: "/rasionalisasi-tka",
    title: "Rasionalisasi TKA & Rapor",
    desc: "Bandingkan rapor dengan skor TKA.",
    badge: "GRATIS",
    emoji: "📐",
    iconBg: "bg-sky-50 border-sky-100",
  },
  {
    to: "/materi",
    title: "Materi & Cheat-Sheet",
    desc: "Belajar ringkas, tandai progresmu.",
    badge: "GRATIS",
    emoji: "📚",
    iconBg: "bg-orange-50 border-orange-100",
  },
  {
    to: "/jadwal",
    title: "Jadwal & Pomodoro",
    desc: "Atur waktu dan sesi belajar fokus.",
    badge: "GRATIS",
    emoji: "⏰",
    iconBg: "bg-rose-50 border-rose-100",
  },
  {
    to: "/jadwal-seleksi",
    title: "Jadwal Seleksi PTN",
    desc: "Tanggal penting SNBP, SNBT, TKA, Mandiri.",
    badge: "BARU",
    emoji: "📅",
    iconBg: "bg-cyan-50 border-cyan-100",
  },
  {
    to: "/artikel-info",
    title: "Artikel & Info",
    desc: "Kabar SNPMB, TKA, SNBP, SNBT, OSN.",
    badge: "BARU",
    emoji: "📰",
    iconBg: "bg-pink-50 border-pink-100",
  },
  {
    to: "/pengaturan",
    title: "Pengaturan",
    desc: "Kelola data dan backup progres.",
    badge: "GRATIS",
    emoji: "⚙️",
    iconBg: "bg-slate-100 border-slate-200",
  },
] as const;

function badgeClass(badge: string) {
  switch (badge) {
    case "BARU":
      return "bg-rose-100 text-rose-700";
    case "POPULER":
      return "bg-violet-100 text-violet-700";
    case "PROMO 10%":
    case "SKULING":
      return "bg-amber-200 text-amber-950";
    default:
      return "bg-emerald-100 text-emerald-700";
  }
}

export function FeatureMenu() {
  const [open, setOpen] = useState(false);
  const mobile = useIsMobile();
  const trigger = (
    <Button
      variant="outline"
      size="sm"
      className="w-full rounded-full border-indigo-200 bg-white font-semibold text-primary shadow-xs hover:bg-indigo-50 md:w-auto"
    >
      <LayoutGrid className="text-indigo-600" />
      Semua Fitur
      <ChevronDown />
    </Button>
  );
  const content = (
    <nav aria-label="Daftar semua fitur" className="grid grid-cols-2 gap-2.5 p-1">
      {FEATURES.map((feature) => (
        <Link
          key={feature.to}
          to={feature.to}
          onClick={() => setOpen(false)}
          className="group flex min-w-0 flex-col gap-2.5 rounded-2xl border border-border/80 bg-card p-3 transition-all hover:-translate-y-0.5 hover:border-indigo-200 hover:bg-indigo-50/40 hover:shadow-md focus-visible:outline-2 focus-visible:outline-ring sm:flex-row sm:items-start"
        >
          <span
            className={cn(
              "flex size-10 shrink-0 items-center justify-center rounded-xl border text-xl shadow-2xs transition-transform group-hover:scale-105",
              feature.iconBg,
            )}
            aria-hidden="true"
          >
            {feature.emoji}
          </span>
          <span className="min-w-0">
            <span
              className={cn(
                "mb-1 inline-flex rounded-full px-2 py-0.5 text-[9px] font-extrabold tracking-wide",
                badgeClass(feature.badge),
              )}
            >
              {feature.badge}
            </span>
            <span className="block text-xs font-bold text-foreground sm:text-sm">
              {feature.title}
            </span>
            <span
              className="mt-0.5 block truncate text-[11px] text-muted-foreground sm:text-xs"
              title={feature.desc}
            >
              {feature.desc}
            </span>
          </span>
        </Link>
      ))}
      <Link
        to="/program-skuling"
        onClick={() => setOpen(false)}
        className="group col-span-2 flex min-w-0 items-center gap-3 rounded-2xl border border-amber-300 bg-gradient-to-r from-amber-50 via-yellow-50 to-orange-50 p-3.5 shadow-xs transition-all hover:-translate-y-0.5 hover:border-amber-400 hover:shadow-md focus-visible:outline-2 focus-visible:outline-ring"
      >
        <span
          className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 text-2xl shadow-sm transition-transform group-hover:scale-105"
          aria-hidden="true"
        >
          🚀
        </span>
        <span className="min-w-0">
          <span
            className={cn(
              "mb-1 inline-flex rounded-full px-2 py-0.5 text-[9px] font-extrabold tracking-wide",
              badgeClass("PROMO 10%"),
            )}
          >
            DISKON 10%
          </span>
          <span className="block text-xs font-extrabold text-amber-950 sm:text-sm">
            Program Intensif & Voucher Skuling
          </span>
          <span className="mt-0.5 block truncate text-[11px] text-amber-900/80 sm:text-xs">
            Tryout IRT, bank soal HOTS, pakai kode SKL-GASAMBIS.
          </span>
        </span>
      </Link>
    </nav>
  );
  if (mobile)
    return (
      <Drawer open={open} onOpenChange={setOpen} shouldScaleBackground={false}>
        <DrawerTrigger asChild>{trigger}</DrawerTrigger>
        <DrawerContent className="max-h-[90dvh] rounded-t-2xl">
          <DrawerHeader className="relative pr-14 text-left">
            <DrawerTitle>✨ Semua Fitur</DrawerTitle>
            <DrawerDescription>Semua alat gratis untuk perjalanan menuju PTN.</DrawerDescription>
            <DrawerClose asChild>
              <Button
                variant="ghost"
                size="icon"
                aria-label="Tutup semua fitur"
                className="absolute right-3 top-2"
              >
                <X />
              </Button>
            </DrawerClose>
          </DrawerHeader>
          <div className="overflow-y-auto px-3 pb-[max(1rem,env(safe-area-inset-bottom))]">
            {content}
          </div>
        </DrawerContent>
      </Drawer>
    );
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>{trigger}</PopoverTrigger>
      <PopoverContent
        align="end"
        className="max-h-(--radix-popover-content-available-height) w-[640px] max-w-[calc(100vw-2rem)] overflow-y-auto rounded-2xl border-indigo-100 bg-card p-4 text-card-foreground shadow-xl"
        aria-label="Semua Fitur"
      >
        <h2 className="text-base font-extrabold">✨ Jelajahi Semua Fitur</h2>
        <p className="mb-3 mt-0.5 text-xs text-muted-foreground">
          Alat belajar lengkap & gratis, tanpa perlu daftar akun.
        </p>
        {content}
      </PopoverContent>
    </Popover>
  );
}
