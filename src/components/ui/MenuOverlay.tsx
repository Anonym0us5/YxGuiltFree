"use client";
import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { categories, menuProducts, formatPrice, type Category } from "@/content/products";
import { brand } from "@/content/brand";
import { useModal } from "@/hooks/useModal";
import { ProductArt } from "./ProductArt";
import { cx } from "@/lib/utilities";

export function MenuOverlay({ open, initialCategory, onClose }: { open: boolean; initialCategory?: Category; onClose: () => void }) {
  const ref = useModal<HTMLDivElement>(open, onClose);
  const [cat, setCat] = useState<Category | "all">("all");
  useEffect(() => {
    if (open) setCat(initialCategory ?? "all");
  }, [open, initialCategory]);
  const list = cat === "all" ? menuProducts : menuProducts.filter((p) => p.category === cat);
  const tabs = [{ id: "all" as const, label: "Everything" }, ...categories.filter((c) => menuProducts.some((p) => p.category === c.id))];

  const onTabKey = (e: React.KeyboardEvent, i: number) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const n = (i + (e.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length;
    setCat(tabs[n].id);
    (e.currentTarget.parentElement?.children[n] as HTMLElement | undefined)?.focus();
  };

  return (
    <div ref={ref} className={cx("overlay menu-ov", open && "is-open")} role="dialog" aria-modal="true" aria-labelledby="menu-ov-title" hidden={!open}>
      <div className="menu-ov-inner">
        <header className="menu-ov-head">
          <div>
            <h2 id="menu-ov-title" className="menu-ov-title">Menu highlights</h2>
            <p className="menu-ov-sub">A few favourites from the counter at {brand.location.venue}. The full menu is waiting in the café.</p>
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close menu" data-autofocus>
            <X size={26} aria-hidden />
          </button>
        </header>
        <div className="menu-ov-tabs" role="tablist" aria-label="Menu categories">
          {tabs.map((t, i) => (
            <button key={t.id} type="button" role="tab" aria-selected={cat === t.id} tabIndex={cat === t.id ? 0 : -1} className={cx("menu-tab", cat === t.id && "is-on")} onClick={() => setCat(t.id)} onKeyDown={(e) => onTabKey(e, i)}>
              {t.label}
            </button>
          ))}
        </div>
        <ul className="menu-ov-list" role="tabpanel" aria-label={cat === "all" ? "Everything" : cat}>
          {list.map((p) => {
            const price = formatPrice(p);
            return (
              <li key={p.id} className={`menu-item mi-${p.category}`}>
                <div className="menu-item-art"><ProductArt product={p} /></div>
                <div className="menu-item-text">
                  <p className="menu-item-cat">{categories.find((c) => c.id === p.category)?.label}</p>
                  <h3>{p.name}</h3>
                  <p>{p.shortDescription}</p>
                  {price && <p className="menu-item-price">{price}</p>}
                </div>
              </li>
            );
          })}
        </ul>
        <footer className="menu-ov-foot">
          <p>New drinks and specials appear on <a href={brand.social.instagram} target="_blank" rel="noopener noreferrer">{brand.social.instagramHandle}<span className="sr-only"> (opens in a new tab)</span></a> first.</p>
        </footer>
      </div>
    </div>
  );
}
