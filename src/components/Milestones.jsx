import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { MILESTONES } from '../assets/assetsConfig';
import { gsap, EASE_EDITORIAL, REVEAL_START, prefersReducedMotion } from '../animations/gsapConfig';

function MilestoneIcon({ id }) {
  if (id === 'years') {
    return (
      <svg width="36" height="36" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 1.5l1.95 2.45 3.06-.62.7 3.04 3.04.7-.62 3.06L22.5 12l-2.37 1.87.62 3.06-3.04.7-.7 3.04-3.06-.62L12 22.5l-1.95-2.45-3.06.62-.7-3.04-3.04-.7.62-3.06L1.5 12l2.37-1.87-.62-3.06 3.04-.7.7-3.04 3.06.62L12 1.5z" />
      </svg>
    );
  }
  if (id === 'team') {
    return (
      <svg width="34" height="34" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <circle cx="12" cy="7.5" r="4" />
        <path d="M4.5 20.5c0-4.14 3.36-7 7.5-7s7.5 2.86 7.5 7v.5h-15v-.5z" />
      </svg>
    );
  }
  if (id === 'clients') {
    return (
      <svg width="33" height="33" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M3 10.5h3.5v10H3a1 1 0 0 1-1-1v-8a1 1 0 0 1 1-1zm5.5 0l3.7-6.6a1.5 1.5 0 0 1 2.75.85L14.2 9.5H19.7a2 2 0 0 1 1.94 2.48l-1.45 6.5A2.5 2.5 0 0 1 17.75 20.5H8.5v-10z" />
      </svg>
    );
  }
  return (
    <svg width="34" height="34" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-3.5 7a1.3 1.3 0 1 1 0 2.6 1.3 1.3 0 0 1 0-2.6zm7 0a1.3 1.3 0 1 1 0 2.6 1.3 1.3 0 0 1 0-2.6zm-3.5 8.5c-2.33 0-4.32-1.45-5.12-3.5h1.8a3.5 3.5 0 0 0 6.64 0h1.8c-.8 2.05-2.79 3.5-5.12 3.5z" />
    </svg>
  );
}

function CounterNumber({ value, suffix, className }) {
  const numRef = useRef(null);

  useEffect(() => {
    const el = numRef.current;
    if (!el) return;

    if (prefersReducedMotion()) {
      el.textContent = `${value.toLocaleString()}${suffix}`;
      return;
    }

    const obj = { val: 0 };
    const ctx = gsap.context(() => {
      gsap.to(obj, {
        val: value,
        duration: 1.05,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: REVEAL_START,
          once: true,
          fastScrollEnd: true,
        },
        onUpdate: () => {
          el.textContent = `${Math.round(obj.val).toLocaleString()}${suffix}`;
        },
      });
    }, el);

    return () => ctx.revert();
  }, [value, suffix]);

  return (
    <span ref={numRef} className={className}>
      {prefersReducedMotion() ? `${value.toLocaleString()}${suffix}` : `0${suffix}`}
    </span>
  );
}

