import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

export const EASE_EDITORIAL = 'power3.out';
export const EASE_SMOOTH = 'power2.out';
export const EASE_SCRUB = 'none';

/** Shared snappy reveal trigger so sections never flash blank white */
export const REVEAL_START = 'top bottom+=80';

export function prefersReducedMotion() {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export { gsap, ScrollTrigger };
