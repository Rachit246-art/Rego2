import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Check, FileText, Star, TrendingUp } from 'lucide-react';
import { SERVICES } from '../assets/assetsConfig';
import { gsap, EASE_EDITORIAL, REVEAL_START, prefersReducedMotion } from '../animations/gsapConfig';

const WHATSAPP_URL = 'https://wa.me/917411909493';

function WhatsAppIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.46 0 .09 5.37.09 11.97c0 2.11.55 4.17 1.6 5.99L0 24l6.21-1.63a11.92 11.92 0 0 0 5.85 1.5h.01c6.59 0 11.96-5.37 11.96-11.97 0-3.2-1.25-6.2-3.51-8.42ZM12.06 21.85h-.01a9.9 9.9 0 0 1-5.05-1.38l-.36-.22-3.68.97.98-3.59-.24-.37a9.88 9.88 0 0 1-1.52-5.29c0-5.46 4.44-9.9 9.9-9.9 2.64 0 5.13 1.03 7 2.9a9.84 9.84 0 0 1 2.9 7c-.01 5.45-4.45 9.88-9.92 9.88Zm5.43-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.47-1.75-1.64-2.05-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.21 5.08 4.5.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35Z" />
    </svg>
  );
}

function GoldRingBadge({ value, label, subId }) {
  const numRef = useRef(null);

  useEffect(() => {
    const el = numRef.current;
    if (!el || subId !== 'reviews' || prefersReducedMotion()) return;

    const obj = { v: 0 };
    const ctx = gsap.context(() => {
      gsap.to(obj, {
        v: 450,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: REVEAL_START,
          once: true,
          fastScrollEnd: true,
        },
        onUpdate: () => {
          el.textContent = `${Math.round(obj.v)}+`;
        },
      });
    }, el);

    return () => ctx.revert();
  }, [subId]);

  return (
    <div className="flex flex-col items-center group">
      <div className="relative w-[78px] h-[78px] sm:w-[94px] sm:h-[94px] rounded-full flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
        {/* SVG Gold Progress Ring */}
        <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 100 100" aria-hidden="true">
          <defs>
            <linearGradient id={`ringGrad-${subId}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFE259" />
              <stop offset="55%" stopColor="#FFCC00" />
              <stop offset="100%" stopColor="#C99200" />
            </linearGradient>
          </defs>
          <circle cx="50" cy="50" r="44" fill="#FFFFFF" stroke="#F1ECE0" strokeWidth="6" />
          <circle
            className="wcu-ring-stroke"
            cx="50"
            cy="50"
            r="44"
            fill="none"
            stroke={`url(#ringGrad-${subId})`}
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray="276.46"
            strokeDashoffset="0"
          />
        </svg>

        <span
          ref={numRef}
          className="relative z-10 text-[20px] sm:text-[22px] font-extrabold text-[#131313] tabular-nums tracking-[-0.02em]"
        >
          {value}
        </span>
      </div>

      <span className="mt-2.5 text-[12.5px] sm:text-[13px] font-bold text-[#131313]/85 whitespace-nowrap">
        {label}
      </span>
    </div>
  );
}

export default function WhyChooseUs({ onNavigate }) {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (prefersReducedMotion()) return;

      gsap.fromTo(
        '.wcu-visual-stage',
        { y: 18, opacity: 0.2, scale: 0.98 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.42,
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
        '.wcu-copy-item',
        { y: 14, opacity: 0.2 },
        {
          y: 0,
          opacity: 1,
          duration: 0.38,
          stagger: 0.03,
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
        '.wcu-ring-stroke',
        { strokeDashoffset: 276.46 },
        {
          strokeDashoffset: 0,
          duration: 0.75,
          stagger: 0.06,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.wcu-rings-row',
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
      id="why-choose-us"
      ref={sectionRef}
      aria-label="Why Choose Us"
      className="relative bg-white py-14 sm:py-24 md:py-28 overflow-hidden"
      style={{ fontFamily: "'Outfit', 'Satoshi', sans-serif" }}
    >
      <div className="w-full max-w-[1260px] mx-auto px-4 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-14 lg:gap-12 items-center">
          {/* Left Column: Layered Luxury Marketing Dashboard Collage */}
          <div className="wcu-visual-stage lg:col-span-6 relative flex flex-col sm:flex-row sm:items-center sm:justify-center sm:min-h-[460px]">
            {/* Soft warm golden halo behind collage */}
            <div
              aria-hidden="true"
              className="pointer-events-none hidden sm:block absolute w-[320px] h-[320px] sm:w-[390px] sm:h-[390px] rounded-full bg-[#FFCC00]/16 blur-[70px]"
            />

            {/* Minimal decorative + and rings */}
            <span
              aria-hidden="true"
              className="pointer-events-none hidden sm:block absolute top-6 left-8 text-2xl font-bold text-[#FFCC00] select-none"
            >
              +
            </span>
            <span
              aria-hidden="true"
              className="pointer-events-none hidden sm:block absolute bottom-10 left-12 w-5 h-5 rounded-full border-[3px] border-[#131313]/80"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none hidden sm:block absolute top-12 right-10 w-4 h-4 rounded-full bg-[#FFCC00] border border-[#131313]/30"
            />

            {/* Primary Rounded Editorial Frame */}
            <div className="relative z-10 w-full sm:w-[78%] aspect-[4/3] sm:aspect-[4/3.6] rounded-[22px] sm:rounded-[26px] overflow-hidden border border-[#131313]/12 shadow-[0_26px_64px_rgba(19,19,19,0.16)] bg-[#131313]">
              <img
                src={SERVICES[0].image}
                alt="Regortz social media strategy and analytics showcase"
                decoding="async"
                className="w-full h-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent"
              />
              <div className="absolute bottom-7 sm:bottom-5 left-4 right-4 sm:left-5 sm:right-5 flex items-center justify-between gap-2 text-white">
                <div className="min-w-0">
                  <span className="block text-[9.5px] sm:text-[10px] font-bold uppercase tracking-[0.18em] text-[#FFCC00]">
                    Rego Growth Suite
                  </span>
                  <span className="block text-sm sm:text-lg font-bold truncate">
                    Full-Funnel Tracking
                  </span>
                </div>
                <span className="shrink-0 rounded-full bg-[#FFCC00] text-[#131313] px-2.5 sm:px-3 py-1 text-[10px] sm:text-[11px] font-extrabold">
                  LIVE ROI
                </span>
              </div>
            </div>

            {/* Cards Wrapper: crisp 2-col row below photo on mobile, unchanged absolute collage on sm+ */}
            <div className="relative z-20 -mt-5 px-1.5 grid grid-cols-1 min-[390px]:grid-cols-2 gap-2.5 sm:static sm:mt-0 sm:px-0 sm:block">
              {/* Floating Card 1: Smart Choice (Top-Right on sm+) */}
              <motion.div
                animate={prefersReducedMotion() ? {} : { y: [0, -8, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                className="relative sm:absolute sm:-top-2 sm:right-2 z-20 w-full sm:w-[178px] bg-white rounded-[16px] border border-[#131313]/10 shadow-[0_18px_40px_rgba(19,19,19,0.14)] p-3.5 sm:p-4"
              >
                <span className="absolute -top-2 -right-1.5 sm:-top-2.5 sm:-right-2.5 w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-[#131313] text-[#FFCC00] border-2 border-white flex items-center justify-center shadow-md">
                  <Check size={13} strokeWidth={3} />
                </span>

                <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-[10px] bg-[#FFCC00] flex items-center justify-center text-[#131313] mb-2">
                  <TrendingUp size={17} strokeWidth={2.5} />
                </div>

                <p className="text-[12.5px] sm:text-[13px] font-bold text-[#131313] leading-tight">Smart Choice</p>
                <p className="text-[10px] sm:text-[10.5px] text-[#69727D] mt-0.5">High Impact · Best Results</p>

                <div className="mt-2 flex items-center gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={11} fill="#FFCC00" color="#C99200" strokeWidth={1.5} />
                  ))}
                </div>
              </motion.div>

              {/* Floating Card 2: Lead Growth Sparkline (Mid-Left on sm+) */}
              <motion.div
                animate={prefersReducedMotion() ? {} : { y: [0, 8, 0] }}
                transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
                className="hidden sm:block sm:absolute sm:top-1/2 sm:-translate-y-1/2 sm:-left-2 z-20 w-[158px] bg-white rounded-[16px] border border-[#131313]/10 shadow-[0_18px_40px_rgba(19,19,19,0.12)] p-3.5"
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[10.5px] font-bold uppercase tracking-[0.08em] text-[#69727D]">
                    Rankings
                  </span>
                  <span className="text-[11px] font-extrabold text-[#B88200]">+312%</span>
                </div>
                <svg width="100%" height="34" viewBox="0 0 130 34" fill="none" aria-hidden="true">
                  <path
                    d="M2 30 L26 24 L50 26 L76 14 L100 16 L128 3"
                    stroke="#D9A000"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle cx="128" cy="3" r="3.5" fill="#131313" stroke="#FFCC00" strokeWidth="1.5" />
                </svg>
              </motion.div>

              {/* Floating Card 3: Built for Success Browser Card (Bottom-Right on sm+) */}
              <motion.div
                animate={prefersReducedMotion() ? {} : { y: [0, -6, 0] }}
                transition={{ duration: 4.9, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
                className="relative sm:absolute sm:-bottom-3 sm:right-4 z-20 w-full sm:w-[228px] bg-[#131313] text-white rounded-[16px] border border-[#FFCC00]/45 shadow-[0_20px_44px_rgba(0,0,0,0.28)] p-3.5 sm:p-4"
              >
                <div className="flex items-center gap-1.5 mb-2">
                  <span className="w-2 h-2 rounded-full bg-[#FFCC00]" />
                  <span className="w-2 h-2 rounded-full bg-white/30" />
                  <span className="w-2 h-2 rounded-full bg-white/30" />
                  <span className="ml-auto text-[9px] sm:text-[9.5px] font-bold uppercase tracking-[0.14em] text-[#FFCC00]">
                    Rego Tech
                  </span>
                </div>
                <p className="text-[12.5px] sm:text-[13px] font-bold leading-snug text-white">
                  Your Business, Built for Success
                </p>
                <p className="text-[10px] sm:text-[10.5px] text-white/65 mt-0.5">Modern. Fast. Tracked.</p>
                <div className="mt-2.5 inline-flex items-center rounded-full bg-[#FFCC00] text-[#131313] px-2.5 sm:px-3 py-1 text-[9.5px] sm:text-[10px] font-extrabold uppercase tracking-[0.06em]">
                  4.8× Avg ROAS
                </div>
              </motion.div>
            </div>
          </div>

          {/* Right Column: Copy, Gold Ring Badges, CTAs & Trust Line */}
          <div className="lg:col-span-6 lg:pl-4">
            <div className="wcu-copy-item inline-flex items-center gap-2.5 mb-4">
              <span className="w-2.5 h-2.5 rounded-[2px] bg-[#FFCC00] border border-[#131313]/40 inline-block" />
              <span className="font-ui text-[12px] font-bold uppercase tracking-[0.2em] text-[#131313]">
                Why Choose Us
              </span>
            </div>

            <h2 className="wcu-copy-item text-[clamp(1.75rem,3.9vw,3.35rem)] font-extrabold leading-[1.09] tracking-[-0.03em] text-[#131313]">
              <span className="luxury-gold-text block">Social Media Strategy,</span>
              <span className="block mt-1">Management and Advertising</span>
            </h2>

            <p className="wcu-copy-item mt-4 sm:mt-5 text-[14.5px] sm:text-[16.5px] font-light leading-[1.7] text-[#1F2124]/78 max-w-xl">
              Our social media and growth team in Bengaluru plans campaigns, creates original
              content, manages accounts, and runs AI-driven ads. We agree on what to track before
              launch — so you see measurable reach, qualified enquiries, and real revenue.
            </p>

            {/* Two Circular Animated Gold Ring Badges */}
            <div className="wcu-copy-item wcu-rings-row mt-7 sm:mt-8 flex items-center gap-6 sm:gap-11">
              <GoldRingBadge value="450+" label="Google Reviews" subId="reviews" />
              <GoldRingBadge value="5/5" label="Google Rating" subId="rating" />
            </div>

            {/* Side-by-Side Action Buttons */}
            <div className="wcu-copy-item mt-8 sm:mt-9 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4">
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate?.('#contact');
                }}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-[10px] border-2 border-[#131313] bg-white hover:bg-[#131313] text-[#131313] hover:text-[#FFCC00] px-7 py-3.5 text-[14px] font-bold tracking-[0.01em] transition-all duration-300 hover:scale-[1.02] whitespace-nowrap"
              >
                <FileText size={16} strokeWidth={2.2} />
                <span>Get a Quote</span>
              </a>

              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-[10px] bg-[#FFCC00] hover:bg-[#131313] text-[#131313] hover:text-[#FFCC00] border-2 border-[#FFCC00] hover:border-[#131313] px-7 py-3.5 text-[14px] font-bold tracking-[0.01em] shadow-[0_10px_26px_rgba(255,210,0,0.3)] transition-all duration-300 hover:scale-[1.02] whitespace-nowrap"
              >
                <WhatsAppIcon />
                <span>Chat With Expert</span>
              </a>
            </div>

            {/* Bottom Star Trust Strip */}
            <div className="wcu-copy-item mt-7 flex flex-wrap items-center gap-2.5">
              <div className="flex items-center gap-0.5" aria-label="5 out of 5 stars">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={15} fill="#FFCC00" color="#C99200" strokeWidth={1.4} />
                ))}
              </div>
              <p className="text-[13px] sm:text-[13.5px] font-semibold text-[#131313]/85">
                5/5 Rating, 10+ Years in Business, 1,000+ Clients Served
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
