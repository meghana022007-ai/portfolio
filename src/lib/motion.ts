/**
 * Centralized Phase 08 motion design system.
 * Separation of concerns:
 * - GSAP + ScrollTrigger: cinematic timelines, section reveals, scrubbing, horizontal pin
 * - Lenis: single smooth scroll instance & back-to-top / anchor navigation
 * - Framer Motion: interactive component states (tabs, accordions, modals)
 * - CSS: lightweight hover, underline, focus, colour & icon transitions
 */

export const MOTION_DURATION = {
  /** 120–250ms: hover states, focus rings, micro icon shifts */
  micro: 0.18,
  /** 200–400ms: tabs, accordions, modals, state swaps */
  component: 0.28,
  /** 400–800ms: editorial section & typography reveals */
  editorial: 0.64,
  /** 800–1500ms: hero opening & major cinematic settles */
  cinematic: 0.92,
} as const;

export const MOTION_STAGGER = {
  tight: 0.045,
  base: 0.08,
  relaxed: 0.11,
} as const;

export const MOTION_DISTANCE = {
  subtle: 10,
  base: 18,
  editorial: 24,
} as const;

export const GSAP_EASE = {
  out: "power3.out",
  mask: "power4.out",
  in: "power2.in",
  scrub: "none",
} as const;

export const SCROLL_TRIGGER_DEFAULTS = {
  start: "top 82%",
  once: true,
} as const;

export const CINEMATIC_EASE = [0.22, 1, 0.36, 1] as const;

export const SNAP_SPRING = {
  type: "spring" as const,
  stiffness: 360,
  damping: 32,
  mass: 0.8,
};

export const REVEAL_VIEWPORT = {
  once: true,
  amount: "some" as const,
};

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function isTouchDevice(): boolean {
  if (typeof window === "undefined") return false;
  return (
    window.matchMedia("(pointer: coarse)").matches ||
    window.matchMedia("(hover: none)").matches
  );
}
