"use client";
import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { conversationPrompts } from "@/content/conversationPrompts";
import { Y_PATH } from "@/components/art/YMark";
import { CheckerWave, Blob, Sparkle } from "@/components/art/Checker";
import { AnimatedButton } from "@/components/ui/AnimatedButton";
import { LoopVideo } from "@/components/ui/LoopVideo";
import { useUI } from "@/components/ui/UIProvider";
import { useGsap } from "@/hooks/useScrollAnimation";
import { gsap } from "@/lib/animation";
import { brand } from "@/content/brand";
import { media } from "@/content/media";
import { createDeck } from "@/lib/utilities";

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const { openMenu, openInquiry } = useUI();
  const [q, setQ] = useState<number | null>(null);
  const charmBtn = useRef<HTMLButtonElement>(null);
  const deck = useRef<ReturnType<typeof createDeck> | null>(null);

  const tapCharm = () => {
    setQ((deck.current ??= createDeck(conversationPrompts.length)).next());
    const charm = root.current?.querySelector(".hc-charm");
    if (charm && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.fromTo(charm, { rotate: -38 }, { rotate: 0, duration: 1.8, ease: "elastic.out(1, 0.28)", overwrite: true });
    }
  };
  useEffect(() => {
    if (q === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setQ(null);
        charmBtn.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [q]);

  useGsap(root, ({ reduced, desktop }) => {
    const s = gsap.utils.selector(root);
    if (reduced) return;
    // One orchestrated entrance: letters drop in like stickers, the arch rises,
    // the print slides in behind it, the charm swings on arrival.
    const tl = gsap.timeline({ paused: true });
    tl.from(s(".hn-ch"), { yPercent: 120, rotate: (i: number) => (i % 2 ? 9 : -9), duration: 0.8, stagger: 0.055, ease: "back.out(1.7)" })
      .from(s(".hc-arch"), { y: 90, opacity: 0, duration: 1.05, ease: "power4.out" }, 0.2)
      .from(s(".hc-print"), { x: 70, rotate: 16, opacity: 0, duration: 1, ease: "power3.out" }, 0.45)
      .from(s(".hc-charm"), { rotate: 46, duration: 2, ease: "elastic.out(1, 0.3)" }, 0.6)
      .from(s(".hero-blob"), { scale: 0.6, opacity: 0, duration: 1.2, stagger: 0.1, ease: "power3.out" }, 0)
      .from(s(".hero-spark"), { scale: 0, rotate: -90, duration: 0.7, stagger: 0.12, ease: "back.out(2.2)" }, 0.9)
      .from(s(".hero-sub > *"), { y: 22, opacity: 0, duration: 0.55, stagger: 0.07, ease: "power3.out" }, 0.7)
      .from(s(".hero-ctas > *"), { y: 18, opacity: 0, duration: 0.5, stagger: 0.08, ease: "power3.out" }, 0.85)
      .from(s(".hero-floor"), { yPercent: 40, opacity: 0, duration: 1, ease: "power3.out" }, 0.3);
    const html = document.documentElement;
    const play = () => tl.play();
    if (html.classList.contains("intro")) window.addEventListener("y:intro-done", play, { once: true });
    else play();

    const amb = [
      gsap.to(s(".hc-charm"), { rotate: 5, duration: 2.6, ease: "sine.inOut", yoyo: true, repeat: -1, delay: 2.6 }),
      ...s(".hero-spark").map((el: Element, i: number) => gsap.to(el, { rotate: i % 2 ? 20 : -20, scale: 0.86, duration: 2.4 + i * 0.5, ease: "sine.inOut", yoyo: true, repeat: -1, delay: 1.6 })),
    ];
    if (desktop) {
      gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: 0.5 } })
        .to(s(".hero-name"), { yPercent: -22, ease: "none" }, 0)
        .to(s(".hc-print"), { y: -70, rotate: 2, ease: "none" }, 0)
        .to(s(".hc-arch"), { y: 40, ease: "none" }, 0);
    }
    return () => {
      tl.kill();
      amb.forEach((a) => a.kill());
      window.removeEventListener("y:intro-done", play);
    };
  });

  return (
    <section id="top" ref={root} className="hero2" aria-labelledby="hero-title">
      <Blob className="hero-blob b1" d={0} />
      <Blob className="hero-blob b2" d={2} color="#FF3E9A" />
      <div className="hero2-grid">
        <div className="hero-text">
          <h1 id="hero-title" className="hero-name">
            <span className="sr-only">Y NOT? Y × GuiltFree café at Creek Walk, Karachi</span>
            <span className="hn-line" aria-hidden>
              {"Y NOT?".split("").map((c, i) => (
                <span key={i} className={c === " " ? "hn-ch sp" : "hn-ch"}>{c === " " ? "\u00a0" : c}</span>
              ))}
            </span>
          </h1>
          <div className="hero-sub">
            <p className="hero-sub-a">Good coffee. Great company.</p>
            <p className="hero-sub-b serif-i">And a little something unexpected.</p>
          </div>
          <div className="hero-ctas">
            <AnimatedButton variant="solid" onClick={() => openMenu()}>Explore the menu</AnimatedButton>
            <AnimatedButton variant="ghost" onClick={openInquiry} icon={false}>Bring Y to your event</AnimatedButton>
          </div>
          <a className="hero-where" href="#visit">
            <svg viewBox="0 0 100 100" aria-hidden><path d={Y_PATH} fill="currentColor" /></svg>
            {brand.location.venue}, {brand.location.city}
          </a>
        </div>

        <div className={q !== null ? "hero-stage has-q" : "hero-stage"}>
          <figure className="hc-print">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={media.cupsCharms.src} alt={media.cupsCharms.alt} width={1080} height={1440} fetchPriority="high" />
          </figure>
          <div className="hc-arch">
            <LoopVideo className="hc-video" src={media.drinksReel.src} poster={media.drinksReel.poster} label={media.drinksReel.alt} />
          </div>
          <div className="hc-charm-wrap">
            <svg className="hc-charm" viewBox="-40 0 80 150" aria-hidden>
              <path d="M0 0 C 5 22, -4 40, 0 58" stroke="#160F0C" strokeWidth="2.4" fill="none" strokeLinecap="round" />
              <circle cx="0" cy="64" r="6.5" fill="none" stroke="#160F0C" strokeWidth="3" />
              <g transform="translate(-34 68) scale(.7)">
                <path d={Y_PATH} fill="#160F0C" transform="translate(4 5)" />
                <path d={Y_PATH} fill="#FF5A0A" stroke="#160F0C" strokeWidth="3.4" strokeLinejoin="round" />
              </g>
            </svg>
            <button
              ref={charmBtn}
              type="button"
              className="hc-charm-hit"
              onClick={tapCharm}
              aria-label={q === null ? "Tap the charm for a conversation starter" : "Show another question"}
              aria-expanded={q !== null}
              aria-controls="hero-q"
            />
            <p className="hc-hint" aria-hidden>tap me</p>
          </div>
          <div id="hero-q" className="hero-q" role="status" aria-live="polite">
            {q !== null && (
              <div className="hero-q-card" key={q}>
                <span className="hero-q-k">on the back of the charm</span>
                <p className="hero-q-text">{conversationPrompts[q]}</p>
                <div className="hero-q-actions">
                  <button type="button" className="hero-q-more" onClick={tapCharm}>Ask another</button>
                  <a className="hero-q-link" href="#cups">See all eight cups</a>
                </div>
                <button type="button" className="hero-q-close" onClick={() => { setQ(null); charmBtn.current?.focus(); }} aria-label="Close question">
                  <X size={16} aria-hidden />
                </button>
              </div>
            )}
          </div>
          <Sparkle className="hero-spark s1" />
          <Sparkle className="hero-spark s2" color="#FF3E9A" />
          <Sparkle className="hero-spark s3" />
        </div>
      </div>
      <CheckerWave className="hero-floor" uid="hero" />
    </section>
  );
}
