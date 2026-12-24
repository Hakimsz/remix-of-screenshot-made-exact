import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import { toast } from "sonner";

import { demoData, emptyData } from "./demo-data";
import { appDataSchema, type AppData } from "./types";

const STORAGE_KEY = "sobatptn:data:v1";

import { StoreContext, type StoreValue } from "./store-context";

export function StoreProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<AppData>(emptyData);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let initial = demoData();
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = appDataSchema.safeParse(JSON.parse(raw));
        if (parsed.success) initial = parsed.data;
      }
    } catch {
      // penyimpanan tidak bisa dibaca: pakai data contoh
    }
    setData(initial);
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      toast.error(
        "Data belum bisa disimpan di browser. Export backup agar progresmu tidak hilang.",
        { id: "storage-failed" },
      );
    }
  }, [data, ready]);

  const update = useCallback((fn: (d: AppData) => AppData) => setData((d) => fn(d)), []);
  const replace = useCallback((d: AppData) => setData(d), []);

  const value = useMemo(() => ({ data, ready, update, replace }), [data, ready, update, replace]);
  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore harus dipakai di dalam StoreProvider");
  return ctx;
}

export function newId(): string {
  return crypto.randomUUID();
}
