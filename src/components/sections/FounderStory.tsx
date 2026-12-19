"use client";
import { useRef } from "react";
import { YMark } from "@/components/art/YMark";
import { Sparkle } from "@/components/art/Checker";
import { useGsap } from "@/hooks/useScrollAnimation";
import { gsap } from "@/lib/animation";
import { brand } from "@/content/brand";
import { media } from "@/content/media";

/** Founder portrait (supplied by the brand's Instagram) beside proposed brand copy. No invented quotes. */
export function FounderStory() {
  const root = useRef<HTMLElement>(null);
  useGsap(root, ({ reduced }) => {
    if (reduced) return;
    const q = gsap.utils.selector(root);
    // Quiet and editorial: slow reveals, no bounce.
    const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top 65%", once: true }, defaults: { ease: "power3.out" } });
    tl.fromTo(q(".s2-portrait"), { clipPath: "inset(100% 0 0 0)" }, { clipPath: "inset(0% 0 0 0)", duration: 1.2, ease: "power3.inOut", clearProps: "clipPath" })
      .from(q(".s2-portrait img"), { scale: 1.15, duration: 1.8, ease: "power2.out", clearProps: "scale" }, 0)
      .from(q(".s2-y"), { scale: 0.7, rotate: -14, opacity: 0, duration: 1.3 }, 0.1)
      .from(q(".s2-name, .s2-spark"), { y: 18, opacity: 0, duration: 0.7, stagger: 0.1 }, 0.8)
      .from(q(".s2-title .ln > span"), { yPercent: 110, duration: 1.05, stagger: 0.14 }, 0.2)
      .from(q(".s2-founder, .s2-body > *"), { y: 16, opacity: 0, duration: 0.85, stagger: 0.1 }, 0.55);
  });
  return (
    <section id="story" ref={root} className="story2" aria-labelledby="story-title">
      <div className="s2-visual">
        <div className="s2-y" aria-hidden>
          <YMark color="#FF5A0A" />
        </div>
        <figure className="s2-portrait">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={media.founder.src} alt={media.founder.alt} width={media.founder.w} height={media.founder.h} loading="lazy" decoding="async" />
        </figure>
        <p className="s2-name" aria-hidden>
          <span className="serif-i">{brand.founder}</span>
          <span className="s2-name-k">founder</span>
        </p>
        <Sparkle className="s2-spark" color="#FF3E9A" />
      </div>

      <div className="s2-copy">
        <h2 id="story-title" className="s2-title">
          <span className="ln"><span>It all started</span></span>
          <span className="ln"><span className="serif-i">with a Y.</span></span>
        </h2>
        <p className="s2-founder">Founded by {brand.founder}</p>
        <div className="s2-body">
          <p className="s2-lead">Y × GuiltFree brings together good food, coffee and the conversations that happen in between.</p>
          <p>
            Eight cups, a charm on every one, live music, a mahjong set, a very orange room at Creek Walk. Every detail is there to
            give you a reason to stay a little longer.
          </p>
          <p className="s2-sign serif-i">The answer to most questions here is the same. Y not?</p>
        </div>
      </div>
    </section>
  );
}
