import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import {
  BookOpen,
  CalendarDays,
  ChartNoAxesCombined,
  Compass,
  CalendarClock,
  ClipboardCheck,
  GraduationCap,
  LayoutDashboard,
  Newspaper,
  NotebookPen,
  Scale,
  School,
  Settings,
  TicketPercent,
  Timer,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";

import { MascotAvatar } from "@/components/mascot";
import { VoucherButton } from "@/components/skuling";
import { FeatureMenu } from "@/components/feature-menu";
import { formatClock, usePomodoro } from "@/lib/pomodoro";
import { useStore } from "@/lib/store";
import { BRAND_HANDLE } from "@/lib/types";
import { cn } from "@/lib/utils";
import type { FileRouteTypes } from "@/routeTree.gen";

const NAV = [
  { to: "/", label: "Dashboard", short: "Home", icon: LayoutDashboard },
  { to: "/target", label: "Target Kampus", short: "Target", icon: GraduationCap },
  { to: "/snbp", label: "SNBP Tracker", short: "SNBP", icon: NotebookPen },
  { to: "/snbt", label: "SNBT Tracker", short: "SNBT", icon: TrendingUp },
  { to: "/materi", label: "Materi & Cheat-Sheet", short: "Materi", icon: BookOpen },
  { to: "/jadwal", label: "Jadwal & Pomodoro", short: "Jadwal", icon: CalendarClock },
] as const;

type NavItem = {
  to: FileRouteTypes["to"];
  label: string;
  icon: LucideIcon;
  badge?: string;
};

const NAV_GROUPS: { label: string; items: readonly NavItem[] }[] = [
  { label: "Belajar", items: NAV },
  {
    label: "Alat & Simulasi",
    items: [
      { to: "/tryout-mini", label: "Tryout UTBK Mini", icon: ClipboardCheck, badge: "GRATIS" },
      { to: "/analisis-ptn", label: "Analisis PTN", icon: ChartNoAxesCombined },
      { to: "/minat-jurusan", label: "Tes Minat Jurusan", icon: Compass },
      { to: "/kuota-sekolah", label: "Cek Kuota Sekolah", icon: School },
      { to: "/rasionalisasi-tka", label: "Rasionalisasi TKA", icon: Scale },
    ],
  },
  {
    label: "Info & Program",
    items: [
      { to: "/jadwal-seleksi", label: "Jadwal Seleksi PTN", icon: CalendarDays },
      { to: "/artikel-info", label: "Artikel & Info", icon: Newspaper },
      { to: "/program-skuling", label: "Program Skuling", icon: TicketPercent, badge: "-10%" },
    ],
  },
];

export function Logo({ className }: { className?: string }) {
  return <MascotAvatar className={className} />;
}

function PomodoroPill() {
  const { running, remaining, mode } = usePomodoro();
  if (!running) return null;
  return (
    <Link
      to="/jadwal"
      className="inline-flex items-center gap-1.5 rounded-full bg-primary px-3 py-1.5 text-xs font-bold tabular-nums text-primary-foreground"
      aria-label={`Timer ${mode === "focus" ? "fokus" : "istirahat"} berjalan`}
    >
      <Timer className="size-3.5" />
      {formatClock(remaining)}
    </Link>
  );
}

function LoadingState() {
  return (
    <div className="space-y-4" aria-busy="true" aria-label="Memuat data">
      <div className="h-40 animate-pulse rounded-2xl bg-muted" />
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="h-28 animate-pulse rounded-2xl bg-muted" />
        <div className="h-28 animate-pulse rounded-2xl bg-muted" />
        <div className="h-28 animate-pulse rounded-2xl bg-muted" />
      </div>
    </div>
  );
}

export function AppShell({ children }: { children: ReactNode }) {
  const { ready } = useStore();

  return (
    <div className="min-h-screen bg-background lg:pl-64">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 flex-col bg-sidebar p-4 text-sidebar-foreground lg:flex overflow-y-auto">
        <Link to="/" className="flex items-center gap-3 px-2 py-3">
          <Logo className="size-10 shrink-0" />
          <div className="min-w-0">
            <p className="text-lg font-extrabold leading-tight">Sobat PTN</p>
            <p className="text-xs text-sidebar-foreground/70">All-in-One Study OS</p>
          </div>
        </Link>
        <nav className="mt-4 flex flex-1 flex-col" aria-label="Menu utama">
          {NAV_GROUPS.map((group) => (
            <div key={group.label} className="mb-3">
              <p className="mb-1 px-3 text-[10px] font-bold uppercase tracking-wider text-sidebar-foreground/50">
                {group.label}
              </p>
              <div className="flex flex-col gap-0.5">
                {group.items.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    activeOptions={{ exact: true, includeSearch: false }}
                    className="flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-semibold transition-colors"
                    activeProps={{
                      className: "bg-sidebar-primary text-sidebar-primary-foreground",
                    }}
                    inactiveProps={{
                      className: "text-sidebar-foreground/85 hover:bg-sidebar-accent",
                    }}
                  >
                    <item.icon className="size-5 shrink-0" />
                    <span className="min-w-0 flex-1 whitespace-nowrap">{item.label}</span>
                    {item.badge ? (
                      <span className="-ml-2 shrink-0 rounded-full bg-cta px-1 py-0.5 text-[8px] font-extrabold text-cta-foreground">
                        {item.badge}
                      </span>
                    ) : null}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </nav>
        <Link
          to="/pengaturan"
          className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition-colors"
          activeProps={{ className: "bg-sidebar-primary text-sidebar-primary-foreground" }}
          inactiveProps={{ className: "text-sidebar-foreground/85 hover:bg-sidebar-accent" }}
        >
          <Settings className="size-5 shrink-0" />
          Pengaturan
        </Link>
        <p className="mt-3 px-3 text-xs text-sidebar-foreground/60">{BRAND_HANDLE}</p>
      </aside>

      <header className="sticky top-0 z-30 border-b border-border bg-background/90 backdrop-blur">
        <div className="mx-auto flex min-h-14 max-w-6xl flex-wrap items-center gap-2 px-4 pt-2 md:h-14 md:flex-nowrap md:pt-0 lg:px-8">
          <Link to="/" className="flex min-w-0 items-center gap-2 lg:hidden">
            <Logo className="size-8 shrink-0" />
            <span className="truncate text-base font-extrabold text-primary">Sobat PTN</span>
          </Link>
          <p className="hidden min-w-0 truncate text-sm font-medium text-muted-foreground lg:block">
            Semangat, pejuang PTN! Satu langkah kecil tiap hari. 💪
          </p>
          <div className="order-last w-full pb-2 md:order-none md:ml-auto md:w-auto md:shrink-0 md:pb-0">
            <FeatureMenu />
          </div>
          <div className="ml-auto flex shrink-0 items-center gap-2 md:ml-0">
            <PomodoroPill />
            <VoucherButton />
            <Link
              to="/pengaturan"
              aria-label="Pengaturan"
              className="flex size-9 items-center justify-center rounded-full border border-border bg-card text-foreground lg:hidden"
            >
              <Settings className="size-4" />
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 pb-28 pt-5 lg:px-8 lg:pb-12 lg:pt-8">
        {ready ? children : <LoadingState />}
      </main>

      <nav
        aria-label="Menu utama"
        className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-6 border-t border-border bg-card pb-[env(safe-area-inset-bottom)] lg:hidden"
      >
        {NAV.map((item) => (
          <Link
            key={item.to}
            to={item.to}
            activeOptions={{ exact: true, includeSearch: false }}
            className={cn("flex flex-col items-center gap-0.5 py-2 text-[11px] font-semibold")}
            activeProps={{ className: "text-primary" }}
            inactiveProps={{ className: "text-muted-foreground" }}
          >
            {({ isActive }) => (
              <>
                <span
                  className={cn(
                    "flex h-7 w-11 items-center justify-center rounded-full transition-colors",
                    isActive && "bg-cta text-cta-foreground",
                  )}
                >
                  <item.icon className="size-[18px]" />
                </span>
                {item.short}
              </>
            )}
          </Link>
        ))}
      </nav>
    </div>
  );
}
