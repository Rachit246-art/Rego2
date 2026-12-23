import { useEffect, useRef } from 'react';
import { LOGOS } from '../assets/assetsConfig';
import { gsap, prefersReducedMotion } from '../animations/gsapConfig';

const FRONT_ITEMS = [
  { text: 'REGO GROWTH', outline: false },
  { text: 'REGO TECH', outline: true },
  { text: 'REGO SOCIAL', outline: false },
  { text: 'BOLD CAMPAIGNS THAT MOVE CULTURE', outline: true },
];

const BACK_ITEMS = [
  { text: 'EVERYTHING IS CONTENT', gold: true, outline: false },
  { text: 'AI-DRIVEN PERFORMANCE', gold: false, outline: false },
  { text: 'CGI & BRAND FILMS', gold: true, outline: true },
  { text: 'BUILT IN BENGALURU', gold: false, outline: false },
];

function DiamondDot({ className = '' }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-block w-2.5 h-2.5 rotate-45 shrink-0 ${className}`}
    />
  );
}

export default function BrandShowcase() {
  const sectionRef = useRef(null);
  const frontRibbonRef = useRef(null);
  const backRibbonRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (prefersReducedMotion()) return;

      gsap.to(frontRibbonRef.current, {
        xPercent: -4.5,
        ease: 'none',
        scrollTrigger: {
          trigger: '.ribbon-stage',
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.7,
        },
      });

      gsap.to(backRibbonRef.current, {
        xPercent: 4.5,
        ease: 'none',
        scrollTrigger: {
          trigger: '.ribbon-stage',
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.7,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Regortz Signature Brand Ribbons"
      className="relative bg-white overflow-x-clip"
      style={{ fontFamily: "'Outfit', 'Satoshi', sans-serif" }}
    >
      {/* Luxury Criss-Crossing Diagonal Brand Ribbons with Floating Regortz Logo */}
      <div className="ribbon-stage marquee-pause-hover">
        {/* Front Liquid-Gold Ribbon */}
        <div ref={frontRibbonRef} className="diagonal-ribbon diagonal-ribbon-front">
          <div className="marquee-wrapper">
            <div className="marquee-track" style={{ '--marquee-duration': '24s' }}>
              {[...FRONT_ITEMS, ...FRONT_ITEMS, ...FRONT_ITEMS, ...FRONT_ITEMS].map(
                (item, idx) => (
                  <div
                    key={`rf-${idx}`}
                    className="flex items-center gap-4 sm:gap-8 pr-4 sm:pr-8 shrink-0"
                  >
                    <img
                      src={LOGOS.hero}
                      alt=""
                      aria-hidden="true"
                      className="h-5 sm:h-7 md:h-8 w-auto object-contain select-none drop-shadow-[0_1px_1px_rgba(0,0,0,0.18)]"
                    />
                    <DiamondDot className="bg-[#131313]" />
                    <span
                      className={`text-[clamp(0.95rem,3.8vw,1.95rem)] font-extrabold uppercase tracking-[0.045em] leading-none whitespace-nowrap ${
                        item.outline ? 'ribbon-outline-dark' : 'text-[#131313]'
                      }`}
                    >
                      {item.text}
                    </span>
                    <DiamondDot className="bg-[#131313]" />
                  </div>
                )
              )}
            </div>
          </div>
        </div>

        {/* Back Obsidian-Gold Ribbon */}
        <div ref={backRibbonRef} className="diagonal-ribbon diagonal-ribbon-back">
          <div className="marquee-wrapper">
            <div className="marquee-track-reverse" style={{ '--marquee-duration': '26s' }}>
              {[...BACK_ITEMS, ...BACK_ITEMS, ...BACK_ITEMS, ...BACK_ITEMS].map(
                (item, idx) => (
                  <div
                    key={`rb-${idx}`}
                    className="flex items-center gap-4 sm:gap-8 pr-4 sm:pr-8 shrink-0"
                  >
                    <img
                      src={LOGOS.light}
                      alt=""
                      aria-hidden="true"
                      className="h-5 sm:h-7 md:h-8 w-auto object-contain select-none"
                    />
                    <DiamondDot className="bg-[#FFCC00] shadow-[0_0_10px_rgba(255,210,0,0.65)]" />
                    <span
                      className={`text-[clamp(0.95rem,3.8vw,1.95rem)] font-extrabold uppercase tracking-[0.045em] leading-none whitespace-nowrap ${
                        item.outline
                          ? 'ribbon-outline-gold'
                          : item.gold
                            ? 'text-[#FFCC00]'
                            : 'text-white'
                      }`}
                    >
                      {item.text}
                    </span>
                    <DiamondDot className="bg-[#FFCC00]/75" />
                  </div>
                )
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
