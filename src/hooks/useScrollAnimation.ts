"use client";
import { useLayoutEffect, useEffect, type RefObject } from "react";
import { gsap, ScrollTrigger } from "@/lib/animation";

const useIso = typeof window !== "undefined" ? useLayoutEffect : useEffect;

/**
 * Runs GSAP setup inside a scoped gsap.context and a matchMedia so every tween and
 * ScrollTrigger is reverted on unmount (no duplicated triggers on fast refresh).
 */
export function useGsap(
  scope: RefObject<HTMLElement | null>,
  setup: (ctx: { reduced: boolean; desktop: boolean; mm: gsap.MatchMedia }) => void | (() => void),
  deps: unknown[] = []
) {
  useIso(() => {
    if (!scope.current) return;
    const mm = gsap.matchMedia(scope.current);
    mm.add(
      { reduced: "(prefers-reduced-motion: reduce)", desktop: "(min-width: 900px)" },
      (c) => {
        const { reduced, desktop } = c.conditions as { reduced: boolean; desktop: boolean };
        return setup({ reduced, desktop, mm });
      }
    );
    return () => mm.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

export { ScrollTrigger };
