"use client";

import { useEffect } from "react";
import { ensureGsapPlugins } from "./gsapSetup";
import usePrefersReducedMotion from "./usePrefersReducedMotion";

/**
 * ScrollDirector (M1 stub)
 * --------------------
 * Owns future GSAP ScrollTrigger + camera beat registration for M2.
 * Mounted only under the parallel /protocol route — not on the live homepage.
 *
 * M2 will:
 * - create chapter timelines pinned to scroll progress
 * - drive R3F CameraRig via scrubbed values
 * - sync with Lenis through ProtocolProviders
 */
export default function ScrollDirector({ children }) {
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return undefined;

    const { ScrollTrigger } = ensureGsapPlugins();

    // Refresh after fonts/layout settle — prepares rail for M2 timelines.
    const raf = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });

    return () => {
      cancelAnimationFrame(raf);
      // Do not kill global triggers here until M2 owns named timelines.
    };
  }, [prefersReducedMotion]);

  return children ?? null;
}
