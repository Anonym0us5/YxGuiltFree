"use client";
import { useRef } from "react";
import { LoopVideo } from "@/components/ui/LoopVideo";
import { Sparkle } from "@/components/art/Checker";
import { useGsap } from "@/hooks/useScrollAnimation";
import { gsap } from "@/lib/animation";
import { media } from "@/content/media";

/**
 * Downstairs at Y. Every fact here comes from the brand's own wall signage
 * (games, arcade, PlayStation, pool, karaoke) and its published footage.
 */
const THINGS = ["Games", "Arcade", "PlayStation", "Pool", "Karaoke"];

export function CafeExperience() {
  const root = useRef<HTMLElement>(null);
  useGsap(root, ({ reduced }) => {
    if (reduced) return;
    const s = gsap.utils.selector(root);
    const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top 68%" } });
    tl.from(s(".cafe2-title .ln > span"), { yPercent: 110, duration: 0.9, stagger: 0.1, ease: "power4.out" })
      .from(s(".cafe2-things li"), { y: 30, rotate: (i: number) => (i % 2 ? 8 : -8), opacity: 0, duration: 0.6, stagger: 0.06, ease: "back.out(2)" }, 0.3)
      .from(s(".cafe2-copy"), { y: 20, opacity: 0, duration: 0.6 }, 0.45);
    gsap.utils.toArray<HTMLElement>(s(".c2-card")).forEach((el, i) => {
      gsap.from(el, {
        y: 80, rotate: Number(el.dataset.rot) * 2.5, opacity: 0, duration: 1, ease: "power3.out", delay: i * 0.08,
        scrollTrigger: { trigger: s(".cafe2-board")[0], start: "top 78%" },
      });
    });
  });

  return (
    <section id="experience" ref={root} className="cafe2" aria-labelledby="cafe-title">
      <div className="cafe2-head">
        <h2 id="cafe-title" className="cafe2-title">
          <span className="ln"><span>Good company</span></span>
          <span className="ln"><span>looks good on Y.</span></span>
        </h2>
        <div className="cafe2-side">
          <ul className="cafe2-things" aria-label="Downstairs at Y">
            {THINGS.map((t) => <li key={t}>{t}</li>)}
          </ul>
          <p className="cafe2-copy">
            Upstairs for coffee, downstairs for a rematch. Order something, grab the mic, keep it fair for the next
            game. The house rules say it best: <em className="serif-i">eat, play, sing, game, repeat.</em>
          </p>
        </div>
      </div>

      <div className="cafe2-board">
        <figure className="c2-card c2-video" data-rot="-2">
          <LoopVideo className="c2-media" src={media.karaoke.src} webm={media.karaoke.webm} poster={media.karaoke.poster} label={media.karaoke.alt} />
          <figcaption>mic nights</figcaption>
        </figure>
        <figure className="c2-card c2-sign" data-rot="3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="c2-media" src={media.houseRules.src} alt={media.houseRules.alt} width={media.houseRules.w} height={media.houseRules.h} loading="lazy" />
          <figcaption>the house rules, on the wall</figcaption>
        </figure>
        <figure className="c2-card c2-cups" data-rot="-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="c2-media" src={media.chocolate.src} alt={media.chocolate.alt} width={media.chocolate.w} height={media.chocolate.h} loading="lazy" />
          <figcaption>one more round</figcaption>
        </figure>
        <figure className="c2-card c2-sign2" data-rot="2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="c2-media" src={media.dearBoys.src} alt={media.dearBoys.alt} width={media.dearBoys.w} height={media.dearBoys.h} loading="lazy" />
          <figcaption>love, Y</figcaption>
        </figure>
        <Sparkle className="c2-spark k1" color="#FF3E9A" />
        <Sparkle className="c2-spark k2" />
      </div>
    </section>
  );
}
