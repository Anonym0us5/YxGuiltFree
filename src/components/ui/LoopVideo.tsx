"use client";
import { useEffect, useRef } from "react";

/**
 * Muted, inline, looping clip that only plays while on screen. Shows its poster when
 * reduced motion is preferred or autoplay is blocked, so nothing ever looks broken.
 */
export function LoopVideo({ src, poster, className, label }: { src: string; poster?: string; className?: string; label: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          if (v.preload === "none") v.preload = "auto";
          v.play().catch(() => {});
        } else v.pause();
      },
      { threshold: 0.15 }
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return (
    <video ref={ref} className={className} src={src} poster={poster} muted loop playsInline preload="none" aria-label={label} disablePictureInPicture />
  );
}
