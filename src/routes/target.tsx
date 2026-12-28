import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Check, GraduationCap, Info, MapPin, Plus, Search, Star, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { z } from "zod";

import { EmptyState, PageHeader, Panel } from "@/components/page-bits";
import { ScoreInput } from "@/components/score-input";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  CAMPUS_DISCLAIMER,
  CAMPUS_PROVINCES,
  CAMPUSES,
  campusLogoUrl,
  type Campus,
  type CampusMajor,
  type CampusType,
} from "@/lib/campus-data";
import { newId, useStore } from "@/lib/store";
import type { Target } from "@/lib/types";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/target")({
  validateSearch: z.object({
    q: z.string().optional(),
    tipe: z.string().optional(),
    prov: z.string().optional(),
  }),
  head: () => ({
    meta: [
      { title: "Target Kampus PTN, Vokasi & PTS — Sobat PTN" },
      {
        name: "description",
        content:
          "Cari kampus PTN, Vokasi & PTS populer, lihat estimasi skor aman SNBT dan nilai rapor SNBP, lalu tetapkan target impianmu.",
      },
      { property: "og:title", content: "Target Kampus PTN, Vokasi & PTS — Sobat PTN" },
      {
        property: "og:description",
        content: "Estimasi skor aman SNBT & rapor SNBP untuk kampus PTN, Vokasi, dan PTS.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: TargetPage,
});

const FILTERS: { value: "semua" | CampusType; label: string }[] = [
  { value: "semua", label: "Semua" },
  { value: "PTN", label: "PTN" },
  { value: "Vokasi", label: "Vokasi" },
  { value: "PTS", label: "PTS" },
];

function CampusLogo({ id, short, type }: { id: string; short: string; type: CampusType }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <span
        className={cn(
          "flex size-11 shrink-0 items-center justify-center rounded-xl border text-[11px] font-extrabold tracking-tight",
          type === "PTN"
            ? "border-indigo-200 bg-indigo-50 text-indigo-800"
            : type === "Vokasi"
              ? "border-emerald-200 bg-emerald-50 text-emerald-800"
              : "border-sky-200 bg-sky-50 text-sky-800",
        )}
        aria-hidden="true"
      >
        {short.slice(0, 4)}
      </span>
    );
  }

  return (
    <span className="flex size-11 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-border bg-white p-1 shadow-2xs">
      <img
        src={campusLogoUrl(id)}
        alt={`Logo ${short}`}
        className="size-full object-contain"
        loading="lazy"
        onError={() => setFailed(true)}
      />
    </span>
  );
}

