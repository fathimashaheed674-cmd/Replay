"use client";

import { createContext, useContext, useState } from "react";
import type { CleanStreamEntry } from "@/lib/types";

interface ReplayContextValue {
  entries: CleanStreamEntry[];
  setEntries: (entries: CleanStreamEntry[]) => void;
  clearEntries: () => void;
}

const ReplayContext = createContext<ReplayContextValue | null>(null);

export function ReplayProvider({ children }: { children: React.ReactNode }) {
  const [entries, setEntries] = useState<CleanStreamEntry[]>([]);

  const clearEntries = () => setEntries([]);

  return (
    <ReplayContext.Provider value={{ entries, setEntries, clearEntries }}>
      {children}
    </ReplayContext.Provider>
  );
}

export function useReplay(): ReplayContextValue {
  const ctx = useContext(ReplayContext);
  if (!ctx) {
    throw new Error("useReplay must be used within a ReplayProvider");
  }
  return ctx;
}
