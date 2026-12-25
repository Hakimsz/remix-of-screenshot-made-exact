import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { School } from "lucide-react";
import { EmptyState, PageHeader, Panel } from "@/components/page-bits";
import { SchoolQuotaCTA } from "@/components/skuling";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { schoolQuota, type Accreditation } from "@/lib/calc";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/kuota-sekolah")({
  head: () => ({
    meta: [
      { title: "Cek Kuota Sekolah — Eligible SNBP | Sobat PTN" },
      {
        name: "description",
        content:
          "Simulasikan kuota eligible SNBP berdasarkan akreditasi, e-Rapor, jumlah siswa dan peringkat paralel.",
      },
      { property: "og:title", content: "Cek Kuota Sekolah — Sobat PTN" },
      {
        property: "og:description",
        content: "Hitung estimasi kursi eligible dan cek posisi peringkatmu.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SchoolQuotaPage,
});

function SchoolQuotaPage() {
  const [accreditation, setAccreditation] = useState<Accreditation>("A");
  const [eRapor, setERapor] = useState(false);
  const [total, setTotal] = useState("");
  const [rank, setRank] = useState("");
  const result = schoolQuota(
    accreditation,
    eRapor,
    total === "" ? null : Number(total),
    rank === "" ? null : Number(rank),
  );
  const ranking = result.ranking;
  const totalNum = Number(total);
  const rankNum = Number(rank);
  const rankPct =
    ranking && totalNum > 0 ? Math.min(100, Math.max(4, Math.round((rankNum / totalNum) * 100))) : 0;

  return (
    <div className="space-y-5">
      <PageHeader
        title="🏫 Cek Kuota Sekolah"
        desc="Kenali posisi peringkatmu dalam simulasi kuota eligible SNBP."
      />
      <div className="rounded-2xl border border-teal-200 bg-teal-50/80 p-4 text-sm text-teal-950">
        <strong>ℹ️ Simulasi, bukan penetapan resmi.</strong> Status eligible tidak berarti lolos
        SNBP. Pastikan kuota, basis jumlah siswa, dan pemeringkatan ke pihak sekolah.
      </div>
      <div className="grid gap-5 lg:grid-cols-2">
        <Panel
          title="📝 Data sekolah & peringkat"
          desc="Hasil berubah otomatis saat kamu mengisi data."
        >
          <div className="space-y-5">
            <div className="space-y-2">
              <label htmlFor="accreditation" className="text-sm font-semibold">
                Akreditasi sekolah
              </label>
              <Select
                value={accreditation}
                onValueChange={(value) => {
                  if (value === "A" || value === "B" || value === "C") setAccreditation(value);
                }}
              >
                <SelectTrigger id="accreditation">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="A">A — kuota 40%</SelectItem>
                  <SelectItem value="B">B — kuota 25%</SelectItem>
                  <SelectItem value="C">C / Lainnya — kuota 5%</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="rounded-xl border border-teal-100 bg-teal-50/50 p-3">
              <label htmlFor="e-rapor" className="flex items-center gap-3 text-sm font-semibold">
                <Checkbox
                  id="e-rapor"
                  checked={eRapor}
                  onCheckedChange={(checked) => setERapor(checked === true)}
                />
                Sekolah menggunakan e-Rapor?
              </label>
              <p className="mt-2 text-xs text-muted-foreground">
                Tambahan 5 poin persentase kuota (misalnya A: 40% → 45%).
              </p>
            </div>
            <div className="space-y-2">
              <label htmlFor="total-students" className="text-sm font-semibold">
                Total siswa kelas 12
              </label>
              <Input
                id="total-students"
                type="number"
                inputMode="numeric"
                min={1}
                step={1}
                placeholder="Contoh: 200"
                value={total}
                onChange={(e) => setTotal(e.target.value)}
              />
              <p className="text-xs text-muted-foreground">
                Bisa per jurusan/peminatan jika itu basis pemeringkatan sekolahmu. Peringkat harus
                memakai kelompok siswa yang sama.
              </p>
              {total !== "" && result.seats === null && (
                <p className="text-xs text-destructive" role="alert">
                  Masukkan jumlah siswa berupa bilangan bulat positif.
                </p>
              )}
            </div>
            <div className="space-y-2">
              <label htmlFor="student-rank" className="text-sm font-semibold">
                Peringkat paralel saat ini
              </label>
              <Input
                id="student-rank"
                type="number"
                inputMode="numeric"
                min={1}
                step={1}
                placeholder="Contoh: 35"
                value={rank}
                onChange={(e) => setRank(e.target.value)}
              />
              {rank !== "" && result.seats !== null && !ranking && (
                <p className="text-xs text-destructive" role="alert">
                  Peringkat harus bilangan bulat dari 1 sampai jumlah siswa.
                </p>
              )}
            </div>
          </div>
        </Panel>
        <Panel title="✨ Hasil simulasi" desc="Posisimu terhadap batas kuota sekolah.">
          <div className="space-y-4" aria-live="polite" aria-atomic="true">
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-2xl border border-teal-200 bg-gradient-to-br from-teal-500 to-emerald-600 p-4 text-white shadow-xs">
                <p className="text-xs font-semibold text-teal-50">Persentase kuota</p>
                <p className="mt-1 text-3xl font-extrabold tabular-nums">{result.percent}%</p>
              </div>
              <div className="rounded-2xl border border-indigo-100 bg-indigo-50/70 p-4">
                <p className="text-xs font-semibold text-indigo-800">Kursi eligible sekolah</p>
                <p
                  className="mt-1 text-3xl font-extrabold tabular-nums text-indigo-700"
                  data-testid="quota-seats"
                >
                  {result.seats ?? "—"}
                </p>
              </div>
            </div>
            {ranking ? (
              <div
                className={cn(
                  "rounded-2xl border p-5 shadow-xs",
                  ranking.eligible
                    ? "border-emerald-300 bg-gradient-to-br from-emerald-50 to-teal-50"
                    : "border-amber-300 bg-gradient-to-br from-amber-50 to-orange-50",
                )}
              >
                <p
                  className={cn(
                    "text-xl font-extrabold",
                    ranking.eligible ? "text-emerald-800" : "text-amber-900",
                  )}
                  data-testid="quota-status"
                >
                  {ranking.eligible ? "ELIGIBLE ✅" : "BELUM ELIGIBLE ⚠️"}
                </p>
                <p className="mt-2 text-sm">
                  {ranking.eligible
                    ? ranking.gap === 0
                      ? "Peringkatmu tepat di batas kuota."
                      : `Peringkatmu ${ranking.gap} posisi di atas batas kuota.`
                    : `Naik ${-ranking.gap} peringkat untuk mencapai batas kuota.`}
                </p>

                {/* Visual bar posisi peringkat vs batas kuota */}
                <div className="mt-4 space-y-1.5">
                  <div className="flex justify-between text-[11px] font-bold text-muted-foreground">
                    <span>Peringkat #1</span>
                    <span className="text-emerald-700">Batas Kuota (#{result.seats})</span>
                    <span>#{totalNum}</span>
                  </div>
                  <div className="relative h-3.5 w-full overflow-hidden rounded-full bg-slate-200">
                    <div
                      className="h-full rounded-l-full bg-emerald-400/70"
                      style={{ width: `${result.percent}%` }}
                    />
                    <div
                      className={cn(
                        "absolute top-1/2 size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow-sm",
                        ranking.eligible ? "bg-emerald-700" : "bg-rose-600",
                      )}
                      style={{ left: `${rankPct}%` }}
                      title={`Posisimu: #${rankNum}`}
                    />
                  </div>
                  <p className="text-right text-[11px] font-semibold text-muted-foreground">
                    Posisimu: <strong>#{rankNum}</strong> dari {result.seats} kursi eligible
                  </p>
                </div>

                {ranking.nearLimit && (
                  <p className="mt-3 text-sm font-semibold text-amber-900">
                    ⚡ Mepet batas: jaga konsistensi rapor dan siapkan SNBT juga.
                  </p>
                )}
              </div>
            ) : (
              <EmptyState
                icon={<School />}
                title="Lengkapi data untuk cek posisimu"
                desc="Masukkan jumlah siswa dan peringkat yang valid. Hasil langsung muncul tanpa tombol hitung."
              />
            )}
            <p className="text-xs leading-relaxed text-muted-foreground">
              Rumus: jumlah siswa × {result.percent}%, dibulatkan ke bawah agar konservatif. Mepet
              berarti tepat di batas atau hingga 3 peringkat di atasnya. Pembulatan dan kuota resmi
              tetap mengikuti ketentuan sekolah/SNPMB tahun berjalan.
            </p>
          </div>
        </Panel>
      </div>
      {ranking && (!ranking.eligible || ranking.nearLimit) && <SchoolQuotaCTA />}
      <Link
        to="/snbp"
        className="inline-flex text-sm font-bold text-primary underline underline-offset-4"
      >
        Pantau nilai rapor di SNBP Tracker →
      </Link>
    </div>
  );
}
