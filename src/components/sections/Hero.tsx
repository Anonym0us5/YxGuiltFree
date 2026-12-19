"use client";
import { useEffect, useRef, useState } from "react";
import { preload } from "react-dom";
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

  const kick = useRef<(v: number) => void>(() => {});
  // The poster and the cutout are the first things anyone sees: fetch them before anything else.
  if (media.drinksReel.poster) preload(media.drinksReel.poster, { as: "image", fetchPriority: "high" });
  preload(media.heroLatte.src, { as: "image", fetchPriority: "high" });

  const tapCharm = () => {
    setQ((deck.current ??= createDeck(conversationPrompts.length)).next());
    kick.current(-7);
  };

  // Hanging charm as a damped pendulum: it sways with pointer movement and scrolling,
  // swings hard when tapped, and settles on its own. Pointer depth runs in the same loop.
  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const charm = el.querySelector<SVGElement>(".hc-charm");
    const fine = window.matchMedia("(pointer: fine) and (min-width: 1024px)").matches;
    const layers = fine
      ? ([
          [".hero-name", -10],
          [".hc-print", 16],
          [".hc-arch", 9],
          [".hc-latte-wrap", 26],
          [".hero-blob.b1", -14],
        ] as const).map(([sel, depth]) => ({ node: el.querySelector<HTMLElement>(sel), depth }))
      : [];
    let theta = 0, omega = 0, t = 0;
    let px = 0, py = 0, cx = 0, cy = 0, lastX = 0;
    let lastScroll = window.scrollY;
    let running = false;
    kick.current = (v: number) => { omega += v; };
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      px = (e.clientX - r.left) / r.width - 0.5;
      py = (e.clientY - r.top) / r.height - 0.5;
      omega += Math.max(-1.2, Math.min(1.2, (e.clientX - lastX) * 0.012)); // a passing pointer is a breeze
      lastX = e.clientX;
    };
    const tick = (_: number, dtMs: number) => {
      const dt = Math.min(dtMs / 1000, 0.05);
      t += dt;
      const sv = window.scrollY - lastScroll;
      lastScroll = window.scrollY;
      omega += Math.max(-1.5, Math.min(1.5, sv * 0.02));
      const accel = -22 * theta - 1.9 * omega + Math.sin(t * 0.8) * 0.9; // spring, damping, gentle air
      omega += accel * dt;
      theta = Math.max(-0.95, Math.min(0.95, theta + omega * dt));
      if (charm) charm.style.transform = `rotate(${(theta * 57.3).toFixed(2)}deg)`;
      cx += (px - cx) * Math.min(1, dt * 5);
      cy += (py - cy) * Math.min(1, dt * 5);
      for (const l of layers) if (l.node) l.node.style.translate = `${(cx * l.depth).toFixed(2)}px ${(cy * l.depth * 0.6).toFixed(2)}px`;
    };
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !running) { gsap.ticker.add(tick); running = true; }
      else if (!e.isIntersecting && running) { gsap.ticker.remove(tick); running = false; }
    });
    io.observe(el);
    el.addEventListener("pointermove", onMove);
    return () => {
      io.disconnect();
      if (running) gsap.ticker.remove(tick);
      el.removeEventListener("pointermove", onMove);
      kick.current = () => {};
    };
  }, []);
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
    // One short, confident entrance (~1s). Main visuals never start invisible: the arch and
    // the cutout rise into place already painted, so the first frame is complete.
    const tl = gsap.timeline({ paused: true, defaults: { ease: "power3.out" } });
    tl.from(s(".hn-ch"), { yPercent: -125, scale: 1.45, rotate: (i: number) => (i % 2 ? 12 : -12), duration: 0.62, stagger: 0.045, ease: "back.out(1.5)" })
      .fromTo(s(".hero-name"), { "--hsk": 0 }, { "--hsk": 1, duration: 0.32, ease: "back.out(3)" }, 0.55)
      .from(s(".hc-arch"), { yPercent: 7, scale: 0.95, duration: 0.85 }, 0)
      .from(s(".hc-latte"), { yPercent: 22, rotate: -9, scale: 0.9, duration: 0.9, ease: "back.out(1.3)" }, 0.08)
      .from(s(".hc-latte-shadow"), { scaleX: 0.5, opacity: 0, duration: 0.8 }, 0.15)
      .from(s(".hc-print"), { xPercent: 24, rotation: 14, opacity: 0, duration: 0.75 }, 0.2)
      .from(s(".hero-blob"), { scale: 0.7, opacity: 0, duration: 0.9, stagger: 0.08 }, 0)
      .from(s(".hero-sub > *"), { y: 16, opacity: 0, duration: 0.45, stagger: 0.06 }, 0.3)
      .from(s(".hero-ctas > *"), { y: 14, opacity: 0, duration: 0.4, stagger: 0.06 }, 0.4)
      .from(s(".hero-spark"), { scale: 0, rotate: -90, duration: 0.5, stagger: 0.08, ease: "back.out(2.2)" }, 0.5)
      .from(s(".hero-floor"), { yPercent: 30, duration: 0.7 }, 0.15)
      .add(() => kick.current(-5), 0.35);

    const html = document.documentElement;
    let started = false;
    const play = () => { if (!started) { started = true; tl.play(); } };
    if (html.classList.contains("intro")) {
      window.addEventListener("y:intro-out", play, { once: true });
      window.addEventListener("y:intro-done", play, { once: true });
    } else play();
    // Never leave the hero half-built: start regardless after 1.6s, finish by 3s.
    const startGuard = window.setTimeout(play, 1600);
    const endGuard = window.setTimeout(() => { if (tl.progress() < 1) tl.progress(1); }, 3000);

    const amb = s(".hero-spark").map((el: Element, i: number) =>
      gsap.to(el, { rotate: i % 2 ? 20 : -20, scale: 0.86, duration: 2.4 + i * 0.5, ease: "sine.inOut", yoyo: true, repeat: -1, delay: 1.2 })
    );
    if (desktop) {
      // Leaving the hero: the headline lifts away fastest, the arch lags, and the latte drops
      // and tilts toward the next section, which opens on the same drink.
      gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: 0.6 } })
        .to(s(".hero-name"), { yPercent: -28, ease: "none" }, 0)
        .to(s(".hero-sub, .hero-ctas, .hero-where"), { y: -60, ease: "none" }, 0)
        .to(s(".hc-print"), { y: -90, ease: "none" }, 0)
        .to(s(".hc-arch"), { y: 50, ease: "none" }, 0)
        .to(s(".hc-latte-wrap"), { y: 220, rotation: -10, scale: 1.1, ease: "power1.in" }, 0)
        .to(s(".hero-blob.b1"), { scale: 1.35, yPercent: 18, ease: "none" }, 0);
    }
    return () => {
      tl.kill();
      amb.forEach((a: gsap.core.Tween) => a.kill());
      window.clearTimeout(startGuard);
      window.clearTimeout(endGuard);
      window.removeEventListener("y:intro-out", play);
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
            <img src={media.cupsCharms.src} alt={media.cupsCharms.alt} width={1080} height={1440} decoding="async" />
          </figure>
          <div className="hc-arch">
            {/* the poster paints immediately; the clip loads after the page and fades in once playing */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="hc-poster" src={media.drinksReel.poster} alt="" width={600} height={734} fetchPriority="high" />
            <LoopVideo className="hc-video" src={media.drinksReel.src} webm={media.drinksReel.webm} label={media.drinksReel.alt} priority />
          </div>
          <div className="hc-latte-wrap">
            <span className="hc-latte-shadow" aria-hidden />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="hc-latte" src={media.heroLatte.src} alt={media.heroLatte.alt} width={media.heroLatte.w} height={media.heroLatte.h} fetchPriority="high" />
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
