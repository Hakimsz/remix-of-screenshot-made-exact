import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  CalendarClock,
  Pencil,
  Play,
  Pause,
  Plus,
  RotateCcw,
  Settings2,
  Trash2,
} from "lucide-react";
import { toast } from "sonner";

import { EmptyState, PageHeader, Panel, SubtestBadge } from "@/components/page-bits";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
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
import { formatClock, usePomodoro } from "@/lib/pomodoro";
import { newId, useStore } from "@/lib/store";
import { DAYS, SCHEDULE_TAGS, SUBTESTS, type ScheduleBlock, type ScheduleTag } from "@/lib/types";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/jadwal")({
  head: () => ({
    meta: [
      { title: "Jadwal Belajar & Pomodoro — Sobat PTN" },
      {
        name: "description",
        content:
          "Susun jadwal belajar Senin–Minggu dan fokus dengan Pomodoro 25/5 yang bisa dikustomisasi.",
      },
      { property: "og:title", content: "Jadwal Belajar & Pomodoro — Sobat PTN" },
      {
        property: "og:description",
        content: "Rencanakan belajar mingguan dan jaga fokus dengan timer Pomodoro.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: JadwalPage,
});

function JadwalPage() {
  const { data, update } = useStore();
  const [day, setDay] = useState(() => (new Date().getDay() + 6) % 7);
  const [editor, setEditor] = useState<ScheduleBlock | null>(null);
  const [adding, setAdding] = useState(false);
  const blocks = data.schedule
    .filter((b) => b.day === day)
    .sort((a, b) => a.start.localeCompare(b.start));
  const completed = data.schedule.filter((b) => b.done).length;

  return (
    <div className="space-y-5">
      <PageHeader
        title="Jadwal & Pomodoro"
        desc="Sedikit tapi konsisten. Rencanakan, fokus, lalu centang selesai."
      />
      <PomodoroPanel />
      <Panel
        title="Jadwal belajar mingguan"
        desc={`${completed}/${data.schedule.length} sesi selesai minggu ini.`}
        action={
          <Button size="sm" variant="cta" className="rounded-full" onClick={() => setAdding(true)}>
            <Plus /> Tambah sesi
          </Button>
        }
      >
        <div
          className="-mx-1 mb-4 grid grid-cols-7 gap-1 rounded-2xl bg-muted p-1"
          role="group"
          aria-label="Pilih hari"
        >
          {DAYS.map((d, i) => (
            <button
              key={d}
              type="button"
              aria-pressed={day === i}
              onClick={() => setDay(i)}
              className={cn(
                "min-w-0 rounded-xl px-0.5 py-2 text-[11px] font-bold sm:text-sm",
                day === i
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-accent",
              )}
            >
              <span className="sm:hidden">{d.slice(0, 3)}</span>
              <span className="hidden sm:inline">{d}</span>
              <span
                className={cn(
                  "mx-auto mt-1 block w-fit rounded-full px-1.5 text-[10px]",
                  day === i ? "bg-primary-foreground/15" : "bg-border",
                )}
              >
                {data.schedule.filter((b) => b.day === i).length}
              </span>
            </button>
          ))}
        </div>
        <h3 className="mb-3 font-bold">{DAYS[day]}</h3>
        {blocks.length === 0 ? (
          <EmptyState
            icon={<CalendarClock />}
            title="Belum ada sesi belajar"
            desc="Tambahkan sesi untuk hari ini. Mulai dari 25 menit saja!"
          />
        ) : (
          <ul className="space-y-3">
            {blocks.map((b) => (
              <li
                key={b.id}
                className={cn(
                  "grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-2xl border p-3",
                  b.done ? "border-success/30 bg-success/5" : "border-border",
                )}
              >
                <Checkbox
                  checked={b.done}
                  aria-label={`Selesaikan ${b.title}`}
                  onCheckedChange={(v) =>
                    update((d) => ({
                      ...d,
                      schedule: d.schedule.map((x) =>
                        x.id === b.id ? { ...x, done: v === true } : x,
                      ),
                    }))
                  }
                />
                <div className="min-w-0">
                  <p className={cn("font-bold", b.done && "text-muted-foreground line-through")}>
                    {b.title}
                  </p>
                  <p className="mt-1 flex items-center gap-2 text-xs text-muted-foreground">
                    <span className="tabular-nums">
                      {b.start}–{b.end}
                    </span>
                    <SubtestBadge id={b.tag} />
                  </p>
                </div>
                <div className="flex shrink-0 gap-1">
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    className="rounded-full"
                    aria-label={`Edit ${b.title}`}
                    onClick={() => setEditor(b)}
                  >
                    <Pencil />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    className="rounded-full text-destructive"
                    aria-label={`Hapus sesi ${b.title}`}
                    onClick={() =>
                      update((d) => ({ ...d, schedule: d.schedule.filter((x) => x.id !== b.id) }))
                    }
                  >
                    <Trash2 />
                  </Button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </Panel>
      {(adding || editor) && (
        <SessionDialog
          key={editor?.id ?? "new"}
          initial={editor}
          day={day}
          onClose={() => {
            setAdding(false);
            setEditor(null);
          }}
          onSave={(block) => {
            update((d) => ({
              ...d,
              schedule: editor
                ? d.schedule.map((x) => (x.id === block.id ? block : x))
                : [...d.schedule, block],
            }));
            setDay(block.day);
            setAdding(false);
            setEditor(null);
            toast.success("Sesi belajar disimpan");
          }}
        />
      )}
    </div>
  );
}

function PomodoroPanel() {
  const { data, update } = useStore();
  const { mode, running, remaining, total, start, pause, reset, switchMode } = usePomodoro();
  const [settings, setSettings] = useState(false);
  const [focus, setFocus] = useState(data.pomodoro.focus);
  const [rest, setRest] = useState(data.pomodoro.rest);
  const progress = total > 0 ? (1 - remaining / total) * 100 : 0;
  return (
    <section className="bg-hero relative overflow-hidden rounded-2xl p-5 text-primary-foreground sm:p-7">
      <div className="pointer-events-none absolute -right-16 -top-16 size-56 rounded-full bg-highlight/20" />
      <div className="relative flex flex-col items-center gap-5 sm:flex-row sm:justify-between">
        <div className="max-w-sm">
          <p className="text-xs font-bold uppercase tracking-widest text-highlight">Zona fokus</p>
          <h2 className="mt-1 text-2xl font-extrabold">Pomodoro Timer</h2>
          <p className="mt-2 text-sm leading-relaxed text-primary-foreground/75">
            {data.pomodoro.focus} menit fokus, {data.pomodoro.rest} menit istirahat. Timer tetap
            berjalan saat kamu membuka menu lain.
          </p>
          <div className="mt-4 flex gap-2">
            {(["focus", "rest"] as const).map((m) => (
              <button
                key={m}
                type="button"
                aria-pressed={mode === m}
                onClick={() => switchMode(m)}
                className={cn(
                  "rounded-full px-4 py-2 text-sm font-bold",
                  mode === m
                    ? "bg-cta text-cta-foreground"
                    : "bg-primary-foreground/10 text-primary-foreground",
                )}
              >
                {m === "focus" ? "Fokus" : "Istirahat"}
              </button>
            ))}
          </div>
        </div>
        <div className="flex flex-col items-center gap-3">
          <div className="relative flex size-44 items-center justify-center">
            <svg
              className="absolute inset-0 size-full -rotate-90"
              viewBox="0 0 180 180"
              aria-hidden="true"
            >
              <circle
                cx="90"
                cy="90"
                r="80"
                fill="none"
                stroke="var(--primary-foreground)"
                strokeOpacity="0.15"
                strokeWidth="7"
              />
              <circle
                cx="90"
                cy="90"
                r="80"
                fill="none"
                stroke="var(--cta)"
                strokeWidth="7"
                strokeLinecap="round"
                strokeDasharray="502.65"
                strokeDashoffset={502.65 * (1 - progress / 100)}
              />
            </svg>
            <div className="text-center">
              <p
                className="text-4xl font-extrabold tabular-nums"
                role="timer"
                aria-label="Waktu tersisa"
              >
                {formatClock(remaining)}
              </p>
              <p className="mt-1 text-xs text-primary-foreground/70">
                {running ? "Sedang berjalan" : "Siap mulai?"}
              </p>
            </div>
          </div>
          <div className="flex gap-2">
            <Button
              variant="cta"
              className="min-w-28 rounded-full"
              onClick={running ? pause : start}
            >
              {running ? (
                <>
                  <Pause /> Pause
                </>
              ) : (
                <>
                  <Play /> Start
                </>
              )}
            </Button>
            <Button
              variant="secondary"
              size="icon"
              className="rounded-full"
              aria-label="Reset timer"
              onClick={reset}
            >
              <RotateCcw />
            </Button>
            <Button
              variant="secondary"
              size="icon"
              className="rounded-full"
              aria-label="Atur durasi timer"
              onClick={() => {
                setFocus(data.pomodoro.focus);
                setRest(data.pomodoro.rest);
                setSettings(true);
              }}
            >
              <Settings2 />
            </Button>
          </div>
        </div>
      </div>
      <Dialog open={settings} onOpenChange={setSettings}>
        <DialogContent className="max-w-sm rounded-2xl">
          <DialogHeader>
            <DialogTitle>Durasi Pomodoro</DialogTitle>
            <DialogDescription>
              Menit fokus 1–180, istirahat 1–60. Menyimpan akan mereset timer.
            </DialogDescription>
          </DialogHeader>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label htmlFor="p-focus">Fokus (menit)</Label>
              <Input
                id="p-focus"
                type="number"
                min={1}
                max={180}
                value={focus}
                onChange={(e) => setFocus(Number(e.target.value))}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="p-rest">Istirahat (menit)</Label>
              <Input
                id="p-rest"
                type="number"
                min={1}
                max={60}
                value={rest}
                onChange={(e) => setRest(Number(e.target.value))}
              />
            </div>
          </div>
          <DialogFooter>
            <Button
              className="rounded-full"
              disabled={
                !Number.isInteger(focus) ||
                !Number.isInteger(rest) ||
                focus < 1 ||
                focus > 180 ||
                rest < 1 ||
                rest > 60
              }
              onClick={() => {
                reset();
                update((d) => ({ ...d, pomodoro: { focus, rest } }));
                setSettings(false);
              }}
            >
              Simpan durasi
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </section>
  );
}

function SessionDialog({
  initial,
  day,
  onClose,
  onSave,
}: {
  initial: ScheduleBlock | null;
  day: number;
  onClose: () => void;
  onSave: (b: ScheduleBlock) => void;
}) {
  const [title, setTitle] = useState(initial?.title ?? "");
  const [selectedDay, setDay] = useState(initial?.day ?? day);
  const [start, setStart] = useState(initial?.start ?? "19:00");
  const [end, setEnd] = useState(initial?.end ?? "20:00");
  const [tag, setTag] = useState<ScheduleTag>(initial?.tag ?? "PM");
  const valid = title.trim().length > 0 && start !== "" && end !== "" && end > start;
  return (
    <Dialog
      open
      onOpenChange={(o) => {
        if (!o) onClose();
      }}
    >
      <DialogContent className="max-w-md rounded-2xl">
        <DialogHeader>
          <DialogTitle>{initial ? "Edit sesi belajar" : "Tambah sesi belajar"}</DialogTitle>
          <DialogDescription>Tentukan topik dan waktu belajarmu.</DialogDescription>
        </DialogHeader>
        <form
          className="space-y-3"
          onSubmit={(e) => {
            e.preventDefault();
            if (!valid) return;
            onSave({
              id: initial?.id ?? newId(),
              title: title.trim(),
              day: selectedDay,
              start,
              end,
              tag,
              done: initial?.done ?? false,
            });
          }}
        >
          <div className="space-y-1.5">
            <Label htmlFor="session-title">Topik belajar</Label>
            <Input
              id="session-title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              maxLength={80}
              placeholder="mis. Drill soal persentase"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label htmlFor="session-day">Hari</Label>
              <Select value={String(selectedDay)} onValueChange={(v) => setDay(Number(v))}>
                <SelectTrigger id="session-day">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {DAYS.map((d, i) => (
                    <SelectItem key={d} value={String(i)}>
                      {d}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="session-tag">Subtes</Label>
              <Select
                value={tag}
                onValueChange={(v) => {
                  const t = SCHEDULE_TAGS.find((x) => x === v);
                  if (t) setTag(t);
                }}
              >
                <SelectTrigger id="session-tag">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {SCHEDULE_TAGS.map((t) => (
                    <SelectItem key={t} value={t}>
                      {t === "UMUM" ? "Umum / Tryout" : `${t} — ${SUBTESTS[t].name}`}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label htmlFor="session-start">Mulai</Label>
              <Input
                id="session-start"
                type="time"
                value={start}
                onChange={(e) => setStart(e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="session-end">Selesai</Label>
              <Input
                id="session-end"
                type="time"
                value={end}
                onChange={(e) => setEnd(e.target.value)}
              />
            </div>
          </div>
          {end <= start && (
            <p className="text-xs text-destructive">Waktu selesai harus setelah waktu mulai.</p>
          )}
          <DialogFooter>
            <Button type="submit" className="rounded-full" disabled={!valid}>
              Simpan sesi
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
