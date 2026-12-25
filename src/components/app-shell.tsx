import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { Settings, Timer } from "lucide-react";

import { MascotAvatar } from "@/components/mascot";
import { VoucherButton } from "@/components/skuling";
import { FeatureMenu } from "@/components/feature-menu";
import { formatClock, usePomodoro } from "@/lib/pomodoro";
import { useStore } from "@/lib/store";
import { BRAND_HANDLE } from "@/lib/types";
import { cn } from "@/lib/utils";
import type { FileRouteTypes } from "@/routeTree.gen";

const NAV = [
  { to: "/", label: "Dashboard", short: "Home", emoji: "🏠" },
  { to: "/target", label: "Target Kampus", short: "Target", emoji: "🎯" },
  { to: "/snbp", label: "SNBP Tracker", short: "SNBP", emoji: "🧮" },
  { to: "/snbt", label: "SNBT Tracker", short: "SNBT", emoji: "📈" },
  { to: "/materi", label: "Materi & Cheat-Sheet", short: "Materi", emoji: "📚" },
  { to: "/jadwal", label: "Jadwal & Pomodoro", short: "Jadwal", emoji: "⏰" },
] as const;

type NavItem = {
  to: FileRouteTypes["to"];
  label: string;
  emoji: string;
  badge?: string;
};

const NAV_GROUPS: { label: string; items: readonly NavItem[] }[] = [
  { label: "Belajar", items: NAV },
  {
    label: "Alat & Simulasi",
    items: [
      { to: "/tryout-mini", label: "Tryout UTBK Mini", emoji: "📝", badge: "GRATIS" },
      { to: "/analisis-ptn", label: "Analisis PTN", emoji: "📊" },
      { to: "/minat-jurusan", label: "Tes Minat Jurusan", emoji: "🧭" },
      { to: "/kuota-sekolah", label: "Cek Kuota Sekolah", emoji: "🏫" },
      { to: "/rasionalisasi-tka", label: "Rasionalisasi TKA", emoji: "📐" },
    ],
  },
  {
    label: "Info & Program",
    items: [
      { to: "/jadwal-seleksi", label: "Jadwal Seleksi PTN", emoji: "📅" },
      { to: "/artikel-info", label: "Artikel & Info", emoji: "📰" },
      { to: "/program-skuling", label: "Program Skuling", emoji: "🚀", badge: "-10%" },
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
      className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-indigo-600 to-violet-600 px-3 py-1.5 text-xs font-bold tabular-nums text-white shadow-sm"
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
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 flex-col overflow-y-auto bg-gradient-to-b from-[#1E3A8A] via-[#27399A] to-[#312E81] p-4 text-sidebar-foreground shadow-xl lg:flex">
        <Link to="/" className="flex items-center gap-3 px-2 py-3">
          <Logo className="size-10 shrink-0" />
          <div className="min-w-0">
            <p className="text-lg font-extrabold leading-tight tracking-tight">Sobat PTN</p>
            <p className="text-xs text-indigo-200/80">All-in-One Study OS</p>
          </div>
        </Link>
        <nav className="mt-4 flex flex-1 flex-col" aria-label="Menu utama">
          {NAV_GROUPS.map((group) => (
            <div key={group.label} className="mb-3">
              <p className="mb-1.5 px-3 text-[10px] font-bold uppercase tracking-wider text-indigo-200/60">
                {group.label}
              </p>
              <div className="flex flex-col gap-0.5">
                {group.items.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    activeOptions={{ exact: true, includeSearch: false }}
                    className="flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-semibold transition-all"
                    activeProps={{
                      className: "bg-cta text-cta-foreground shadow-sm",
                    }}
                    inactiveProps={{
                      className: "text-white/85 hover:bg-white/10 hover:text-white",
                    }}
                  >
                    <span className="text-base leading-none" aria-hidden="true">
                      {item.emoji}
                    </span>
                    <span className="min-w-0 flex-1 whitespace-nowrap">{item.label}</span>
                    {item.badge ? (
                      <span className="-ml-2 shrink-0 rounded-full bg-amber-300 px-1.5 py-0.5 text-[9px] font-extrabold text-amber-950">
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
          className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition-all"
          activeProps={{ className: "bg-cta text-cta-foreground shadow-sm" }}
          inactiveProps={{ className: "text-white/85 hover:bg-white/10 hover:text-white" }}
        >
          <span className="text-base leading-none" aria-hidden="true">
            ⚙️
          </span>
          Pengaturan
        </Link>
        <p className="mt-3 px-3 text-xs text-indigo-200/70">{BRAND_HANDLE}</p>
      </aside>

      <header className="sticky top-0 z-30 border-b border-indigo-100/80 bg-white/85 backdrop-blur-md">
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
              className="flex size-9 items-center justify-center rounded-full border border-indigo-100 bg-card text-foreground shadow-2xs lg:hidden"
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
        className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-6 border-t border-indigo-100 bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur lg:hidden"
      >
        {NAV.map((item) => (
          <Link
            key={item.to}
            to={item.to}
            activeOptions={{ exact: true, includeSearch: false }}
            className={cn("flex flex-col items-center gap-0.5 py-2 text-[11px] font-semibold")}
            activeProps={{ className: "text-primary font-bold" }}
            inactiveProps={{ className: "text-muted-foreground" }}
          >
            {({ isActive }) => (
              <>
                <span
                  className={cn(
                    "flex h-7 w-11 items-center justify-center rounded-full text-base transition-all",
                    isActive && "bg-cta/90 shadow-xs scale-105",
                  )}
                  aria-hidden="true"
                >
                  {item.emoji}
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
