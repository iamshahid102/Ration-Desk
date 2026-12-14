"use client";

import { useEffect, useState } from "react";
import { createRationDesk, type RationDesk } from "@/lib/ration-desk";

// The browser key where this desk keeps its data (D1).
const STORAGE_KEY = "ration-desk-data";

/**
 * Makes one desk and keeps it in the browser.
 * The page calls save() after every action, so the data stays after a refresh.
 */
export function useDesk() {
  const [desk, setDesk] = useState<RationDesk | null>(null);
  const [version, setVersion] = useState(0);

  useEffect(() => {
    let saved: unknown;
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      saved = raw ? JSON.parse(raw) : undefined;
    } catch {
      saved = undefined;
    }
    setDesk(createRationDesk(saved));
  }, []);

  function save() {
    if (!desk) return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(desk.getData()));
    setVersion((count) => count + 1); // show the new data
  }

  return { desk, save, version };
}
