export const CINEMATIC_EASE = [0.22, 1, 0.36, 1] as const;

export const SNAP_SPRING = {
  type: "spring" as const,
  stiffness: 320,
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
