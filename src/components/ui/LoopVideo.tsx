"use client";
import { useEffect, useRef } from "react";

/**
 * Muted, inline, looping clip that only plays while on screen. Shows its poster when
 * reduced motion is preferred or autoplay is blocked, so nothing ever looks broken.
 * `deferUntilLoad` waits for the page's load event before fetching, so the clip never
 * competes with the first paint. The element gets `is-playing` once frames are flowing.
 */
export function LoopVideo({ src, poster, className, label, deferUntilLoad = false }: { src: string; poster?: string; className?: string; label: string; deferUntilLoad?: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const onPlaying = () => v.classList.add("is-playing");
    v.addEventListener("playing", onPlaying);
    let visible = false;
    let allowed = !deferUntilLoad || document.readyState === "complete";
    const tryPlay = () => {
      if (!visible || !allowed) return;
      if (v.preload === "none") v.preload = "auto";
      v.play().catch(() => {});
    };
    const onLoad = () => { allowed = true; tryPlay(); };
    if (!allowed) window.addEventListener("load", onLoad, { once: true });
    const io = new IntersectionObserver(
      ([e]) => {
        visible = e.isIntersecting;
        if (visible) tryPlay();
        else v.pause();
      },
      { threshold: 0.15 }
    );
    io.observe(v);
    return () => {
      io.disconnect();
      v.removeEventListener("playing", onPlaying);
      window.removeEventListener("load", onLoad);
    };
  }, [deferUntilLoad]);
  return (
    <video ref={ref} className={className} src={src} poster={poster} muted loop playsInline preload="none" aria-label={label} disablePictureInPicture />
  );
}
