"use client";
import { useEffect, useRef } from "react";

/**
 * Muted, inline, looping clip.
 *
 * - `priority` (hero): fetched and autoplayed straight from the HTML, before React hydrates.
 * - Otherwise the clip starts buffering ~1 viewport before it scrolls into view, so it is
 *   already moving when the visitor arrives, and pauses while off screen.
 * - If the browser refuses autoplay (iOS Low Power Mode, data saver), the poster stays up and
 *   playback is retried on the visitor's first tap, scroll or key press.
 * - Reduced motion: the poster is shown and nothing plays.
 * The element gets `is-playing` once frames are actually flowing.
 */
type Props = { src: string; webm?: string; poster?: string; className?: string; label: string; priority?: boolean };

const blocked = new Set<HTMLVideoElement>();
let gestureBound = false;
function retryOnGesture(v: HTMLVideoElement) {
  blocked.add(v);
  if (gestureBound) return;
  gestureBound = true;
  const retry = () => {
    blocked.forEach((el) => el.play().then(() => blocked.delete(el), () => {}));
    if (!blocked.size) {
      gestureBound = false;
      ["pointerdown", "touchstart", "keydown", "scroll"].forEach((t) => window.removeEventListener(t, retry));
    }
  };
  ["pointerdown", "touchstart", "keydown", "scroll"].forEach((t) => window.addEventListener(t, retry, { passive: true }));
}

export function LoopVideo({ src, webm, poster, className, label, priority = false }: Props) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    v.muted = true; // muted must be a live property for autoplay to be allowed
    v.defaultMuted = true;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      v.pause();
      v.removeAttribute("autoplay");
      return;
    }
    const mark = () => v.classList.add("is-playing");
    if (!v.paused && v.readyState > 2) mark();
    v.addEventListener("playing", mark);

    let visible = priority;
    const play = () => {
      if (!visible || !v.paused) return;
      v.play().catch((err: DOMException) => {
        if (err?.name === "NotAllowedError") retryOnGesture(v);
      });
    };
    const onReady = () => play();
    v.addEventListener("canplay", onReady);

    // Warm the buffer well before the clip is on screen.
    const warm = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        if (v.preload !== "auto") { v.preload = "auto"; if (v.readyState === 0) v.load(); }
        warm.disconnect();
      },
      { rootMargin: "200% 0px" }
    );
    // Play only while actually visible; pause off screen to save battery and decode time.
    const seen = new IntersectionObserver(
      ([e]) => {
        visible = e.isIntersecting;
        if (visible) play();
        else if (!v.paused) v.pause();
      },
      { threshold: 0.05 }
    );
    warm.observe(v);
    seen.observe(v);
    play();
    return () => {
      warm.disconnect();
      seen.disconnect();
      blocked.delete(v);
      v.removeEventListener("playing", mark);
      v.removeEventListener("canplay", onReady);
    };
  }, [priority]);

  return (
    <video
      ref={ref}
      className={className}
      poster={poster}
      muted
      loop
      playsInline
      autoPlay={priority}
      preload={priority ? "auto" : "metadata"}
      aria-label={label}
      disablePictureInPicture
    >
      {webm && <source src={webm} type="video/webm" />}
      <source src={src} type="video/mp4" />
    </video>
  );
}
