import {
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { toast } from "sonner";

import { useStore } from "./store";

import { PomodoroContext, type PomodoroMode, type PomodoroValue } from "./pomodoro-context";

export function PomodoroProvider({ children }: { children: ReactNode }) {
  const { data } = useStore();
  const { focus, rest } = data.pomodoro;
  const [mode, setMode] = useState<PomodoroMode>("focus");
  const [running, setRunning] = useState(false);
  const total = (mode === "focus" ? focus : rest) * 60;
  const [remaining, setRemaining] = useState(total);
  const endAt = useRef(0);
  const audio = useRef<AudioContext | null>(null);

  // Durasi atau mode berubah saat timer berhenti: mulai dari durasi penuh.
  useEffect(() => {
    setRunning(false);
    setRemaining(total);
  }, [total, mode]);

  const chime = useCallback(() => {
    const ctx = audio.current;
    if (!ctx) return;
    const now = ctx.currentTime;
    [523.25, 659.25, 783.99].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = freq;
      const t = now + i * 0.28;
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.exponentialRampToValueAtTime(0.18, t + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.9);
      osc.connect(gain).connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 1);
    });
  }, []);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      const left = Math.max(0, Math.ceil((endAt.current - Date.now()) / 1000));
      setRemaining(left);
      if (left === 0) {
        window.clearInterval(id);
        chime();
        toast(
          mode === "focus"
            ? "Waktu fokus habis! Saatnya istirahat ☕"
            : "Istirahat selesai. Lanjut fokus lagi 💪",
        );
        setRunning(false);
        setMode(mode === "focus" ? "rest" : "focus");
      }
    }, 250);
    return () => window.clearInterval(id);
  }, [running, mode, chime]);

  const start = useCallback(() => {
    if (!audio.current) {
      try {
        audio.current = new AudioContext();
      } catch {
        audio.current = null;
      }
    }
    void audio.current?.resume();
    setRemaining((r) => {
      const left = r > 0 ? r : total;
      endAt.current = Date.now() + left * 1000;
      return left;
    });
    setRunning(true);
  }, [total]);

  const pause = useCallback(() => setRunning(false), []);
  const reset = useCallback(() => {
    setRunning(false);
    setRemaining(total);
  }, [total]);
  const switchMode = useCallback((m: PomodoroMode) => {
    setRunning(false);
    setMode(m);
  }, []);

  const value = useMemo(
    () => ({ mode, running, remaining, total, start, pause, reset, switchMode }),
    [mode, running, remaining, total, start, pause, reset, switchMode],
  );
  return <PomodoroContext.Provider value={value}>{children}</PomodoroContext.Provider>;
}

export function usePomodoro(): PomodoroValue {
  const ctx = useContext(PomodoroContext);
  if (!ctx) throw new Error("usePomodoro harus dipakai di dalam PomodoroProvider");
  return ctx;
}

export function formatClock(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}
