"use client";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { gallery } from "@/content/gallery";
import { useModal } from "@/hooks/useModal";
import { GalleryFrame } from "@/components/sections/LifestyleGallery";
import { cx } from "@/lib/utilities";

export function GalleryLightbox({ index, onClose, onIndex }: { index: number | null; onClose: () => void; onIndex: (i: number) => void }) {
  const open = index !== null;
  const ref = useModal<HTMLDivElement>(open, onClose);
  const sx = useRef(0);
  const n = gallery.length;
  const go = (d: number) => index !== null && onIndex((index + d + n) % n);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const g = index !== null ? gallery[index] : null;
  if (!mounted) return null;
  return createPortal(
    <div ref={ref} className={cx("overlay lightbox", open && "is-open")} role="dialog" aria-modal="true" aria-label={g ? g.title : "Gallery"} hidden={!open}
      onPointerDown={(e) => { sx.current = e.clientX; }}
      onPointerUp={(e) => { const dx = e.clientX - sx.current; if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1); }}
    >
      <button type="button" className="icon-btn icon-btn-light lightbox-close" onClick={onClose} aria-label="Close gallery" data-autofocus><X size={26} aria-hidden /></button>
      {g && index !== null && (
        <figure className="lightbox-fig" key={g.id}>
          <div className="lightbox-img"><GalleryFrame i={index} eager /></div>
          <figcaption>
            <span className="serif-i">{g.title}</span>
            <span className="lightbox-count">{index + 1} of {n}</span>
          </figcaption>
        </figure>
      )}
      <button type="button" className="round-btn round-btn-light lightbox-prev" onClick={() => go(-1)} aria-label="Previous image"><ChevronLeft aria-hidden /></button>
      <button type="button" className="round-btn round-btn-light lightbox-next" onClick={() => go(1)} aria-label="Next image"><ChevronRight aria-hidden /></button>
    </div>,
    document.body
  );
}
