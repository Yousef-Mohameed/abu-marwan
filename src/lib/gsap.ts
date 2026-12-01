"use client";

import { useEffect, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * Runs `setup` inside a scoped gsap.matchMedia.
 * - Selectors are scoped to `scope`
 * - Everything is cleaned up on unmount (safe with React strict mode)
 * - Animations are skipped when the user prefers reduced motion
 */
export function useScrollAnimation(
  scope: RefObject<HTMLElement | null>,
  setup: () => void
) {
  useEffect(() => {
    const mm = gsap.matchMedia(scope.current ?? undefined);
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      setup();
    });
    return () => mm.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}

export { gsap, ScrollTrigger };