import { useEffect, useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { gsap, EASE_EDITORIAL, REVEAL_START, prefersReducedMotion } from '../animations/gsapConfig';

export default function AuditBanner({ onNavigate }) {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (prefersReducedMotion()) return;

      gsap.fromTo(
        '.audit-item',
        { y: 14, opacity: 0.2 },
        {
          y: 0,
          opacity: 1,
          duration: 0.36,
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

      gsap.to('.audit-glow', {
        scale: 1.18,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.8,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="free-audit"
      ref={sectionRef}
      aria-label="Get My Free Social Media Audit"
      className="relative overflow-hidden py-12 sm:py-20 md:py-24 border-y border-[#FFCC00]/35"
      style={{
        fontFamily: "'Outfit', 'Satoshi', sans-serif",
        background: 'linear-gradient(108deg, #070708 0%, #1F1704 50%, #050506 100%)',
      }}
    >
      {/* Centered Ambient Gold Spotlight */}
      <div
        aria-hidden="true"
        className="audit-glow pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[280px] rounded-full blur-[95px]"
        style={{ background: 'rgba(255, 210, 0, 0.22)' }}
      />

      {/* Subtle Diagonal Gold Pinstripes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            'repeating-linear-gradient(35deg, #FFCC00 0px, #FFCC00 1px, transparent 1px, transparent 42px)',
        }}
      />

      {/* Top & Bottom Gold Hairlines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 inset-x-0 h-[1.5px] bg-gradient-to-r from-[#FFCC00]/0 via-[#FFCC00]/75 to-[#FFCC00]/0"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 inset-x-0 h-[1.5px] bg-gradient-to-r from-[#FFCC00]/0 via-[#FFCC00]/65 to-[#FFCC00]/0"
      />

      <div className="relative z-10 w-full max-w-[960px] mx-auto px-4 sm:px-8 text-center">
        <h2 className="audit-item text-[clamp(1.6rem,3vw,2.45rem)] font-bold tracking-[-0.02em] leading-[1.2] text-white">
          Get My Free <span className="text-[#FFCC00]">Social Media Audit</span>
        </h2>

        <p className="audit-item mt-3 sm:mt-3.5 text-[14px] sm:text-[16.5px] font-light leading-[1.6] text-white/78 max-w-xl mx-auto">
          We review your profiles, content and ads and send three quick wins.
        </p>

        <div className="audit-item mt-7 sm:mt-8">
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              onNavigate?.('#contact');
            }}
            className="w-full sm:w-auto max-w-full inline-flex items-center justify-center gap-2 rounded-[10px] bg-[#FFCC00] hover:bg-white text-[#111111] px-5 sm:px-8 py-3.5 sm:py-4 text-[13px] sm:text-[14px] font-bold tracking-[0.01em] leading-snug text-center shadow-[0_12px_30px_rgba(255,210,0,0.28)] transition-all duration-300 hover:scale-[1.03] sm:whitespace-nowrap"
          >
            <span>Get My Free Social Media Audit</span>
            <ArrowUpRight size={17} strokeWidth={2.4} className="shrink-0" />
          </a>
        </div>
      </div>
    </section>
  );
}
