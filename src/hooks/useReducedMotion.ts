"use client";
import { useEffect, useState } from "react";

export function useMediaQuery(query: string, initial = false) {
  const [match, setMatch] = useState(initial);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const on = () => setMatch(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, [query]);
  return match;
}

export const useReducedMotion = () => useMediaQuery("(prefers-reduced-motion: reduce)");

/** "full" = WebGL capable desktop/tablet; "lite" = phones, no WebGL, reduced motion. */
export function usePerformanceMode() {
  const reduced = useReducedMotion();
  const small = useMediaQuery("(max-width: 767px)");
  const [webgl, setWebgl] = useState<boolean | null>(null);
  useEffect(() => {
    try {
      const c = document.createElement("canvas");
      setWebgl(!!(c.getContext("webgl2") || c.getContext("webgl")));
    } catch {
      setWebgl(false);
    }
  }, []);
  const forcedLite = typeof window !== "undefined" && new URLSearchParams(window.location.search).has("lite");
  return { reduced, small, webgl, mode: webgl && !reduced && !forcedLite ? "full" : "lite" } as const;
}
