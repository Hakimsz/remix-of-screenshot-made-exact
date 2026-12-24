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
  return (
    <div className="space-y-5">
      <PageHeader
        title="Cek Kuota Sekolah"
        desc="Kenali posisi peringkatmu dalam simulasi kuota eligible SNBP."
      />
      <div className="rounded-2xl border border-highlight/30 bg-highlight/10 p-4 text-sm text-primary">
        <strong>Simulasi, bukan penetapan resmi.</strong> Status eligible tidak berarti lolos SNBP.
        Pastikan kuota, basis jumlah siswa, dan pemeringkatan ke pihak sekolah.
      </div>
      <div className="grid gap-5 lg:grid-cols-2">
        <Panel
          title="Data sekolah & peringkat"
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
            <div className="rounded-xl bg-muted p-3">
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
        <Panel title="Hasil simulasi" desc="Posisimu terhadap batas kuota sekolah.">
          <div className="space-y-4" aria-live="polite" aria-atomic="true">
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-2xl bg-accent p-4">
                <p className="text-xs text-muted-foreground">Persentase kuota</p>
                <p className="mt-2 text-3xl font-extrabold text-primary">{result.percent}%</p>
              </div>
              <div className="rounded-2xl bg-accent p-4">
                <p className="text-xs text-muted-foreground">Kursi eligible sekolah</p>
                <p className="mt-2 text-3xl font-extrabold text-primary" data-testid="quota-seats">
                  {result.seats ?? "—"}
                </p>
              </div>
            </div>
            {ranking ? (
              <div
                className={cn(
                  "rounded-2xl border p-5",
                  ranking.eligible ? "border-success/30 bg-success/10" : "border-cta/60 bg-cta/15",
                )}
              >
                <p className="text-lg font-extrabold text-primary" data-testid="quota-status">
                  {ranking.eligible ? "ELIGIBLE ✅" : "BELUM ELIGIBLE ⚠️"}
                </p>
                <p className="mt-2 text-sm">
                  {ranking.eligible
                    ? ranking.gap === 0
                      ? "Peringkatmu tepat di batas kuota."
                      : `Peringkatmu ${ranking.gap} posisi di atas batas kuota.`
                    : `Naik ${-ranking.gap} peringkat untuk mencapai batas kuota.`}
                </p>
                {ranking.nearLimit && (
                  <p className="mt-3 text-sm font-semibold text-primary">
                    Mepet batas: jaga konsistensi rapor dan siapkan SNBT juga.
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