function TargetPage() {
  const { data, update } = useStore();
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const q = search.q ?? "";
  const prov = search.prov ?? "semua";
  const tipe: "semua" | CampusType =
    search.tipe === "PTN" || search.tipe === "PTS" || search.tipe === "Vokasi"
      ? search.tipe
      : "semua";

  const results = useMemo(() => {
    const term = q.trim().toLowerCase();
    return CAMPUSES.filter((c) => tipe === "semua" || c.type === tipe)
      .filter((c) => prov === "semua" || c.province === prov)
      .filter(
        (c) =>
          term === "" ||
          c.name.toLowerCase().includes(term) ||
          c.short.toLowerCase().includes(term) ||
          c.city.toLowerCase().includes(term) ||
          c.province.toLowerCase().includes(term) ||
          c.type.toLowerCase().includes(term) ||
          c.majors.some((m) => m.name.toLowerCase().includes(term)),
      );
  }, [q, tipe, prov]);

  function addTarget(t: Omit<Target, "id">) {
    const id = newId();
    update((d) => ({
      ...d,
      targets: [...d.targets, { ...t, id }],
      primaryTargetId: d.primaryTargetId ?? id,
    }));
    toast.success(`${t.campus} — ${t.major} masuk daftar targetmu`);
  }

  function addFromCampus(c: Campus, m: CampusMajor) {
    addTarget({
      campus: `${c.name} (${c.short})`,
      major: m.name,
      type: c.type,
      snbt: m.snbt,
      rapor: m.rapor,
    });
  }

  const isAdded = (c: Campus, m: CampusMajor) =>
    data.targets.some((t) => t.campus === `${c.name} (${c.short})` && t.major === m.name);

  return (
    <div className="space-y-5">
      <PageHeader
        title="🎓 Target Kampus"
        desc="Pilih kampus PTN, Vokasi, atau PTS impianmu, lalu jadikan patokan belajar."
        action={<ManualTargetDialog onAdd={addTarget} />}
      />

      <Panel title="⭐ Target saya" desc="Bintang = target utama yang dipakai di Dashboard.">
        {data.targets.length === 0 ? (
          <EmptyState
            icon={<GraduationCap />}
            title="Belum ada target"
            desc="Pilih jurusan dari daftar di bawah atau tambah target manual."
          />
        ) : (
          <ul className="grid gap-3 md:grid-cols-2">
            {data.targets.map((t) => {
              const primary = t.id === data.primaryTargetId;
              return (
                <li
                  key={t.id}
                  className={cn(
                    "grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-2xl border p-3",
                    primary ? "border-primary bg-accent" : "border-border",
                  )}
                >
                  <div className="min-w-0">
                    <p className="truncate font-bold">{t.campus}</p>
                    <p className="truncate text-sm text-muted-foreground">
                      {t.major} • {t.type}
                    </p>
                    <p className="mt-1 text-xs font-semibold text-primary">
                      SNBT {t.snbt} • Rapor {t.rapor}
                    </p>
                  </div>
                  <div className="flex shrink-0 gap-1">
                    <Button
                      size="icon"
                      variant={primary ? "cta" : "outline"}
                      className="rounded-full"
                      aria-label={primary ? "Target utama" : `Jadikan ${t.campus} target utama`}
                      aria-pressed={primary}
                      onClick={() => update((d) => ({ ...d, primaryTargetId: t.id }))}
                    >
                      <Star className={primary ? "fill-current" : ""} />
                    </Button>
                    <Button
                      size="icon"
                      variant="ghost"
                      className="rounded-full text-destructive"
                      aria-label={`Hapus target ${t.campus}`}
                      onClick={() =>
                        update((d) => {
                          const targets = d.targets.filter((x) => x.id !== t.id);
                          return {
                            ...d,
                            targets,
                            primaryTargetId:
                              d.primaryTargetId === t.id
                                ? (targets[0]?.id ?? null)
                                : d.primaryTargetId,
                          };
                        })
                      }
                    >
                      <Trash2 />
                    </Button>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </Panel>

      <section className="space-y-3">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative min-w-0 flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={q}
              onChange={(e) => {
                const v = e.target.value;
                void navigate({
                  to: ".",
                  search: (prev) => ({ ...prev, q: v || undefined }),
                  replace: true,
                });
              }}
              placeholder="Cari kampus, vokasi, kota, atau jurusan…"
              aria-label="Cari kampus"
              className="h-11 rounded-full bg-card pl-9"
            />
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Select
              value={prov}
              onValueChange={(v) =>
                void navigate({
                  to: ".",
                  search: (prev) => ({
                    ...prev,
                    prov: v === "semua" ? undefined : v,
                  }),
                  replace: true,
                })
              }
            >
              <SelectTrigger
                className="h-10 w-full rounded-full bg-card sm:w-[190px]"
                aria-label="Filter provinsi"
              >
                <SelectValue placeholder="Semua provinsi" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="semua">Semua provinsi</SelectItem>
                {CAMPUS_PROVINCES.map((p) => (
                  <SelectItem key={p} value={p}>
                    {p}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <div
              className="flex shrink-0 flex-wrap gap-1 rounded-full border border-border bg-card p-1"
              role="group"
              aria-label="Filter kategori"
            >
              {FILTERS.map((f) => (
                <button
                  key={f.value}
                  type="button"
                  aria-pressed={tipe === f.value}
                  onClick={() =>
                    void navigate({
                      to: ".",
                      search: (prev) => ({
                        ...prev,
                        tipe: f.value === "semua" ? undefined : f.value,
                      }),
                      replace: true,
                    })
                  }
                  className={cn(
                    "rounded-full px-3.5 py-1.5 text-sm font-bold transition-colors",
                    tipe === f.value
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:bg-accent",
                  )}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <p className="flex items-start gap-1.5 text-xs text-muted-foreground">
          <Info className="mt-0.5 size-3.5 shrink-0" /> {CAMPUS_DISCLAIMER}
        </p>
        <p className="text-xs text-muted-foreground">
          Jalur Vokasi (D3/D4) dan PTS memiliki ketentuan penerimaan masing-masing; angka di sini
          berfungsi sebagai patokan latihan.
        </p>

        {results.length === 0 ? (
          <EmptyState
            icon={<Search />}
            title="Kampus tidak ditemukan"
            desc="Coba kata kunci lain, atau tambahkan sendiri lewat tombol Tambah Target Manual."
          />
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {results.map((c) => (
              <article key={c.id} className="card-surface p-4">
                <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-start gap-3">
                  <CampusLogo id={c.id} short={c.short} type={c.type} />
                  <div className="min-w-0">
                    <h3 className="truncate text-base font-extrabold">{c.name}</h3>
                    <p className="mt-0.5 flex items-center gap-1 truncate text-xs text-muted-foreground">
                      <MapPin className="size-3.5 shrink-0" /> {c.city}, {c.province} • {c.short}
                    </p>
                  </div>
                  <span
                    className={cn(
                      "shrink-0 rounded-full px-2.5 py-0.5 text-xs font-bold",
                      c.type === "PTN"
                        ? "bg-primary text-primary-foreground"
                        : c.type === "Vokasi"
                          ? "bg-emerald-600 text-white"
                          : "bg-highlight text-highlight-foreground",
                    )}
                  >
                    {c.type}
                  </span>
                </div>
                <ul className="mt-3 divide-y divide-border">
                  {c.majors.map((m) => {
                    const added = isAdded(c, m);
                    return (
                      <li
                        key={m.name}
                        className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 py-2.5"
                      >
                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold">{m.name}</p>
                          <p className="text-xs text-muted-foreground">
                            SNBT <strong className="text-foreground">{m.snbt}</strong> • Rapor{" "}
                            <strong className="text-foreground">{m.rapor}</strong>
                          </p>
                        </div>
                        <Button
                          size="sm"
                          variant={added ? "secondary" : "default"}
                          className="shrink-0 rounded-full"
                          disabled={added}
                          aria-label={
                            added
                              ? `${m.name} ${c.short} sudah jadi target`
                              : `Jadikan ${m.name} ${c.short} target`
                          }
                          onClick={() => addFromCampus(c, m)}
                        >
                          {added ? (
                            <>
                              <Check /> Dipilih
                            </>
                          ) : (
                            <>
                              <Plus /> Target
                            </>
                          )}
                        </Button>
                      </li>
                    );
                  })}
                </ul>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

function ManualTargetDialog({ onAdd }: { onAdd: (t: Omit<Target, "id">) => void }) {
  const [open, setOpen] = useState(false);
  const [campus, setCampus] = useState("");
  const [major, setMajor] = useState("");
  const [type, setType] = useState<CampusType>("PTN");
  const [snbt, setSnbt] = useState<number | null>(null);
  const [rapor, setRapor] = useState<number | null>(null);
  const valid = campus.trim() !== "" && major.trim() !== "" && snbt !== null && rapor !== null;

  return (
    <Dialog
      open={open}
      onOpenChange={(o) => {
        setOpen(o);
        if (o) {
          setCampus("");
          setMajor("");
          setType("PTN");
          setSnbt(null);
          setRapor(null);
        }
      }}
    >
      <DialogTrigger asChild>
        <Button variant="cta" className="rounded-full">
          <Plus /> Tambah Target Manual
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-md rounded-2xl">
        <DialogHeader>
          <DialogTitle>Tambah target manual</DialogTitle>
          <DialogDescription>Untuk kampus atau jurusan yang belum ada di daftar.</DialogDescription>
        </DialogHeader>
        <form
          className="space-y-3"
          onSubmit={(e) => {
            e.preventDefault();
            if (!valid) return;
            onAdd({ campus: campus.trim(), major: major.trim(), type, snbt, rapor });
            setOpen(false);
          }}
        >
          <div className="space-y-1.5">
            <Label htmlFor="mt-campus">Nama kampus</Label>
            <Input
              id="mt-campus"
              value={campus}
              onChange={(e) => setCampus(e.target.value)}
              maxLength={80}
              placeholder="mis. Politeknik Negeri Bandung"
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="mt-major">Jurusan</Label>
            <Input
              id="mt-major"
              value={major}
              onChange={(e) => setMajor(e.target.value)}
              maxLength={80}
              placeholder="mis. D4 Teknik Informatika"
            />
          </div>
          <div className="grid grid-cols-3 gap-3">
            <div className="space-y-1.5">
              <Label htmlFor="mt-type">Kategori</Label>
              <Select
                value={type}
                onValueChange={(v) =>
                  setType(v === "PTS" || v === "Vokasi" ? v : "PTN")
                }
              >
                <SelectTrigger id="mt-type">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="PTN">PTN</SelectItem>
                  <SelectItem value="Vokasi">Vokasi</SelectItem>
                  <SelectItem value="PTS">PTS</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="mt-snbt">Target SNBT</Label>
              <ScoreInput
                id="mt-snbt"
                value={snbt}
                onChange={setSnbt}
                max={1000}
                placeholder="0–1000"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="mt-rapor">Target rapor</Label>
              <ScoreInput
                id="mt-rapor"
                value={rapor}
                onChange={setRapor}
                max={100}
                placeholder="0–100"
              />
            </div>
          </div>
          <DialogFooter>
            <Button type="submit" className="rounded-full" disabled={!valid}>
              Simpan target
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
