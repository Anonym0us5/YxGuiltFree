"use client";
import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { brand, nav } from "@/content/brand";
import { inertOutside, lockScroll, trapFocus, cx } from "@/lib/utilities";
import { YMark } from "@/components/art/YMark";

export function MobileNavigation({ open, onClose }: { open: boolean; onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const pending = useRef<string | null>(null);

  useEffect(() => {
    if (!open || !ref.current) return;
    const opener = document.activeElement as HTMLElement | null;
    const unlock = lockScroll();
    const untrap = trapFocus(ref.current);
    const uninert = inertOutside(ref.current);
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      untrap();
      uninert();
      unlock();
      window.removeEventListener("keydown", onKey);
      const target = pending.current;
      pending.current = null;
      if (target) document.querySelector(target)?.scrollIntoView({ behavior: "smooth" });
      else opener?.focus();
    };
  }, [open, onClose]);

  const go = (href: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    pending.current = href;
    onClose();
  };

  const links = [...nav, { label: "Visit Y", href: "#visit" }];
  return (
    <div id="mobile-nav" ref={ref} className={cx("mobile-nav", open && "is-open")} role="dialog" aria-modal="true" aria-label="Navigation" hidden={!open}>
      <div className="mobile-nav-top">
        <YMark className="mobile-nav-y" color="#FFF3DF" />
        <button ref={closeRef} type="button" className="icon-btn icon-btn-light" onClick={onClose} aria-label="Close navigation">
          <X size={26} aria-hidden />
        </button>
      </div>
      <ul className="mobile-nav-links">
        {links.map((n, i) => (
          <li key={n.href} style={{ ["--i" as string]: i }}>
            <a href={n.href} onClick={go(n.href)}>{n.label}</a>
          </li>
        ))}
      </ul>
      <div className="mobile-nav-foot">
        <p>{brand.location.venue}, {brand.location.area}, {brand.location.city}</p>
        <a href={brand.social.instagram} target="_blank" rel="noopener noreferrer">{brand.social.instagramHandle}</a>
      </div>
    </div>
  );
}
