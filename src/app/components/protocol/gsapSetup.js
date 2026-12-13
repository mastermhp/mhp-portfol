/**
 * GSAP + ScrollTrigger registration (M1 foundation).
 * Safe to import from client components only.
 * Timeline / camera choreography lands in M2 via ScrollDirector.
 */

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let registered = false;

export function ensureGsapPlugins() {
  if (typeof window === "undefined") return { gsap, ScrollTrigger };

  if (!registered) {
    gsap.registerPlugin(ScrollTrigger);
    registered = true;
  }

  return { gsap, ScrollTrigger };
}

export { gsap, ScrollTrigger };
