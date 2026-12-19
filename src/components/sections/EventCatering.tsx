"use client";
import { useRef } from "react";
import { AnimatedButton } from "@/components/ui/AnimatedButton";
import { LoopVideo } from "@/components/ui/LoopVideo";
import { Sparkle } from "@/components/art/Checker";
import { useUI } from "@/components/ui/UIProvider";
import { useGsap } from "@/hooks/useScrollAnimation";
import { gsap } from "@/lib/animation";
import { cateringPromises, eventTypes } from "@/content/events";
import { media } from "@/content/media";

export function EventCatering() {
  const root = useRef<HTMLElement>(null);
  const { openInquiry } = useUI();

  useGsap(root, ({ reduced }) => {
    if (reduced) return;
    const s = gsap.utils.selector(root);
    // Elegant and restrained: the film opens through an arch, the serif settles slowly.
    const tl = gsap.timeline({ scrollTrigger: { trigger: s(".cater2-grid")[0], start: "top 72%" } });
    tl.fromTo(s(".cater2-arch"), { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.3, ease: "power4.inOut", clearProps: "clipPath" })
      .from(s(".cater2-arch video"), { scale: 1.2, duration: 1.8, ease: "power3.out" }, 0)
      .from(s(".cater2-kicker"), { opacity: 0, y: 12, duration: 0.7, ease: "power2.out" }, 0.2)
      .from(s(".cater2-title .ln > span"), { yPercent: 105, duration: 1.2, stagger: 0.14, ease: "power3.out" }, 0.3)
      .from(s(".cater2-lines p, .cater2-cta"), { opacity: 0, y: 14, duration: 0.7, stagger: 0.09, ease: "power2.out" }, 0.8)
      .from(s(".cater2-pol"), { y: 60, rotate: (i: number) => (i ? 14 : -14), opacity: 0, duration: 1, stagger: 0.12, ease: "power3.out" }, 0.6);
    gsap.from(s(".promise2"), { opacity: 0, y: 30, duration: 0.8, stagger: 0.1, ease: "power2.out", scrollTrigger: { trigger: s(".cater2-promises")[0], start: "top 88%" } });
  });

  return (
    <section id="catering" ref={root} className="cater2" aria-labelledby="cater-title">
      <div className="cater2-grid">
        <div className="cater2-copy">
          <p className="cater2-kicker serif-i">Weddings, mehendis and every celebration in between</p>
          <h2 id="cater-title" className="cater2-title">
            <span className="ln"><span>Bring Y to</span></span>
            <span className="ln"><span className="serif-i">your big day.</span></span>
          </h2>
          <div className="cater2-lines">
            <p>Your favourite people.</p>
            <p>Your favourite drinks.</p>
            <p className="serif-i">A little Y at your celebration.</p>
          </div>
          <AnimatedButton variant="solid" className="cater2-cta" onClick={openInquiry}>Plan your event</AnimatedButton>
        </div>

        <div className="cater2-visual">
          <div className="cater2-arch">
            <LoopVideo className="cater2-video" src={media.weddingCart.src} poster={media.weddingCart.poster} label={media.weddingCart.alt} />
          </div>
          <figure className="cater2-pol p1">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={media.cartMenu.src} alt={media.cartMenu.alt} width={media.cartMenu.w} height={media.cartMenu.h} loading="lazy" />
          </figure>
          <figure className="cater2-pol p2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={media.cartGuest.src} alt={media.cartGuest.alt} width={media.cartGuest.w} height={media.cartGuest.h} loading="lazy" />
          </figure>
          <Sparkle className="cater2-spark" />
          <p className="cater2-credit">Y&apos;s coffee station at a real wedding, from @yxguiltfree</p>
        </div>
      </div>

      <ul className="cater2-promises">
        {cateringPromises.map((p) => (
          <li key={p.title} className="promise2">
            <h3>{p.title}</h3>
            <p>{p.body}</p>
          </li>
        ))}
      </ul>
      <p className="cater2-occasions" aria-label="Occasions">
        {eventTypes.filter((e) => e !== "Other").map((e) => (
          <span key={e}>{e}</span>
        ))}
      </p>
    </section>
  );
}
