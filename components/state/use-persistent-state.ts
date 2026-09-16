"use client";
import { Dispatch, SetStateAction, useCallback, useEffect, useState } from "react";
export function usePersistentState<T>(key: string, initialValue: T) {
  const [value, setValue] = useState<T>(initialValue);
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => { try { const saved = localStorage.getItem(key); if (saved) setValue(JSON.parse(saved)); } catch {} finally { setHydrated(true); } }, [key]);
  useEffect(() => { if (hydrated) try { localStorage.setItem(key, JSON.stringify(value)); } catch {} }, [hydrated, key, value]);
  useEffect(() => { const sync = (e: StorageEvent) => { if (e.key === key && e.newValue) try { setValue(JSON.parse(e.newValue)); } catch {} }; addEventListener("storage", sync); return () => removeEventListener("storage", sync); }, [key]);
  const reset = useCallback(() => { setValue(initialValue); try { localStorage.removeItem(key); } catch {} }, [initialValue, key]);
  return [value, setValue as Dispatch<SetStateAction<T>>, { hydrated, reset }] as const;
}
