"use client";
import { useRef } from "react";
import { AnimatedButton } from "@/components/ui/AnimatedButton";
import { useUI } from "@/components/ui/UIProvider";
import { Sparkle } from "@/components/art/Checker";
import { media } from "@/content/media";
import { useGsap } from "@/hooks/useScrollAnimation";
import { gsap } from "@/lib/animation";

const main = media.friesMain;
const top = media.friesTop;

export function SignatureFood() {
  const root = useRef<HTMLElement>(null);
  const { openMenu } = useUI();

  // Entrance only: no pinning or scrubbing, so the section never holds the scroll.
  useGsap(root, ({ reduced }) => {
    if (reduced) return;
    const q = gsap.utils.selector(root);
    const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top 68%", once: true }, defaults: { ease: "power3.out" } });
    tl.from(q(".f2-title .ln > span"), { yPercent: 110, duration: 0.85, stagger: 0.12, ease: "power4.out" })
      .fromTo(q(".f2-print"), { clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0% 0)", duration: 1.1, ease: "power3.inOut", clearProps: "clipPath" }, 0.1)
      .from(q(".f2-print img"), { scale: 1.18, duration: 1.6, ease: "power2.out", clearProps: "scale" }, 0.1)
      .from(q(".f2-detail"), { y: 80, rotate: 14, opacity: 0, duration: 0.9, ease: "back.out(1.4)" }, 0.75)
      .from(q(".f2-tag, .f2-spark"), { scale: 0, opacity: 0, duration: 0.5, stagger: 0.08, ease: "back.out(2)" }, 1.1)
      .from(q(".f2-aside > *"), { y: 22, opacity: 0, duration: 0.6, stagger: 0.07 }, 0.4);
  });

  return (
    <section id="bites" ref={root} className="food2" aria-labelledby="food-title">
      <p className="f2-word" aria-hidden>FRIES</p>

      <div className="f2-copy">
        <h2 id="food-title" className="f2-title">
          <span className="ln"><span>Came for the coffee.</span></span>
          <span className="ln"><span className="serif-i">Stayed for the fries.</span></span>
        </h2>
        <div className="f2-aside">
          <p className="f2-name">Zaki&apos;s Baingan Fries</p>
          <p className="f2-desc">The bite people come back for. Order a tray for the table, then order another.</p>
          <AnimatedButton variant="cream" onClick={() => openMenu("bites")}>Explore our bites</AnimatedButton>
        </div>
      </div>

      <div className="f2-stage">
        <figure className="f2-print">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={main.src} alt={main.alt} width={main.w} height={main.h} loading="lazy" decoding="async" />
        </figure>
        <figure className="f2-detail">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={top.src} alt={top.alt} width={top.w} height={top.h} loading="lazy" decoding="async" />
          <figcaption className="serif-i">that crunch</figcaption>
        </figure>
        <span className="f2-tag serif-i" aria-hidden>golden, crisp,<br />gone in minutes</span>
        <Sparkle className="f2-spark f2-spark-1" color="#FFD23F" />
        <Sparkle className="f2-spark f2-spark-2" color="#FF3E9A" />
      </div>

      <p className="f2-credit">
        Representative photos of eggplant fries, not Y&apos;s own serving. Photos:{" "}
        <a href={main.credit.url} target="_blank" rel="noopener noreferrer">{main.credit.author}</a> and{" "}
        <a href={top.credit.url} target="_blank" rel="noopener noreferrer">{top.credit.author}</a> on Flickr,{" "}
        <a href={main.credit.licenseUrl} target="_blank" rel="noopener noreferrer">{main.credit.license}</a>.
      </p>
    </section>
  );
}
