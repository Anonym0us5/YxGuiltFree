"use client";
import { createContext, useCallback, useContext, useState, type ReactNode } from "react";
import type { Category } from "@/content/products";
import { MenuOverlay } from "./MenuOverlay";
import { EventInquiry } from "./EventInquiry";

interface UI {
  openMenu: (category?: Category) => void;
  openInquiry: () => void;
}
const Ctx = createContext<UI>({ openMenu: () => {}, openInquiry: () => {} });
export const useUI = () => useContext(Ctx);

export function UIProvider({ children }: { children: ReactNode }) {
  const [menu, setMenu] = useState<{ open: boolean; category?: Category }>({ open: false });
  const [inquiry, setInquiry] = useState(false);
  const openMenu = useCallback((category?: Category) => setMenu({ open: true, category }), []);
  const openInquiry = useCallback(() => setInquiry(true), []);
  return (
    <Ctx.Provider value={{ openMenu, openInquiry }}>
      {children}
      <MenuOverlay open={menu.open} initialCategory={menu.category} onClose={() => setMenu({ open: false })} />
      <EventInquiry open={inquiry} onClose={() => setInquiry(false)} />
    </Ctx.Provider>
  );
}
