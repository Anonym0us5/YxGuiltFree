"use client";
import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cupDesigns } from "@/content/cupDesigns";
import { YCup } from "@/components/art/YCup";
import { ConversationCharm } from "./ConversationCharm";
import { media } from "@/content/media";
import { usePerformanceMode } from "@/hooks/useReducedMotion";
import { useGsap } from "@/hooks/useScrollAnimation";
import { gsap } from "@/lib/animation";
import { cx } from "@/lib/utilities";

const CupCarousel3D = dynamic(() => import("@/components/three/CupCarousel3D"), { ssr: false, loading: () => <div className="cups-loading"><YCup design={cupDesigns[0]} /></div> });

/** CSS 3D fallback: used on phones, without WebGL and with reduced motion. */
function CssCarousel({ index, onIndex }: { index: number; onIndex: (i: number) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const n = cupDesigns.length;
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let sx = 0, sy = 0;
    const d = (e: PointerEvent) => { sx = e.clientX; sy = e.clientY; };
    const u = (e: PointerEvent) => {
      const dx = e.clientX - sx, dy = e.clientY - sy;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) onIndex((index + (dx < 0 ? 1 : -1) + n) % n);
    };
    el.addEventListener("pointerdown", d);
    el.addEventListener("pointerup", u);
    return () => { el.removeEventListener("pointerdown", d); el.removeEventListener("pointerup", u); };
  }, [index, onIndex, n]);
  return (
    <div className="cups-css" ref={ref}>
      {cupDesigns.map((d, i) => {
        let off = i - index;
        if (off > n / 2) off -= n;
        if (off < -n / 2) off += n;
        const a = Math.abs(off);
        return (
          <button
            key={d.id}
            type="button"
            tabIndex={-1}
            aria-hidden
            className={cx("cups-css-item", off === 0 && "is-on")}
            onClick={() => onIndex(i)}
            style={{
              transform: `translateX(calc(${off} * var(--cup-gap))) translateZ(${-a * 140}px) rotateY(${off * -18}deg) scale(${off === 0 ? 1.06 : 0.86})`,
              zIndex: 10 - a,
              opacity: a > 2 ? 0 : 1 - a * 0.18,
              filter: a ? `blur(${a * 0.6}px) saturate(.9)` : "none",
            }}
          >
            <YCup design={d} charm={off === 0} />
          </button>
        );
      })}
    </div>
  );
}

export function CupCollection() {
  const root = useRef<HTMLElement>(null);
  const [index, setIndex] = useState(0);
  const { mode, small } = usePerformanceMode();
  const use3D = mode === "full" && !small;
  // Only fetch and start the 3D scene when the visitor scrolls near it, so the first screen loads unhindered.
  const stage = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  useEffect(() => {
    if (!use3D || near || !stage.current) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setNear(true); io.disconnect(); } }, { rootMargin: "900px 0px" });
    io.observe(stage.current);
    return () => io.disconnect();
  }, [use3D, near]);
  const d = cupDesigns[index];
  const onIndex = useCallback((i: number) => setIndex(i), []);
  const go = (delta: number) => setIndex((i) => (i + delta + cupDesigns.length) % cupDesigns.length);

  useGsap(root, ({ reduced }) => {
    if (reduced) return;
    const q = gsap.utils.selector(root);
    gsap.from(q(".cups-title .ln > span"), { yPercent: 110, duration: 0.9, stagger: 0.1, ease: "power4.out", scrollTrigger: { trigger: root.current, start: "top 70%" } });
    gsap.from(q(".cups-stage"), { y: 80, opacity: 0, duration: 1.1, scrollTrigger: { trigger: root.current, start: "top 55%" } });
  });

  return (
    <section
      id="cups"
      ref={root}
      className="cups"
      aria-labelledby="cups-title"
      style={{ ["--cup-tint" as string]: d.body }}
      onKeyDown={(e) => {
        if ((e.target as HTMLElement).closest(".charm-ui")) return;
        if (e.key === "ArrowRight") { e.preventDefault(); go(1); }
        if (e.key === "ArrowLeft") { e.preventDefault(); go(-1); }
      }}
    >
      <div className="grain" aria-hidden />
      <header className="cups-head">
        <h2 id="cups-title" className="cups-title">
          <span className="ln"><span>Which Y</span></span>
          <span className="ln"><span>are you?</span></span>
        </h2>
        <p className="cups-sub serif-i">A little personality in every cup.</p>
        <p className="cups-concept">Eight concept designs proposed for a collectible cup series.</p>
      </header>

      <div className="cups-stage" ref={stage}>
        <div className="cups-tint" aria-hidden />
        {use3D ? (
          near ? <CupCarousel3D designs={cupDesigns} index={index} onIndex={onIndex} /> : <div className="cups-loading"><YCup design={cupDesigns[index]} /></div>
        ) : (
          <CssCarousel index={index} onIndex={onIndex} />
        )}
        <p className="cups-drag serif-i" aria-hidden>{use3D ? "drag to spin the collection" : "swipe through the collection"}</p>
      </div>

      <div className="cups-info">
        <div className="cups-meta" aria-live="polite">
          <p className="cups-name">{d.name}</p>
          <p className="cups-persona">{d.persona}</p>
        </div>
        <div className="cups-nav">
          <button type="button" className="round-btn" onClick={() => go(-1)} aria-label="Previous cup"><ChevronLeft aria-hidden /></button>
          <div className="cups-dots" role="tablist" aria-label="Cup designs">
            {cupDesigns.map((c, i) => (
              <button
                key={c.id}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={c.name}
                className={cx("cups-dot", i === index && "is-on")}
                style={{ background: c.body }}
                onClick={() => setIndex(i)}
              />
            ))}
          </div>
          <button type="button" className="round-btn" onClick={() => go(1)} aria-label="Next cup"><ChevronRight aria-hidden /></button>
        </div>
      </div>

      <div className="cups-charm-block">
        <div className="cups-charm-copy">
          <h3 className="charm-title">Every charm has a question on the back.</h3>
          <p>Turn it over, ask the table, and see where the conversation goes.</p>
          <figure className="charm-real">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={media.cupsCharms.src} alt={media.cupsCharms.alt} width={media.cupsCharms.w} height={media.cupsCharms.h} loading="lazy" />
            <figcaption>The real ones, in the wild.</figcaption>
          </figure>
        </div>
        <ConversationCharm color={d.charm === d.body ? "#FF571B" : d.charm} />
      </div>
    </section>
  );
}
