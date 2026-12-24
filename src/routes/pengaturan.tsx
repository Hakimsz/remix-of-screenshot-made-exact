import { useRef, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Download, Info, RotateCcw, ShieldCheck, Upload } from "lucide-react";
import { toast } from "sonner";

import { PageHeader, Panel } from "@/components/page-bits";
import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { emptyData, demoData } from "@/lib/demo-data";
import { todayISO } from "@/lib/format";
import { useStore } from "@/lib/store";
import { appDataSchema, type AppData } from "@/lib/types";

export const Route = createFileRoute("/pengaturan")({
  head: () => ({
    meta: [
      { title: "Pengaturan & Backup Data — Sobat PTN" },
      {
        name: "description",
        content:
          "Backup data Sobat PTN lewat export/import JSON. Data tersimpan di browser, tanpa login.",
      },
      { property: "og:title", content: "Pengaturan & Backup Data — Sobat PTN" },
      {
        property: "og:description",
        content: "Export/import JSON dan kelola data belajar yang tersimpan di browser.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SettingsPage,
});

function SettingsPage() {
  const { data, replace } = useStore();
  const fileInput = useRef<HTMLInputElement>(null);
  const [pending, setPending] = useState<AppData | null>(null);
  const [reset, setReset] = useState<"empty" | "demo" | null>(null);
  const [importError, setImportError] = useState<string | null>(null);

  function exportData() {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `sobat-ptn-backup-${todayISO()}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 30000);
    toast.success("Backup JSON siap diunduh");
  }

  return (
    <div className="space-y-5">
      <PageHeader
        title="Pengaturan"
        desc="Kelola data belajarmu. Tanpa akun, tetap punya kendali."
      />
      <div className="flex gap-3 rounded-2xl border border-highlight/40 bg-highlight/10 p-4">
        <ShieldCheck className="mt-0.5 size-5 shrink-0 text-primary" />
        <p className="text-sm leading-relaxed">
          Data kamu disimpan otomatis <strong>hanya di browser ini</strong>, bukan di server. Data
          tidak berpindah otomatis ke perangkat lain. Buat backup sebelum menghapus data browser
          atau mengganti perangkat.
        </p>
      </div>
      <Panel
        title="Backup & pindahkan data"
        desc="Satu berkas JSON berisi target kampus, rapor, tryout, progres materi, jadwal, tanggal ujian, dan durasi timer."
      >
        <div className="flex flex-wrap gap-3">
          <Button variant="cta" className="rounded-full" onClick={exportData}>
            <Download /> Export Data (JSON)
          </Button>
          <Button
            variant="outline"
            className="rounded-full"
            onClick={() => fileInput.current?.click()}
          >
            <Upload /> Import Data (JSON)
          </Button>
        </div>
        <input
          ref={fileInput}
          type="file"
          accept=".json,application/json"
          className="hidden"
          aria-label="Berkas backup JSON"
          onChange={async (e) => {
            const file = e.target.files?.[0];
            e.target.value = "";
            if (!file) return;
            setImportError(null);
            try {
              if (file.size > 5 * 1024 * 1024)
                throw new Error("Berkas terlalu besar (maks. 5 MB).");
              const parsed = appDataSchema.safeParse(JSON.parse(await file.text()));
              if (!parsed.success)
                throw new Error("Format tidak cocok. Gunakan berkas hasil Export Data Sobat PTN.");
              setPending(parsed.data);
            } catch (err) {
              setImportError(err instanceof Error ? err.message : "Berkas tidak bisa dibaca.");
            }
          }}
        />
        {importError && (
          <p
            className="mt-3 rounded-xl bg-destructive/10 p-3 text-sm text-destructive"
            role="alert"
          >
            {importError}
          </p>
        )}
        <p className="mt-3 text-xs text-muted-foreground">
          Import akan mengganti seluruh data saat ini setelah kamu konfirmasi.
        </p>
      </Panel>
      <Panel
        title="Mulai ulang"
        desc="Export backup dulu jika masih ingin menyimpan data saat ini."
      >
        <div className="flex flex-wrap gap-3">
          <Button variant="outline" className="rounded-full" onClick={() => setReset("demo")}>
            <RotateCcw /> Reset ke data contoh
          </Button>
          <Button variant="destructive" className="rounded-full" onClick={() => setReset("empty")}>
            Hapus semua data
          </Button>
        </div>
      </Panel>
      <Panel title="Tentang Sobat PTN">
        <p className="text-sm leading-relaxed">
          All-in-One Study OS untuk siswa SMA/SMK dan gap year pejuang PTN/PTS di Indonesia. Dibuat
          untuk menemani langkah kecilmu setiap hari.
        </p>
        <p className="mt-2 text-sm font-semibold text-primary">@sobatptn_id</p>
        <p className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-muted-foreground">
          <Info className="mt-0.5 size-4 shrink-0" />
          Tanggal ujian awal dan angka kampus adalah contoh/estimasi, bukan jadwal atau batas
          kelulusan resmi. PTS umumnya memakai jalur sendiri; skor SNBT dan rapor di katalog PTS
          hanya patokan belajar, bukan syarat SNBP/SNBT.
        </p>
      </Panel>
      <AlertDialog
        open={pending !== null}
        onOpenChange={(o) => {
          if (!o) setPending(null);
        }}
      >
        <AlertDialogContent className="rounded-2xl">
          <AlertDialogHeader>
            <AlertDialogTitle>Ganti data dengan backup?</AlertDialogTitle>
            <AlertDialogDescription>
              Backup berisi {pending?.targets.length ?? 0} target kampus,{" "}
              {pending?.subjects.length ?? 0} mapel, dan {pending?.tryouts.length ?? 0} tryout. Data
              sekarang akan diganti.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Batal</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => {
                if (pending) {
                  replace(pending);
                  toast.success("Backup berhasil diimpor");
                }
                setPending(null);
              }}
            >
              Import backup
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
      <AlertDialog
        open={reset !== null}
        onOpenChange={(o) => {
          if (!o) setReset(null);
        }}
      >
        <AlertDialogContent className="rounded-2xl">
          <AlertDialogHeader>
            <AlertDialogTitle>
              {reset === "demo" ? "Reset ke data contoh?" : "Hapus semua data?"}
            </AlertDialogTitle>
            <AlertDialogDescription>
              Data saat ini akan dihapus. Tindakan ini tidak bisa dibatalkan tanpa backup.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Batal</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => {
                replace(reset === "demo" ? demoData() : emptyData());
                setReset(null);
                toast.success("Data berhasil direset");
              }}
            >
              Ya, reset data
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
