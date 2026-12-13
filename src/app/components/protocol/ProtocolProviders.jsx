"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { ensureGsapPlugins } from "./gsapSetup";
import usePrefersReducedMotion from "./usePrefersReducedMotion";
import ScrollDirector from "./ScrollDirector";

/**
 * ProtocolProviders
 * -----------------
 * Scopes Lenis + GSAP ticker sync to the /protocol parallel experience.
 * Does not mount on the production homepage or legacy subpages.
 */
export default function ProtocolProviders({ children }) {
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return undefined;

    const { gsap, ScrollTrigger } = ensureGsapPlugins();

    const lenis = new Lenis({
      duration: 1.1,
      smoothWheel: true,
      // Touch keeps native feel — safer with existing mobile layouts
      syncTouch: false,
    });

    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, [prefersReducedMotion]);

  return <ScrollDirector>{children}</ScrollDirector>;
}
