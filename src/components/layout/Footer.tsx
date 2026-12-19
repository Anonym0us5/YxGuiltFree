"use client";
import { ArrowUp } from "lucide-react";
import { brand, nav } from "@/content/brand";
import { CharmShape } from "@/components/art/YMark";
import { CheckerWave, Sparkle } from "@/components/art/Checker";

export function Footer() {
  const toTop = () => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
    document.querySelector<HTMLElement>(".header-brand")?.focus({ preventScroll: true });
  };
  const strip = ["Good coffee", "Great company", "Strawberry matcha", "Zaki's Baingan Fries", "Eight cups", "One question", "Y not?"];
  return (
    <footer className="footer">
      <CheckerWave className="footer-checker" uid="footer" />
      <div className="footer-strip" aria-hidden>
        <div className="footer-strip-inner">
          {[0, 1].map((k) => (
            <span key={k} className="footer-strip-run">
              {strip.map((t) => (
                <span key={t} className="footer-strip-item">{t}<Sparkle className="footer-strip-star" /></span>
              ))}
            </span>
          ))}
        </div>
      </div>
      <div className="footer-main">
        <p className="footer-big" aria-label="Y NOT?">
          <span>Y</span>
          <span className="footer-big-charm" aria-hidden>
            <svg viewBox="-30 0 60 130">
              <CharmShape color="#FF3E9A" edge="#160F0C" uid="footer" cord={50} />
            </svg>
          </span>
          <span>NOT?</span>
        </p>
        <nav className="footer-nav" aria-label="Footer">
          <ul>
            {nav.map((n) => (
              <li key={n.href}><a href={n.href}>{n.label}</a></li>
            ))}
            <li><a href="#visit">Visit</a></li>
            <li><a href={brand.social.instagram} target="_blank" rel="noopener noreferrer">Instagram<span className="sr-only"> (opens in a new tab)</span></a></li>
          </ul>
        </nav>
        <button type="button" className="footer-top" onClick={toTop}>
          <span>Back to top</span>
          <ArrowUp size={20} aria-hidden />
        </button>
      </div>
      <div className="footer-base">
        <p>{brand.concept.footerNote}</p>
        <p>{brand.location.venue}, {brand.location.area}, {brand.location.city}</p>
        {brand.concept.creatorCredit && <p>{brand.concept.creatorCredit}</p>}
      </div>
    </footer>
  );
}
