"use client";
import { useRef } from "react";
import { MapPin } from "lucide-react";
import { brand } from "@/content/brand";
import { AnimatedButton } from "@/components/ui/AnimatedButton";
import { useUI } from "@/components/ui/UIProvider";
import { Sparkle } from "@/components/art/Checker";
import { media } from "@/content/media";
import { useGsap } from "@/hooks/useScrollAnimation";
import { gsap } from "@/lib/animation";

export function VisitSection() {
  const root = useRef<HTMLElement>(null);
  const { openInquiry } = useUI();
  const L = brand.location;
  useGsap(root, ({ reduced }) => {
    if (reduced) return;
    const q = gsap.utils.selector(root);
    const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top 65%" } });
    tl.from(q(".visit-title .ln > span"), { yPercent: 110, duration: 0.9, stagger: 0.1, ease: "power4.out" })
      .from(q(".visit-mascot"), { y: 80, rotate: -8, opacity: 0, duration: 1.1, ease: "back.out(1.4)" }, 0.1)
      .from(q(".visit-spark"), { scale: 0, rotate: -90, duration: 0.6, stagger: 0.1, ease: "back.out(2)" }, 0.6)
      .from(q(".visit-info > *"), { y: 20, opacity: 0, stagger: 0.08, duration: 0.6 }, 0.4);
  });
  return (
    <section id="visit" ref={root} className="visit" aria-labelledby="visit-title">
      <div className="visit-art">
        <figure className="visit-mascot">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={media.mascot.src} alt={media.mascot.alt} width={media.mascot.w} height={media.mascot.h} loading="lazy" />
        </figure>
        <Sparkle className="visit-spark v1" />
        <Sparkle className="visit-spark v2" color="#FF3E9A" />
        <p className="visit-tag serif-i">by the creek, under the Y</p>
      </div>
      <div className="visit-copy">
        <h2 id="visit-title" className="visit-title">
          <span className="ln"><span>See you</span></span>
          <span className="ln"><span>at Y.</span></span>
        </h2>
        <div className="visit-info">
          <address className="visit-address">
            <MapPin size={22} aria-hidden />
            <span>
              {L.venue}
              <br />
              {L.area}
              <br />
              {L.city}, {L.country}
            </span>
          </address>
          {brand.hours && (
            <ul className="visit-hours">
              {brand.hours.map((h) => (
                <li key={h.days}><span>{h.days}</span> <span>{h.time}</span></li>
              ))}
            </ul>
          )}
          {brand.phone && <a className="visit-line" href={`tel:${brand.phone}`}>{brand.phone}</a>}
          <div className="visit-ctas">
            <AnimatedButton variant="solid" href={L.mapsUrl} external>Get directions</AnimatedButton>
            <AnimatedButton variant="dark" href={brand.social.instagram} external>{brand.social.instagramHandle}</AnimatedButton>
          </div>
          <button type="button" className="text-link" onClick={openInquiry}>Planning an event? Start an inquiry</button>
        </div>
      </div>
    </section>
  );
}
