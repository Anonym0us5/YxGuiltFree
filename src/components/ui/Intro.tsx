"use client";
import { useEffect, useRef } from "react";
import { YMark, CharmShape } from "@/components/art/YMark";

/**
 * Opening moment (~1.2s). Only visible when the inline head script added
 * `html.intro` (first visit this session, motion allowed). Skippable; never blocks.
 */
export function Intro() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const html = document.documentElement;
    if (!html.classList.contains("intro")) return;
    const end = () => {
      html.classList.add("intro-out");
      window.dispatchEvent(new Event("y:intro-out")); // the hero starts its entrance under the lifting curtain
      try { sessionStorage.setItem("y-intro", "1"); } catch {}
      window.setTimeout(() => {
        html.classList.remove("intro", "intro-out");
        window.dispatchEvent(new Event("y:intro-done"));
      }, 520);
    };
    // Count from navigation start, not from hydration, so a slow device never sees the intro linger.
    const t = window.setTimeout(end, Math.max(0, 1100 - performance.now()));
    const skip = () => { window.clearTimeout(t); end(); };
    const el = ref.current;
    el?.addEventListener("click", skip);
    window.addEventListener("keydown", skip, { once: true });
    return () => { window.clearTimeout(t); el?.removeEventListener("click", skip); window.removeEventListener("keydown", skip); };
  }, []);
  return (
    <div ref={ref} className="intro-layer" aria-hidden>
      <div className="intro-burst" />
      <div className="intro-mark">
        <YMark className="intro-y" color="#FF571B" />
        <svg className="intro-charm" viewBox="-30 0 60 120">
          <CharmShape color="#FF571B" uid="intro" cord={40} />
        </svg>
      </div>
      <p className="intro-word">Y NOT?</p>
      <button type="button" className="intro-skip">Skip</button>
    </div>
  );
}
