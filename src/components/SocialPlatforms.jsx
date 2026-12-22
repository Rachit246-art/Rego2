import { useEffect, useRef } from 'react';
import { gsap, EASE_EDITORIAL, REVEAL_START, prefersReducedMotion } from '../animations/gsapConfig';

const PLATFORMS = [
  {
    id: 'instagram',
    name: 'Instagram',
    stat: '481 million estimated ad audience',
    barPct: 91,
    description:
      'Visual discovery, Reels, and DM enquiries for D2C, lifestyle, real estate, and clinics.',
  },
  {
    id: 'youtube',
    name: 'YouTube',
    stat: '500M+ estimated ad audience',
    barPct: 94,
    description:
      'Long-form trust-building video, Shorts, and high-intent in-stream ad placements.',
  },
  {
    id: 'whatsapp',
    name: 'WhatsApp',
    stat: '530 million estimated users in India',
    barPct: 100,
    description:
      'Bulk WhatsApp broadcasts, click-to-chat ads, and instant automated lead nurturing.',
  },
  {
    id: 'linkedin',
    name: 'LinkedIn',
    stat: '170M+ registered members',
    barPct: 36,
    description:
      'High-value B2B enquiries for SaaS, legal, finance, and enterprise services.',
  },
  {
    id: 'facebook',
    name: 'Facebook',
    stat: '403 million estimated ad audience',
    barPct: 76,
    description:
      'Scalable lead ads, hyperlocal offers, and retargeting across broader age groups.',
  },
  {
    id: 'snapchat',
    name: 'Snapchat',
    stat: '213 million estimated ad audience',
    barPct: 42,
    description:
      'Camera-first vertical campaigns reaching Gen Z and mobile-first Indian shoppers.',
  },
];

function PlatformIcon({ id }) {
  if (id === 'instagram') {
    return (
      <div
        className="w-11 h-11 rounded-[12px] flex items-center justify-center shrink-0 shadow-[0_4px_12px_rgba(225,48,108,0.28)]"
        style={{
          background:
            'radial-gradient(circle at 30% 107%, #fdf497 0%, #fdf497 5%, #fd5949 45%, #d6249f 60%, #285AEB 90%)',
        }}
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="#FFFFFF" stroke="none" />
        </svg>
      </div>
    );
  }
  if (id === 'youtube') {
    return (
      <div className="w-11 h-11 rounded-[12px] bg-[#FF0000] flex items-center justify-center shrink-0 shadow-[0_4px_12px_rgba(255,0,0,0.24)]">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="#FFFFFF" aria-hidden="true">
          <path d="M9.5 7.5v9l8-4.5-8-4.5z" />
        </svg>
      </div>
    );
  }
  if (id === 'whatsapp') {
    return (
      <div className="w-11 h-11 rounded-[12px] bg-[#25D366] flex items-center justify-center shrink-0 shadow-[0_4px_12px_rgba(37,211,102,0.28)]">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="#FFFFFF" aria-hidden="true">
          <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.46 0 .09 5.37.09 11.97c0 2.11.55 4.17 1.6 5.99L0 24l6.21-1.63a11.92 11.92 0 0 0 5.85 1.5h.01c6.59 0 11.96-5.37 11.96-11.97 0-3.2-1.25-6.2-3.51-8.42ZM12.06 21.85h-.01a9.9 9.9 0 0 1-5.05-1.38l-.36-.22-3.68.97.98-3.59-.24-.37a9.88 9.88 0 0 1-1.52-5.29c0-5.46 4.44-9.9 9.9-9.9 2.64 0 5.13 1.03 7 2.9a9.84 9.84 0 0 1 2.9 7c-.01 5.45-4.45 9.88-9.92 9.88Zm5.43-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.47-1.75-1.64-2.05-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.21 5.08 4.5.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35Z" />
        </svg>
      </div>
    );
  }
  if (id === 'linkedin') {
    return (
      <div className="w-11 h-11 rounded-[12px] bg-[#0A66C2] flex items-center justify-center shrink-0 shadow-[0_4px_12px_rgba(10,102,194,0.28)]">
        <span className="font-ui text-[19px] font-extrabold text-white leading-none tracking-[-0.04em]">
          in
        </span>
      </div>
    );
  }
  if (id === 'facebook') {
    return (
      <div className="w-11 h-11 rounded-[12px] bg-[#1877F2] flex items-center justify-center shrink-0 shadow-[0_4px_12px_rgba(24,119,242,0.28)]">
        <span className="font-ui text-[26px] font-extrabold text-white leading-none translate-y-[2px]">
          f
        </span>
      </div>
    );
  }
  // Snapchat
  return (
    <div className="w-11 h-11 rounded-[12px] bg-[#FFFC00] border border-[#131313]/15 flex items-center justify-center shrink-0 shadow-[0_4px_12px_rgba(255,220,0,0.35)]">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="#FFFFFF" stroke="#131313" strokeWidth="1.5" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 3.2c-2.6 0-4.4 2-4.4 4.5 0 .7.1 1.6.1 2.1 0 .2-.3.4-.7.3-.4-.1-.8-.3-1.1-.1-.3.2-.2.7.2.9.6.3 1.4.5 1.3 1-.2 1.1-1.3 2.5-3 3-.3.1-.4.4-.2.6.5.5 1.6.7 2.2.8.2 0 .2.5.4.8.2.3.7.2 1.2.1.7-.1 1.4-.1 2.1.4.5.4 1.1.7 1.9.7s1.4-.3 1.9-.7c.7-.5 1.4-.5 2.1-.4.5.1 1 .2 1.2-.1.2-.3.2-.8.4-.8.6-.1 1.7-.3 2.2-.8.2-.2.1-.5-.2-.6-1.7-.5-2.8-1.9-3-3-.1-.5.7-.7 1.3-1 .4-.2.5-.7.2-.9-.3-.2-.7 0-1.1.1-.4.1-.7-.1-.7-.3 0-.5.1-1.4.1-2.1 0-2.5-1.8-4.5-4.4-4.5z" />
      </svg>
    </div>
  );
}

