import { BRAND_HANDLE } from "./types";

export interface ShareCardInput {
  campus: string;
  major: string;
  rapor: string;
  tryout: string;
  examLabel: string;
  days: number | null;
}

const W = 1080;
const H = 1920;
const NAVY = "#1E3A8A";
const NAVY_DEEP = "#0B1B4D";
const YELLOW = "#FACC15";
const SKY = "#38BDF8";
const WHITE = "#FFFFFF";
const FONT = '"Plus Jakarta Sans", Inter, system-ui, sans-serif';

function wrap(ctx: CanvasRenderingContext2D, text: string, maxWidth: number, maxLines: number): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let line = "";
  for (const word of words) {
    const next = line ? `${line} ${word}` : word;
    if (ctx.measureText(next).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else {
      line = next;
    }
  }
  if (line) lines.push(line);
  if (lines.length > maxLines) {
    const kept = lines.slice(0, maxLines);
    kept[maxLines - 1] = `${kept[maxLines - 1] ?? ""}…`;
    return kept;
  }
  return lines;
}

function statBox(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, label: string, value: string) {
  ctx.fillStyle = "rgba(255,255,255,0.1)";
  ctx.beginPath();
  ctx.roundRect(x, y, w, 250, 44);
  ctx.fill();
  ctx.fillStyle = SKY;
  ctx.font = `600 34px ${FONT}`;
  ctx.fillText(label, x + 44, y + 78);
  ctx.fillStyle = WHITE;
  ctx.font = `800 96px ${FONT}`;
  ctx.fillText(value, x + 44, y + 190);
}

/** Menggambar kartu progres 9:16 (1080×1920) dan mengembalikan data URL PNG. */
export async function renderShareCard(input: ShareCardInput): Promise<string> {
  await document.fonts.ready;
  await Promise.all([document.fonts.load(`800 96px ${FONT}`), document.fonts.load(`600 34px ${FONT}`)]).catch(() => []);

  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas tidak didukung di browser ini");

  const bg = ctx.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, NAVY);
  bg.addColorStop(1, NAVY_DEEP);
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  ctx.globalAlpha = 0.22;
  ctx.fillStyle = SKY;
  ctx.beginPath();
  ctx.arc(W + 40, 180, 380, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = YELLOW;
  ctx.beginPath();
  ctx.arc(-60, H - 260, 320, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = 1;

  const pad = 90;
  ctx.textBaseline = "alphabetic";

  ctx.fillStyle = YELLOW;
  ctx.beginPath();
  ctx.roundRect(pad, 150, 330, 76, 38);
  ctx.fill();
  ctx.fillStyle = NAVY_DEEP;
  ctx.font = `800 36px ${FONT}`;
  ctx.fillText("PEJUANG PTN", pad + 42, 202);

  ctx.fillStyle = SKY;
  ctx.font = `700 44px ${FONT}`;
  ctx.fillText("Target kampus impianku", pad, 360);

  ctx.fillStyle = WHITE;
  ctx.font = `800 104px ${FONT}`;
  let y = 490;
  for (const line of wrap(ctx, input.campus, W - pad * 2, 3)) {
    ctx.fillText(line, pad, y);
    y += 122;
  }
  ctx.fillStyle = YELLOW;
  ctx.font = `700 60px ${FONT}`;
  for (const line of wrap(ctx, input.major, W - pad * 2, 2)) {
    ctx.fillText(line, pad, y);
    y += 76;
  }

  const boxY = Math.max(y + 50, 960);
  const boxW = (W - pad * 2 - 40) / 2;
  statBox(ctx, pad, boxY, boxW, "Rata-rata rapor", input.rapor);
  statBox(ctx, pad + boxW + 40, boxY, boxW, "Skor TO terakhir", input.tryout);

  const cdY = boxY + 300;
  ctx.fillStyle = YELLOW;
  ctx.beginPath();
  ctx.roundRect(pad, cdY, W - pad * 2, 330, 52);
  ctx.fill();
  ctx.fillStyle = NAVY_DEEP;
  ctx.font = `700 42px ${FONT}`;
  ctx.fillText(`Menuju ${input.examLabel}`, pad + 54, cdY + 92);
  ctx.font = `800 170px ${FONT}`;
  const daysText = input.days === null ? "—" : String(input.days);
  ctx.fillText(daysText, pad + 54, cdY + 262);
  const dw = ctx.measureText(daysText).width;
  ctx.font = `700 60px ${FONT}`;
  ctx.fillText("hari lagi", pad + 54 + dw + 28, cdY + 262);

  ctx.fillStyle = WHITE;
  ctx.font = `700 46px ${FONT}`;
  ctx.fillText("Gas terus, sedikit lagi sampai! 🚀", pad, cdY + 440);

  ctx.globalAlpha = 0.75;
  ctx.font = `600 34px ${FONT}`;
  ctx.textAlign = "center";
  ctx.fillText(`Sobat PTN • ${BRAND_HANDLE}`, W / 2, H - 80);
  ctx.textAlign = "left";
  ctx.globalAlpha = 1;

  return canvas.toDataURL("image/png");
}
