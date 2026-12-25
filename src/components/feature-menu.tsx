import { useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  BookOpen,
  CalendarDays,
  Compass,
  CalendarClock,
  ClipboardCheck,
  ChartNoAxesCombined,
  ChevronDown,
  GraduationCap,
  LayoutDashboard,
  LayoutGrid,
  Newspaper,
  NotebookPen,
  Scale,
  School,
  Settings,
  TicketPercent,
  TrendingUp,
  X,
} from "lucide-react";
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
    icon: LayoutDashboard,
  },
  {
    to: "/target",
    title: "Target Kampus",
    desc: "Temukan kampus dan prodi impian.",
    badge: "GRATIS",
    icon: GraduationCap,
  },
  {
    to: "/snbp",
    title: "SNBP Tracker",
    desc: "Pantau nilai rapor semester 1–5.",
    badge: "GRATIS",
    icon: NotebookPen,
  },
  {
    to: "/snbt",
    title: "SNBT Tracker",
    desc: "Evaluasi skor dan subtes tryout.",
    badge: "POPULER",
    icon: TrendingUp,
  },
  {
    to: "/tryout-mini",
    title: "Tryout UTBK Mini",
    desc: "Simulasi 7 subtes dalam 10 menit.",
    badge: "GRATIS",
    icon: ClipboardCheck,
  },
  {
    to: "/analisis-ptn",
    title: "Analisis PTN",
    desc: "Rasionalisasi SNBP & gap SNBT.",
    badge: "GRATIS",
    icon: ChartNoAxesCombined,
  },
  {
    to: "/minat-jurusan",
    title: "Tes Minat Jurusan",
    desc: "Temukan minat & jurusan yang cocok.",
    badge: "GRATIS",
    icon: Compass,
  },
  {
    to: "/kuota-sekolah",
    title: "Cek Kuota Sekolah",
    desc: "Simulasikan peringkat eligible SNBP.",
    badge: "GRATIS",
    icon: School,
  },
  {
    to: "/rasionalisasi-tka",
    title: "Rasionalisasi TKA & Rapor",
    desc: "Bandingkan rapor dengan skor TKA.",
    badge: "GRATIS",
    icon: Scale,
  },
  {
    to: "/materi",
    title: "Materi & Cheat-Sheet",
    desc: "Belajar ringkas, tandai progresmu.",
    badge: "GRATIS",
    icon: BookOpen,
  },
  {
    to: "/jadwal",
    title: "Jadwal & Pomodoro",
    desc: "Atur waktu dan sesi belajar fokus.",
    badge: "GRATIS",
    icon: CalendarClock,
  },
  {
    to: "/jadwal-seleksi",
    title: "Jadwal Seleksi PTN",
    desc: "Tanggal penting SNBP, SNBT, TKA, Mandiri.",
    badge: "BARU",
    icon: CalendarDays,
  },
  {
    to: "/artikel-info",
    title: "Artikel & Info",
    desc: "Kabar SNPMB, TKA, SNBP, SNBT, OSN.",
    badge: "BARU",
    icon: Newspaper,
  },
  {
    to: "/pengaturan",
    title: "Pengaturan",
    desc: "Kelola data dan backup progres.",
    badge: "GRATIS",
    icon: Settings,
  },
] as const;

export function FeatureMenu() {
  const [open, setOpen] = useState(false);
  const mobile = useIsMobile();
  const trigger = (
    <Button variant="outline" size="sm" className="w-full rounded-full md:w-auto">
      <LayoutGrid />
      Semua Fitur
      <ChevronDown />
    </Button>
  );
  const content = (
    <nav aria-label="Daftar semua fitur" className="grid grid-cols-2 gap-2 p-1">
      {FEATURES.map((feature) => (
        <Link
          key={feature.to}
          to={feature.to}
          onClick={() => setOpen(false)}
          className="group flex min-w-0 flex-col gap-2 rounded-xl border border-border bg-card p-3 transition-colors hover:bg-accent focus-visible:outline-2 focus-visible:outline-ring sm:flex-row"
        >
          <span
            className={cn(
              "flex size-9 shrink-0 items-center justify-center rounded-xl",
              feature.badge === "BARU" ? "bg-highlight/15 text-primary" : "bg-accent text-primary",
            )}
          >
            <feature.icon className="size-4" />
          </span>
          <span className="min-w-0">
            <span className="mb-1 inline-flex rounded-full bg-accent px-1.5 py-0.5 text-[9px] font-extrabold tracking-wide text-primary">
              {feature.badge}
            </span>
            <span className="block text-xs font-bold sm:text-sm">{feature.title}</span>
            <span
              className="mt-1 block truncate text-[11px] text-muted-foreground sm:text-xs"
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
        className="col-span-2 flex min-w-0 items-center gap-3 rounded-xl border border-cta/60 bg-cta/15 p-3 transition-colors hover:bg-cta/25 focus-visible:outline-2 focus-visible:outline-ring"
      >
        <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-cta/30 text-primary">
          <TicketPercent className="size-4" />
        </span>
        <span className="min-w-0">
          <span className="mb-1 inline-flex rounded-full bg-accent px-1.5 py-0.5 text-[9px] font-extrabold tracking-wide text-primary">
            PROMO 10%
          </span>
          <span className="block text-xs font-bold sm:text-sm">
            Program Intensif & Voucher Skuling
          </span>
          <span className="mt-1 block truncate text-[11px] text-muted-foreground sm:text-xs">
            Tryout IRT, bank soal HOTS, kode SKL-GASAMBIS.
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
            <DrawerTitle>Semua Fitur</DrawerTitle>
            <DrawerDescription>Semua alat untuk perjalanan menuju PTN.</DrawerDescription>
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
        className="max-h-(--radix-popover-content-available-height) w-[620px] max-w-[calc(100vw-2rem)] overflow-y-auto rounded-2xl bg-card p-4 text-card-foreground"
        aria-label="Semua Fitur"
      >
        <h2 className="font-extrabold">Jelajahi Semua Fitur</h2>
        <p className="mb-3 mt-1 text-xs text-muted-foreground">
          Alat belajar gratis, tanpa perlu daftar.
        </p>
        {content}
      </PopoverContent>
    </Popover>
  );
}