function Milestone3DItem({ item, index }) {
  const [hovered, setHovered] = useState(false);
  const isGold = item.tone === 'coral'; // Alternating gold (years, clients) & obsidian (team, reviews)

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="milestone-stat flex flex-col items-center cursor-default select-none"
    >
      <div className="flex flex-col items-center">
        {/* Clean Flat 2D Circle Badge with Floating & Spinning Ring Animation */}
        <div
          className="milestone-orb-float relative mb-5"
          style={{ animationDelay: `${index * 0.55}s` }}
        >
          {/* Flat 2D Spinning Halo Ring */}
          <div
            aria-hidden="true"
            className={`milestone-orb-ring ${isGold ? '' : 'milestone-orb-ring-coral'}`}
          />

          {/* Crisp Flat 2D Circle */}
          <div
            className={`relative w-[80px] h-[80px] sm:w-[96px] sm:h-[96px] md:w-[104px] md:h-[104px] rounded-full flex items-center justify-center transition-transform duration-300 ${
              isGold
                ? 'bg-[#FFCC00] text-[#131313] border-2 border-[#131313]/15'
                : 'bg-[#131313] text-[#FFCC00] border-2 border-[#FFCC00]/70'
            } ${hovered ? 'scale-110' : 'scale-100'}`}
          >
            <MilestoneIcon id={item.id} />
          </div>
        </div>

        {/* Monumental Animated Numeral */}
        <div>
          <CounterNumber
            value={item.value}
            suffix={item.suffix}
            className={`font-display text-[clamp(1.9rem,3.9vw,3.35rem)] font-extrabold leading-none tracking-[-0.03em] tabular-nums transition-colors duration-300 ${
              hovered
                ? isGold
                  ? 'text-[#B88200]'
                  : 'text-[#C99200]'
                : 'text-[#131313]'
            }`}
          />
        </div>

        {/* Clean Label with Expanding Accent Hairline */}
        <div className="mt-1.5 flex flex-col items-center">
          <p className="font-display text-[13.5px] sm:text-[16px] md:text-[17px] leading-snug font-semibold tracking-[0.01em] text-[#131313]/85">
            {item.label}
          </p>
          <span
            aria-hidden="true"
            className={`mt-2 h-[2px] rounded-full transition-all duration-300 ${
              isGold ? 'bg-[#FFCC00]' : 'bg-[#131313]'
            } ${hovered ? 'w-14 opacity-100' : 'w-6 opacity-65'}`}
          />
        </div>
      </div>
    </div>
  );
}

export default function Milestones() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (prefersReducedMotion()) return;

      gsap.fromTo(
        '.milestone-header-item',
        { y: 14, opacity: 0.2 },
        {
          y: 0,
          opacity: 1,
          duration: 0.38,
          stagger: 0.035,
          ease: EASE_EDITORIAL,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: REVEAL_START,
            once: true,
            fastScrollEnd: true,
          },
        }
      );

      gsap.fromTo(
        '.milestone-stat',
        { y: 18, opacity: 0.2, scale: 0.97 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.42,
          stagger: 0.04,
          ease: EASE_EDITORIAL,
          scrollTrigger: {
            trigger: '.milestone-row',
            start: REVEAL_START,
            once: true,
            fastScrollEnd: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="milestones"
      ref={sectionRef}
      aria-label="Milestones We've Reached"
      className="relative bg-white py-10 sm:py-12 md:py-14 overflow-hidden"
      style={{ fontFamily: "'Outfit', 'Satoshi', sans-serif" }}
    >
      <div className="site-container-narrow relative z-10">
        {/* Exact Centered Layout Matching Reference */}
        <div className="text-center max-w-2xl mx-auto">
          <div className="milestone-header-item inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-[#131313]/15 bg-[#FFFDF4] shadow-[0_2px_10px_rgba(19,19,19,0.04)] mb-3.5">
            <span className="w-2 h-2 rotate-45 bg-[#FFCC00] border border-[#131313]/40 inline-block" />
            <span className="font-ui text-[11px] font-bold uppercase tracking-[0.24em] text-[#131313]">
              Achievements
            </span>
          </div>

          <h2 className="milestone-header-item text-[clamp(1.75rem,3.8vw,3.15rem)] font-bold tracking-[-0.025em] leading-[1.12] text-[#131313]">
            <span className="font-light text-[#131313]">Milestones </span>
            <span className="luxury-gold-text font-extrabold">We&apos;ve Reached</span>
          </h2>

          <p className="milestone-header-item mt-3 text-[14px] sm:text-[17px] font-light leading-[1.6] text-[#1F2124]/70 max-w-[540px] mx-auto">
            Learn more about our success stories and the measurable results we have delivered for
            ambitious brands.
          </p>
        </div>

        {/* Exact 4-Column Centered Stat Row with 3D Levitating Metallic Orbs */}
        <div className="milestone-row mt-8 sm:mt-11 grid grid-cols-2 lg:grid-cols-4 gap-y-8 sm:gap-y-10 gap-x-3 sm:gap-x-8 lg:gap-x-10 text-center">
          {MILESTONES.map((item, idx) => (
            <Milestone3DItem key={item.id} item={item} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
