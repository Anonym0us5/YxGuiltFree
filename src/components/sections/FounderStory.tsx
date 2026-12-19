"use client";
import { useRef } from "react";
import { YCup } from "@/components/art/YCup";
import { YMark } from "@/components/art/YMark";
import { useGsap } from "@/hooks/useScrollAnimation";
import { gsap } from "@/lib/animation";
import { brand } from "@/content/brand";
import { cupDesigns } from "@/content/cupDesigns";

/** Typography-led: no approved founder photograph was supplied, so none is shown. */
export function FounderStory() {
  const root = useRef<HTMLElement>(null);
  useGsap(root, ({ reduced }) => {
    if (reduced) return;
    const q = gsap.utils.selector(root);
    const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top 65%" } });
    tl.from(q(".story-title .ln > span"), { yPercent: 110, duration: 1.1, stagger: 0.14, ease: "power3.out" })
      .from(q(".story-y"), { scale: 0.6, opacity: 0, rotate: -20, duration: 1.2, ease: "power3.out" }, 0.1)
      .from(q(".story-founder > *"), { opacity: 0, x: 30, duration: 1, stagger: 0.1, ease: "power3.out" }, 0.35)
      .from(q(".story-body > *"), { opacity: 0, y: 14, duration: 0.9, stagger: 0.12, ease: "power2.out" }, 0.5)
      .from(q(".story-cup"), { y: 80, opacity: 0, rotate: 10, duration: 1.2, ease: "power3.out" }, 0.4);
  });
  return (
    <section id="story" ref={root} className="story" aria-labelledby="story-title">
      <div className="story-y" aria-hidden>
        <YMark color="#FF571B" />
      </div>
      <h2 id="story-title" className="story-title">
        <span className="ln"><span>It all started</span></span>
        <span className="ln"><span className="serif-i">with a Y.</span></span>
      </h2>
      <p className="story-founder">
        <span className="story-founder-k">Founded by</span>
        <span className="story-founder-n serif-i">{brand.founder}</span>
      </p>
      <div className="story-body">
        <p className="story-lead">
          Y × GuiltFree brings together good food, coffee and the conversations that happen in between.
        </p>
        <p>
          Eight cups, a charm on every one, live music, a mahjong set, a very orange room at Creek Walk. Every detail is there to
          give you a reason to stay a little longer.
        </p>
        <p className="story-sign serif-i">
          The answer to most questions here is the same. <span className="story-sign-y">Y not?</span>
        </p>
      </div>
      <div className="story-cups" aria-hidden>
        <YCup design={cupDesigns[3]} className="story-cup c1" />
        <YCup design={cupDesigns[0]} className="story-cup c2" />
      </div>
    </section>
  );
}
