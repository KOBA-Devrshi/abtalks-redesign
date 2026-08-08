"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Persists form-like state to localStorage on every change and restores it on mount.
 * Built for the 11PM-interruption scenario: patchy wifi, low battery, someone walking in —
 * whatever a student has typed is never lost on refresh.
 */
export function useDraftPersistence<T extends Record<string, string>>(
  key: string,
  initial: T
): [T, (patch: Partial<T>) => void, () => void, boolean] {
  const [value, setValue] = useState<T>(initial);
  const [restored, setRestored] = useState(false);
  const hydrated = useRef(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(key);
      if (saved) {
        const parsed = JSON.parse(saved) as Partial<T>;
        const hasContent = Object.values(parsed).some(
          (v) => typeof v === "string" && v.trim().length > 0
        );
        if (hasContent) {
          setValue((prev) => ({ ...prev, ...parsed }));
          setRestored(true);
        }
      }
    } catch {
      // ignore corrupt drafts
    } finally {
      hydrated.current = true;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  useEffect(() => {
    if (!hydrated.current) return;
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // storage unavailable — fail silently, submission still works in-memory
    }
  }, [key, value]);

  const update = (patch: Partial<T>) => setValue((prev) => ({ ...prev, ...patch }));
  const clear = () => {
    setValue(initial);
    try {
      window.localStorage.removeItem(key);
    } catch {
      // ignore
    }
  };

  return [value, update, clear, restored];
}
