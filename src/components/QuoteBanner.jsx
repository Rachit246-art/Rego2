import { useEffect, useRef } from 'react';
import { FileText } from 'lucide-react';
import { LOGOS } from '../assets/assetsConfig';
import { gsap, EASE_EDITORIAL, REVEAL_START, prefersReducedMotion } from '../animations/gsapConfig';

const WHATSAPP_URL = 'https://wa.me/917411909493';

function WhatsAppIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.46 0 .09 5.37.09 11.97c0 2.11.55 4.17 1.6 5.99L0 24l6.21-1.63a11.92 11.92 0 0 0 5.85 1.5h.01c6.59 0 11.96-5.37 11.96-11.97 0-3.2-1.25-6.2-3.51-8.42ZM12.06 21.85h-.01a9.9 9.9 0 0 1-5.05-1.38l-.36-.22-3.68.97.98-3.59-.24-.37a9.88 9.88 0 0 1-1.52-5.29c0-5.46 4.44-9.9 9.9-9.9 2.64 0 5.13 1.03 7 2.9a9.84 9.84 0 0 1 2.9 7c-.01 5.45-4.45 9.88-9.92 9.88Zm5.43-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.47-1.75-1.64-2.05-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.21 5.08 4.5.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35Z" />
    </svg>
  );
}

export default function QuoteBanner({ onNavigate, id = 'quote-cta' }) {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (prefersReducedMotion()) return;

      gsap.fromTo(
        '.quote-left-item',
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
        '.quote-cta-btn',
        { x: 14, opacity: 0.2 },
        {
          x: 0,
          opacity: 1,
          duration: 0.36,
          stagger: 0.04,
          ease: EASE_EDITORIAL,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: REVEAL_START,
            once: true,
            fastScrollEnd: true,
          },
        }
      );

      gsap.to('.quote-glow', {
        xPercent: 12,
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
      id={id}
      ref={sectionRef}
      aria-label="Get a Digital Marketing Quote"
      className="relative overflow-hidden py-12 sm:py-20 md:py-22 border-y border-[#FFD200]/35"
      style={{
        fontFamily: "'Outfit', 'Satoshi', sans-serif",
        background: 'linear-gradient(108deg, #211803 0%, #100E09 44%, #050506 100%)',
      }}
    >
      {/* Animated Warm Gold Ambient Spotlight */}
      <div
        aria-hidden="true"
        className="quote-glow pointer-events-none absolute -top-24 -left-16 w-[560px] h-[380px] rounded-full blur-[95px]"
        style={{ background: 'rgba(255, 210, 0, 0.24)' }}
      />

      {/* Subtle Diagonal Luxury Hairlines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            'repeating-linear-gradient(-35deg, #FFD200 0px, #FFD200 1px, transparent 1px, transparent 42px)',
        }}
      />

      {/* Subtle Ghost Brand Watermark Right */}
      <img
        src={LOGOS.light}
        alt=""
        aria-hidden="true"
        className="pointer-events-none select-none hidden md:block absolute -right-12 top-1/2 -translate-y-1/2 w-[380px] opacity-[0.05] rotate-[-4deg]"
      />

      {/* Crisp Gold Top & Bottom Accent Lines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 inset-x-0 h-[1.5px] bg-gradient-to-r from-[#FFD200]/0 via-[#FFD200]/75 to-[#FFD200]/0"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 inset-x-0 h-[1.5px] bg-gradient-to-r from-[#FFD200]/0 via-[#FFD200]/65 to-[#FFD200]/0"
      />

      <div className="relative z-10 w-full max-w-[1280px] mx-auto px-4 sm:px-8 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-7 sm:gap-9 lg:gap-12">
          {/* Left Copy Column */}
          <div className="max-w-2xl">
            <div className="quote-left-item inline-flex items-center gap-2.5 mb-3">
              <span className="w-2 h-2 rotate-45 bg-[#FFD200] shadow-[0_0_8px_rgba(255,210,0,0.8)] inline-block" />
              <span className="text-[11.5px] sm:text-[14px] font-semibold tracking-[0.08em] uppercase text-[#FFD200]">
                Get A Digital Marketing Quote
              </span>
            </div>

            <h2 className="quote-left-item text-[clamp(1.5rem,3.3vw,2.75rem)] font-bold leading-[1.18] tracking-[-0.02em] text-white">
              Let&apos;s Explore Your Marketing Project For{' '}
              <span className="text-[#FFD200]">Business Growth.</span>
            </h2>
          </div>

          {/* Right Action Buttons */}
          <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4 shrink-0">
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigate?.('#contact');
              }}
              className="quote-cta-btn w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-[10px] border border-[#FFD200]/75 bg-white/[0.04] hover:bg-[#FFD200] text-white hover:text-[#111111] px-7 py-3.5 text-[14px] font-semibold tracking-[0.01em] backdrop-blur-sm transition-all duration-300 hover:scale-[1.03] whitespace-nowrap"
            >
              <FileText size={17} strokeWidth={2.1} />
              <span>Get a Quote</span>
            </a>

            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="quote-cta-btn w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-[10px] bg-[#FFD200] hover:bg-white text-[#111111] px-7 py-3.5 text-[14px] font-bold tracking-[0.01em] shadow-[0_10px_28px_rgba(255,210,0,0.28)] transition-all duration-300 hover:scale-[1.03] whitespace-nowrap"
            >
              <WhatsAppIcon />
              <span>Chat With Expert</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
