export function formatDate(dateStr: string): string {
  const d = new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(d.getTime())) return "Tanggal belum diisi";
  return d.toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" });
}

export function todayISO(): string {
  const d = new Date();
  const p = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

export function fmt(n: number | null, digits = 0): string {
  if (n === null) return "—";
  return n.toLocaleString("id-ID", { maximumFractionDigits: digits });
}

export function formatDateRange(start: string, end: string): string {
  return start === end ? formatDate(start) : `${formatDate(start)} – ${formatDate(end)}`;
}

/** Tautan "tambah ke Google Kalender" untuk agenda seharian penuh (tanggal ISO, `end` inklusif). */
export function googleCalendarUrl(title: string, start: string, end: string, details = ""): string {
  const compact = (iso: string) => iso.replaceAll("-", "");
  const last = new Date(`${end}T00:00:00Z`);
  last.setUTCDate(last.getUTCDate() + 1);
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: title,
    dates: `${compact(start)}/${compact(last.toISOString().slice(0, 10))}`,
    details,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

const MONTHS_SHORT = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];

/** Bulan singkat dan tahun dari tanggal ISO, untuk chip timeline. */
export function monthChip(iso: string): { month: string; year: string } {
  const [year = "", month = "1"] = iso.split("-");
  return { month: MONTHS_SHORT[Number(month) - 1] ?? "", year };
}
