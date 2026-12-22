import { useEffect, useRef, useState } from 'react';
import { prefersReducedMotion } from '../animations/gsapConfig';

export default function Preloader({ onComplete }) {
  const preloaderRef = useRef(null);
  const [hidden, setHidden] = useState(() => prefersReducedMotion());

  useEffect(() => {
    if (hidden) {
      onComplete?.();
      return undefined;
    }

    // Trigger hero entrance right as preloader starts fading (87% of 6.15s ≈ 5.35s)
    const heroTimer = window.setTimeout(() => {
      onComplete?.();
    }, 5350);

    // Fallback safety timer in case animationend doesn't fire
    const doneTimer = window.setTimeout(() => {
      setHidden(true);
    }, 6300);

    return () => {
      window.clearTimeout(heroTimer);
      window.clearTimeout(doneTimer);
    };
  }, [hidden, onComplete]);

  const handleAnimationEnd = (e) => {
    if (e.target === preloaderRef.current) {
      setHidden(true);
    }
  };

  if (hidden) {
    return null;
  }

  return (
    <div
      ref={preloaderRef}
      id="milPreloader"
      className="mil-preloader"
      onAnimationEnd={handleAnimationEnd}
      aria-hidden="true"
    >
      <div className="mil-preloader-animation">
        <div className="mil-pos-abs mil-animation-1">
          <p className="mil-h3 mil-muted mil-thin">Pioneering</p>
          <p className="mil-h3 mil-muted">Creative</p>
          <p className="mil-h3 mil-muted mil-thin">Excellence</p>
        </div>

        <div className="mil-pos-abs mil-animation-2">
          <div className="mil-reveal-frame">
            <p className="mil-reveal-box" />
            <p className="mil-h3 mil-muted mil-thin">regortz.com</p>
          </div>
        </div>
      </div>
    </div>
  );
}
