import { createContext } from "react";

export type PomodoroMode = "focus" | "rest";

export interface PomodoroValue {
  mode: PomodoroMode;
  running: boolean;
  remaining: number;
  total: number;
  start: () => void;
  pause: () => void;
  reset: () => void;
  switchMode: (m: PomodoroMode) => void;
}

export const PomodoroContext = createContext<PomodoroValue | null>(null);
