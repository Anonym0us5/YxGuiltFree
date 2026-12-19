"use client";
import { useEffect, useRef } from "react";
import { inertOutside, lockScroll, trapFocus } from "@/lib/utilities";

/** Scroll lock, focus trap, Escape to close and focus restoration for overlays. */
export function useModal<T extends HTMLElement>(open: boolean, onClose: () => void) {
  const ref = useRef<T>(null);
  const closeRef = useRef(onClose);
  closeRef.current = onClose;
  useEffect(() => {
    if (!open || !ref.current) return;
    const opener = document.activeElement as HTMLElement | null;
    const unlock = lockScroll();
    const untrap = trapFocus(ref.current);
    const uninert = inertOutside(ref.current);
    const first = ref.current.querySelector<HTMLElement>("[data-autofocus]") ?? ref.current.querySelector<HTMLElement>("button, a, input");
    requestAnimationFrame(() => first?.focus());
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        closeRef.current();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      untrap();
      uninert();
      unlock();
      window.removeEventListener("keydown", onKey);
      opener?.focus?.({ preventScroll: true });
    };
  }, [open]);
  return ref;
}