export default function SocialPlatforms() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (prefersReducedMotion()) return;

      gsap.fromTo(
        '.sp-header-item',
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
        '.sp-card',
        { y: 18, opacity: 0.2, rotateX: 4 },
        {
          y: 0,
          opacity: 1,
          rotateX: 0,
          duration: 0.38,
          stagger: 0.03,
          ease: EASE_EDITORIAL,
          transformPerspective: 900,
          scrollTrigger: {
            trigger: '.sp-grid',
            start: REVEAL_START,
            once: true,
            fastScrollEnd: true,
          },
        }
      );

      gsap.fromTo(
        '.sp-bar-fill',
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 0.55,
          stagger: 0.035,
          ease: 'power3.out',
          transformOrigin: 'left center',
          scrollTrigger: {
            trigger: '.sp-grid',
            start: REVEAL_START,
            once: true,
            fastScrollEnd: true,
          },
        }
      );

      gsap.fromTo(
        '.sp-callout',
        { y: 14, opacity: 0.2 },
        {
          y: 0,
          opacity: 1,
          duration: 0.38,
          ease: EASE_EDITORIAL,
          scrollTrigger: {
            trigger: '.sp-callout',
            start: REVEAL_START,
            once: true,
            fastScrollEnd: true,
          },
        }
      );

      gsap.fromTo(
        '.sp-callout-bar',
        { scaleY: 0 },
        {
          scaleY: 1,
          duration: 0.42,
          ease: EASE_EDITORIAL,
          transformOrigin: 'top center',
          scrollTrigger: {
            trigger: '.sp-callout',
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
      id="platforms"
      ref={sectionRef}
      aria-label="Social Media Platforms We Use"
      className="relative bg-[#F9F8F5] py-14 sm:py-24 border-y border-[#131313]/8 overflow-hidden"
      style={{ fontFamily: "'Outfit', 'Satoshi', sans-serif" }}
    >
      <div className="w-full max-w-[1160px] mx-auto px-4 sm:px-8">
        {/* Centered Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="sp-header-item inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-[#131313]/12 bg-white shadow-[0_2px_10px_rgba(19,19,19,0.04)] mb-4">
            <span className="w-2 h-2 rotate-45 bg-[#FFD200] border border-[#131313]/40 inline-block" />
            <span className="font-ui text-[11px] font-bold uppercase tracking-[0.22em] text-[#131313]">
              Audience Reach · India
            </span>
          </div>

          <h2 className="sp-header-item text-[clamp(1.6rem,3.3vw,2.65rem)] font-bold tracking-[-0.025em] leading-[1.18] text-[#131313]">
            Social Media Platforms We Use to{' '}
            <span className="luxury-gold-text font-extrabold">Reach Your Customers</span>
          </h2>

          <p className="sp-header-item mt-3.5 sm:mt-4 text-[14px] sm:text-[16px] font-light leading-[1.65] text-[#1F2124]/75 max-w-2xl mx-auto">
            Each platform reaches a different slice of India, so the right mix depends on who buys
            from you. Estimates are from{' '}
            <span className="font-semibold text-[#B88200]">DataReportal (Digital 2025–26)</span>;
            audiences may overlap and should not be added together.
          </p>
        </div>

        {/* 3×2 Luxury Platform Grid */}
        <div className="sp-grid mt-10 sm:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 items-stretch">
          {PLATFORMS.map((platform) => (
            <article
              key={platform.id}
              className="sp-card group h-full flex flex-col justify-between bg-white rounded-[18px] border border-[#131313]/10 p-5 sm:p-7 shadow-[0_10px_30px_rgba(19,19,19,0.04)] hover:shadow-[0_20px_48px_rgba(19,19,19,0.1)] hover:border-[#FFD200] hover:-translate-y-1.5 transition-all duration-300"
            >
              <div>
                {/* Icon + Platform Title */}
                <div className="flex items-center gap-3.5">
                  <div className="transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3">
                    <PlatformIcon id={platform.id} />
                  </div>
                  <h3 className="text-[1.22rem] font-bold tracking-[-0.015em] text-[#131313]">
                    {platform.name}
                  </h3>
                </div>

                {/* Highlighted Stat */}
                <p className="mt-4 text-[13.5px] sm:text-[14px] font-bold text-[#A97500] tracking-[0.005em]">
                  {platform.stat}
                </p>

                {/* Description */}
                <p className="mt-2.5 text-[14px] sm:text-[14.5px] font-light leading-[1.6] text-[#1F2124]/75">
                  {platform.description}
                </p>
              </div>

              {/* Animated Relative Reach Meter */}
              <div className="mt-5 pt-4 border-t border-[#131313]/8">
                <div className="flex items-center justify-between text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#69727D] mb-2">
                  <span>India Reach Share</span>
                  <span className="text-[#131313] tabular-nums">{platform.barPct}%</span>
                </div>
                <div className="w-full h-2 rounded-full bg-[#131313]/8 overflow-hidden">
                  <div
                    className="sp-bar-fill h-full rounded-full"
                    style={{
                      width: `${platform.barPct}%`,
                      background: 'linear-gradient(90deg, #FFE259 0%, #FFD200 55%, #C99200 100%)',
                    }}
                  />
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom Luxury Obsidian & Gold Callout Card */}
        <div className="sp-callout relative mt-8 sm:mt-10 bg-[#0B0B0D] rounded-[18px] border border-[#FFD200]/30 shadow-[0_20px_48px_rgba(19,19,19,0.16)] overflow-hidden pl-6 pr-5 sm:pl-10 sm:pr-10 py-6 sm:py-7">
          <span
            aria-hidden="true"
            className="sp-callout-bar absolute left-0 top-0 bottom-0 w-[5px]"
            style={{
              background: 'linear-gradient(180deg, #FFE259 0%, #FFD200 55%, #C99200 100%)',
            }}
          />
          <p className="text-[14px] sm:text-[16.5px] font-light leading-[1.68] text-white/88">
            Many social media agencies in Bengaluru stop at the post. Because{' '}
            <strong className="font-extrabold text-[#FFD200]">REGO TECH</strong> builds your landing
            pages and sets up CRM &amp; sales tracking, you see exactly which content and ads lead
            to enquiries — not just likes.
          </p>
        </div>
      </div>
    </section>
  );
}
