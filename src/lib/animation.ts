"use client";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
  gsap.defaults({ ease: "power3.out", duration: 0.7 });
}

export const timing = {
  micro: 0.2,
  reveal: 0.6,
  product: 0.8,
  scene: 1.1,
  stagger: 0.07,
};

export { gsap, ScrollTrigger };
