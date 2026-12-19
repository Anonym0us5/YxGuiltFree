"use client";
import { useRef, useState } from "react";
import { gallery } from "@/content/gallery";
import { brand } from "@/content/brand";
import { AnimatedButton } from "@/components/ui/AnimatedButton";
import { GalleryLightbox } from "@/components/ui/GalleryLightbox";
import { useGsap } from "@/hooks/useScrollAnimation";
import { gsap } from "@/lib/animation";

export function GalleryFrame({ i, eager }: { i: number; eager?: boolean }) {
  const g = gallery[i].image;
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={g.src} alt={g.alt} width={g.w} height={g.h} loading={eager ? "eager" : "lazy"} />;
}

export function LifestyleGallery() {
  const root = useRef<HTMLElement>(null);
  const [open, setOpen] = useState<number | null>(null);
  useGsap(root, ({ reduced }) => {
    if (reduced) return;
    const s = gsap.utils.selector(root);
    gsap.from(s(".life2-title .ch"), { yPercent: 110, duration: 0.8, stagger: 0.05, ease: "back.out(1.6)", scrollTrigger: { trigger: root.current, start: "top 75%" } });
    gsap.utils.toArray<HTMLElement>(s(".life2-item")).forEach((el, i) => {
      gsap.from(el, { clipPath: "inset(100% 0% 0% 0%)", duration: 1, clearProps: "clipPath", ease: "power4.inOut", delay: (i % 4) * 0.08, scrollTrigger: { trigger: el, start: "top 90%" } });
    });
  });

  return (
    <section id="gallery" ref={root} className="life2" aria-labelledby="life-title">
      <div className="life2-head">
        <h2 id="life-title" className="life2-title" aria-label="Life at Y.">
          {"Life at Y.".split("").map((c, i) => (
            <span key={i} className="ch" aria-hidden>{c === " " ? "\u00a0" : c}</span>
          ))}
        </h2>
        <AnimatedButton variant="dark" href={brand.social.instagram} external>{`Follow ${brand.social.instagramHandle}`}</AnimatedButton>
      </div>
      <ul className="life2-grid">
        {gallery.map((g, i) => (
          <li key={g.id} className={`life2-item size-${g.size}`}>
            <button type="button" className="life2-btn" onClick={() => setOpen(i)} aria-label={`Open “${g.title}”: ${g.image.alt}`}>
              <span className="life2-img"><GalleryFrame i={i} /></span>
              <span className="life2-cap">{g.title}</span>
            </button>
          </li>
        ))}
      </ul>
      <GalleryLightbox index={open} onClose={() => setOpen(null)} onIndex={setOpen} />
    </section>
  );
}
