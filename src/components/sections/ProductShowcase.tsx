"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { AnimatedButton } from "@/components/ui/AnimatedButton";
import { Sparkle } from "@/components/art/Checker";
import { useUI } from "@/components/ui/UIProvider";
import { useGsap } from "@/hooks/useScrollAnimation";
import { gsap } from "@/lib/animation";
import { moods } from "@/content/moods";
import { cx } from "@/lib/utilities";

export function ProductShowcase() {
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [idx, setIdx] = useState(0);
  const prev = useRef(0);
  const { openMenu } = useUI();
  const mood = moods[idx];
  const n = moods.length;
  const go = useCallback((i: number) => setIdx((i + n) % n), [n]);

  useGsap(root, ({ reduced }) => {
    if (reduced) return;
    const s = gsap.utils.selector(root);
    gsap.from(s(".mood2-title .ln > span"), {
      yPercent: 108, duration: 0.9, stagger: 0.09, ease: "power4.out",
      scrollTrigger: { trigger: s(".mood2-head")[0], start: "top 82%" },
    });
  });

  // Scene change: colour floods, the photo wipes up through the arch, the side print flips in.
  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const from = prev.current;
    prev.current = idx;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const s = gsap.utils.selector(el);
    gsap.to(el, { "--m-bg": mood.bg, "--m-ink": mood.ink, "--m-accent": mood.accent, duration: reduced ? 0 : 0.7, ease: "power2.inOut" });
    const heroes = s(".m2-hero");
    const sides = s(".m2-side");
    if (reduced || from === idx) {
      heroes.forEach((h: Element, i: number) => gsap.set(h, { autoAlpha: i === idx ? 1 : 0, clipPath: "inset(0% 0% 0% 0%)" }));
      sides.forEach((h: Element, i: number) => gsap.set(h, { autoAlpha: i === idx ? 1 : 0 }));
      return;
    }
    const dir = idx > from || (from === n - 1 && idx === 0) ? 1 : -1;
    const tl = gsap.timeline();
    gsap.set(heroes, { zIndex: 0 });
    gsap.set(heroes[from], { zIndex: 1, autoAlpha: 1 });
    tl.fromTo(heroes[idx], { zIndex: 2, autoAlpha: 1, clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.8, ease: "power4.inOut" }, 0)
      .fromTo(heroes[idx].querySelector("img"), { scale: 1.18 }, { scale: 1, duration: 1.1, ease: "power3.out" }, 0)
      .set(heroes[from], { autoAlpha: 0 }, 0.8)
      .to(sides[from], { xPercent: 30 * dir, rotate: 18 * dir, autoAlpha: 0, duration: 0.45, ease: "power2.in" }, 0)
      .fromTo(sides[idx], { xPercent: -30 * dir, rotate: -16 * dir, autoAlpha: 0 }, { xPercent: 0, rotate: 0, autoAlpha: 1, duration: 0.75, ease: "back.out(1.6)" }, 0.35)
      .fromTo(s(".m2-copy > *"), { y: 26, opacity: 0 }, { y: 0, opacity: 1, duration: 0.55, stagger: 0.06, ease: "power3.out" }, 0.2);
    return () => { tl.kill(); };
  }, [idx, mood, n]);

  // Swipe
  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    let sx = 0, sy = 0;
    const down = (e: PointerEvent) => { sx = e.clientX; sy = e.clientY; };
    const up = (e: PointerEvent) => {
      const dx = e.clientX - sx, dy = e.clientY - sy;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.4) go(idx + (dx < 0 ? 1 : -1));
    };
    el.addEventListener("pointerdown", down);
    el.addEventListener("pointerup", up);
    return () => { el.removeEventListener("pointerdown", down); el.removeEventListener("pointerup", up); };
  }, [idx, go]);

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") { e.preventDefault(); go(idx + 1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); go(idx - 1); }
  };

  return (
    <section id="menu" ref={root} className="mood2" aria-labelledby="mood-title">
      <div className="mood2-head">
        <h2 id="mood-title" className="mood2-title">
          <span className="ln"><span>What&apos;s your</span></span>
          <span className="ln"><span>mood?</span></span>
        </h2>
        <p className="mood2-intro">Whatever your mood, there&apos;s a Y for that. Pick one.</p>
      </div>

      <div
        ref={stage}
        className="m2-stage"
        style={{ ["--m-bg" as string]: moods[0].bg, ["--m-ink" as string]: moods[0].ink, ["--m-accent" as string]: moods[0].accent }}
        onKeyDown={onKey}
        role="region"
        aria-roledescription="mood selector"
        aria-label="Drinks by mood"
      >
        <div className="m2-tabs" role="tablist" aria-label="Choose a mood">
          {moods.map((m, i) => (
            <button key={m.id} type="button" role="tab" aria-selected={i === idx} tabIndex={i === idx ? 0 : -1}
              className={cx("m2-tab", i === idx && "is-on")} onClick={() => go(i)}>
              {m.ask}
            </button>
          ))}
        </div>

        <div className="m2-copy" aria-live="polite">
          <h3 className="m2-headline">{mood.headline}</h3>
          <p className="m2-line">{mood.line}</p>
          <div className="m2-actions">
            <AnimatedButton variant="cream" onClick={() => openMenu(mood.menu)}>See menu highlights</AnimatedButton>
            <div className="m2-arrows">
              <button type="button" className="round-btn m2-arrow" onClick={() => go(idx - 1)} aria-label="Previous mood"><ChevronLeft aria-hidden /></button>
              <button type="button" className="round-btn m2-arrow" onClick={() => go(idx + 1)} aria-label="Next mood"><ChevronRight aria-hidden /></button>
            </div>
          </div>
          <p className="m2-credit">Real drinks, photographed for @yxguiltfree</p>
        </div>

        <div className="m2-visual">
          <div className="m2-arch">
            {moods.map((m, i) => (
              <figure key={m.id} className="m2-hero" aria-hidden={i !== idx} style={{ opacity: i === 0 ? 1 : 0 }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={m.hero.src} alt={m.hero.alt} width={m.hero.w} height={m.hero.h} loading="lazy" />
              </figure>
            ))}
          </div>
          {moods.map((m, i) => (
            <figure key={m.id} className="m2-side" aria-hidden={i !== idx} style={{ opacity: i === 0 ? 1 : 0 }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={m.side.src} alt={m.side.alt} width={m.side.w} height={m.side.h} loading="lazy" />
            </figure>
          ))}
          <Sparkle className="m2-spark" />
          <span className="m2-count" aria-hidden>{idx + 1}/{n}</span>
        </div>
      </div>
    </section>
  );
}
