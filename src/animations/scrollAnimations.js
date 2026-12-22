import {
  gsap,
  ScrollTrigger,
  EASE_EDITORIAL,
  EASE_SMOOTH,
  REVEAL_START,
  prefersReducedMotion,
} from './gsapConfig';

/**
 * Staggered split-line headline reveal (SplitText-style).
 */
export function animateSplitLines(targets, options = {}) {
  const {
    delay = 0,
    stagger = 0.04,
    duration = 0.48,
    yPercent = 40,
    scrollTrigger = null,
  } = options;

  if (prefersReducedMotion()) {
    return gsap.set(targets, { yPercent: 0, opacity: 1 });
  }

  return gsap.fromTo(
    targets,
    { yPercent, opacity: 0.2 },
    {
      yPercent: 0,
      opacity: 1,
      duration,
      delay,
      stagger,
      ease: EASE_EDITORIAL,
      scrollTrigger: scrollTrigger || undefined,
    }
  );
}

/**
 * Snappy clip-path media reveal (keeps imagery visible immediately while wiping cleanly).
 */
export function animateClipReveal(target, options = {}) {
  const {
    trigger = target,
    start = REVEAL_START,
    duration = 0.46,
    direction = 'up',
    scaleFrom = 1.045,
  } = options;

  const innerImg = target?.querySelector ? target.querySelector('img, video') : null;

  if (prefersReducedMotion()) {
    gsap.set(target, { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 });
    if (innerImg) gsap.set(innerImg, { scale: 1 });
    return null;
  }

  const fromClip =
    direction === 'left'
      ? 'inset(0% 14% 0% 0%)'
      : direction === 'right'
        ? 'inset(0% 0% 0% 14%)'
        : 'inset(14% 0% 0% 0%)';

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger,
      start,
      once: true,
      fastScrollEnd: true,
    },
  });

  tl.fromTo(
    target,
    { clipPath: fromClip },
    {
      clipPath: 'inset(0% 0% 0% 0%)',
      duration,
      ease: EASE_EDITORIAL,
    },
    0
  );

  if (innerImg) {
    tl.fromTo(
      innerImg,
      { scale: scaleFrom },
      {
        scale: 1,
        duration: duration * 1.1,
        ease: EASE_SMOOTH,
      },
      0
    );
  }

  return tl;
}

/**
 * Subtle scroll-linked parallax shift for decorative shapes or layered media.
 */
export function animateScrollParallax(target, options = {}) {
  if (prefersReducedMotion()) return null;

  const {
    trigger = target,
    y = -60,
    x = 0,
    rotation = 0,
    scale = null,
    start = 'top bottom',
    end = 'bottom top',
  } = options;

  const toVars = {
    y,
    x,
    rotation,
    ease: 'none',
    scrollTrigger: {
      trigger,
      start,
      end,
      scrub: 0.9,
    },
  };

  if (scale !== null) {
    toVars.scale = scale;
  }

  return gsap.to(target, toVars);
}

/**
 * Refresh ScrollTrigger safely after fonts/images settle.
 */
export function refreshScrollTriggers() {
  ScrollTrigger.refresh();
}
