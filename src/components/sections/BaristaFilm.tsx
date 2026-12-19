"use client";
import { useRef } from "react";
import { LoopVideo } from "@/components/ui/LoopVideo";
import { useGsap } from "@/hooks/useScrollAnimation";
import { gsap } from "@/lib/animation";
import { media } from "@/content/media";

/** A breath between the drinks and the food: real footage from behind the bar. */
export function BaristaFilm() {
  const root = useRef<HTMLElement>(null);
  useGsap(root, ({ reduced, desktop }) => {
    if (reduced) return;
    const s = gsap.utils.selector(root);
    // The frame opens from a pill into the full film as it arrives
    gsap.fromTo(s(".film-frame"), { clipPath: desktop ? "inset(8% 18% 8% 18% round 400px)" : "inset(4% 6% 4% 6% round 200px)" }, {
      clipPath: "inset(0% 0% 0% 0% round 28px)", ease: "none",
      scrollTrigger: { trigger: root.current, start: "top 90%", end: "top 25%", scrub: 0.6 },
    });
    gsap.from(s(".film-title .ln > span"), { yPercent: 110, duration: 0.9, stagger: 0.1, ease: "power4.out", scrollTrigger: { trigger: s(".film-frame")[0], start: "top 55%" } });
  });
  return (
    <section ref={root} className="film" aria-labelledby="film-title">
      <div className="film-frame">
        <LoopVideo className="film-video" src={media.pourOver.src} webm={media.pourOver.webm} poster={media.pourOver.poster} label={media.pourOver.alt} />
        <div className="film-shade" aria-hidden />
        <h2 id="film-title" className="film-title">
          <span className="ln"><span>Slow pours.</span></span>
          <span className="ln"><span className="serif-i">Fast friends.</span></span>
        </h2>
        <p className="film-credit">Behind the bar, from @yxguiltfree</p>
      </div>
    </section>
  );
}
