import { createContext } from "react";
import type { AppData } from "./types";

export interface StoreValue {
  data: AppData;
  /** false sampai data dari browser selesai dibaca */
  ready: boolean;
  update: (fn: (d: AppData) => AppData) => void;
  replace: (d: AppData) => void;
}

export const StoreContext = createContext<StoreValue | null>(null);
