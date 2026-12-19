"use client";
import { useEffect, useState } from "react";
import { Menu as MenuIcon } from "lucide-react";
import { brand, nav } from "@/content/brand";
import { Wordmark } from "./Wordmark";
import { MobileNavigation } from "./MobileNavigation";
import { InstagramIcon } from "@/components/ui/Instagram";
import { useUI } from "@/components/ui/UIProvider";
import { cx } from "@/lib/utilities";

export function Header() {
  const [compact, setCompact] = useState(false);
  const [active, setActive] = useState<string>("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const { openMenu } = useUI();

  useEffect(() => {
    const onScroll = () => setCompact(window.scrollY > window.innerHeight * 0.55);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = [...nav.map((n) => n.href.slice(1)), "visit"];
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <header className={cx("site-header", compact && "is-compact")}>
        <a href="#top" className="header-brand" aria-label="Y × GuiltFree, back to top">
          <Wordmark />
        </a>
        <nav className="header-nav" aria-label="Primary">
          <ul>
            {nav.map((n) => (
              <li key={n.href}>
                <a href={n.href} className={cx("nav-link", active === n.href.slice(1) && "is-active")} aria-current={active === n.href.slice(1) ? "true" : undefined}>
                  <span className="nav-roll" data-text={n.label}>{n.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="header-actions">
          <button type="button" className="header-quickmenu" onClick={() => openMenu()}>
            Menu
          </button>
          <a href="#visit" className={cx("header-visit", active === "visit" && "is-active")}>
            Visit Y
          </a>
          <a href={brand.social.instagram} target="_blank" rel="noopener noreferrer" className="header-ig" aria-label="Y × GuiltFree on Instagram (opens in a new tab)">
            <InstagramIcon />
          </a>
          <button type="button" className="header-burger" aria-label="Open navigation" aria-expanded={mobileOpen} aria-controls="mobile-nav" onClick={() => setMobileOpen(true)}>
            <MenuIcon size={24} aria-hidden />
          </button>
        </div>
      </header>
      <MobileNavigation open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
