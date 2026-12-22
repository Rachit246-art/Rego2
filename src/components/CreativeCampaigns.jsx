import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Play, X } from 'lucide-react';
import { SHOWREEL_MEDIA, VIRAL_REELS } from '../assets/assetsConfig';
import { gsap, EASE_EDITORIAL, REVEAL_START, prefersReducedMotion } from '../animations/gsapConfig';

const CAMPAIGN_REELS = [
  {
    id: 'cc-1',
    title: 'Behind the Studio Lens',
    subtitle: 'Live-action studio production',
    tag: 'BRAND FILM',
    views: '4.2M Views',
    image: VIRAL_REELS[0].image,
  },
  {
    id: 'cc-2',
    title: 'SpiceCraft Kitchen',
    subtitle: 'High-speed food reel campaign',
    tag: 'FOOD REEL',
    views: '6.8M Views',
    image: VIRAL_REELS[1].image,
  },
  {
    id: 'cc-3',
    title: 'Urban Spark EV',
    subtitle: 'Live-action street campaign',
    tag: 'LAUNCH REEL',
    views: '3.1M Views',
    image: VIRAL_REELS[2].image,
  },
  {
    id: 'cc-4',
    title: 'Social Playbook Cut',
    subtitle: 'AI-assisted ad creative',
    tag: 'AI CREATIVE',
    views: '5.4M Views',
    image: VIRAL_REELS[3].image,
  },
  {
    id: 'cc-5',
    title: 'Step Loud Drop',
    subtitle: 'Live-action advertising reel',
    tag: 'AD REEL',
    views: '2.9M Views',
    image: VIRAL_REELS[4].image,
  },
  {
    id: 'cc-6',
    title: 'Heritage Rebrand Story',
    subtitle: 'Animated & narrative reel series',
    tag: 'STORY SERIES',
    views: '4.7M Views',
    image: VIRAL_REELS[5].image,
  },
];

export default function CreativeCampaigns({ onNavigate }) {
  const sectionRef = useRef(null);
  const [activeReel, setActiveReel] = useState(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (prefersReducedMotion()) return;

      gsap.fromTo(
        '.cc-header-item',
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
        '.cc-card',
        { y: 18, opacity: 0.2, scale: 0.98 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.38,
          stagger: 0.03,
          ease: EASE_EDITORIAL,
          scrollTrigger: {
            trigger: '.cc-grid',
            start: REVEAL_START,
            once: true,
            fastScrollEnd: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    document.body.style.overflow = activeReel ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [activeReel]);

  return (
    <section
      id="creative-campaigns"
      ref={sectionRef}
      aria-label="Social Media Content & Creative Campaigns"
      className="relative bg-white py-14 sm:py-24 md:py-28 overflow-hidden"
      style={{ fontFamily: "'Outfit', 'Satoshi', sans-serif" }}
    >
      <div className="w-full max-w-[1180px] mx-auto px-4 sm:px-8">
        {/* Centered Header matching reference */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14">
          <div className="cc-header-item inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-[#131313]/15 bg-[#FFFDF4] shadow-[0_2px_10px_rgba(19,19,19,0.04)] mb-4">
            <span className="w-2 h-2 rotate-45 bg-[#FFD200] border border-[#131313]/40 inline-block" />
            <span className="font-ui text-[11px] font-bold uppercase tracking-[0.22em] text-[#131313]">
              Rego Social · Reels &amp; Films
            </span>
          </div>

          <h2 className="cc-header-item text-[clamp(1.7rem,3.6vw,3rem)] font-extrabold tracking-[-0.025em] leading-[1.15] text-[#131313]">
            Social Media Content &amp;{' '}
            <span className="luxury-gold-text">Creative Campaigns</span>
          </h2>

          <p className="cc-header-item mt-3.5 sm:mt-4 text-[14px] sm:text-[16px] font-light leading-[1.65] text-[#1F2124]/75 max-w-xl mx-auto">
            Explore the reels, advertising videos, AI-powered creative, and branded content our
            in-house team produces for businesses across Bengaluru and India.
          </p>
        </div>

        {/* 3×2 Vertical Reel Cards Grid (2-col compact reel grid on mobile) */}
        <div className="cc-grid grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-7 lg:gap-8">
          {CAMPAIGN_REELS.map((reel) => (
            <article
              key={reel.id}
              onClick={() => setActiveReel(reel)}
              className="cc-card group bg-white rounded-[14px] sm:rounded-[20px] border border-[#131313]/10 shadow-[0_14px_38px_rgba(19,19,19,0.06)] hover:shadow-[0_26px_60px_rgba(19,19,19,0.14)] hover:border-[#FFD200] hover:-translate-y-2 transition-all duration-300 overflow-hidden cursor-pointer flex flex-col"
            >
              {/* Tall Portrait Video Thumbnail */}
              <div className="relative aspect-[9/14] w-full bg-[#111111] overflow-hidden">
                <img
                  src={reel.image}
                  alt={reel.title}
                  decoding="async"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />

                {/* Subtle dark vignette for crisp play button & badges */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/30 via-black/15 to-black/45"
                />

                {/* Top Tag & Views */}
                <div className="absolute top-2 left-2 right-2 sm:top-3.5 sm:left-3.5 sm:right-3.5 flex items-center justify-between gap-1.5 sm:gap-2">
                  <span className="rounded-full bg-black/70 backdrop-blur-md border border-white/20 px-2 sm:px-3 py-0.5 sm:py-1 font-ui text-[8.5px] sm:text-[10px] font-bold uppercase tracking-[0.08em] sm:tracking-[0.12em] text-[#FFD200] truncate">
                    {reel.tag}
                  </span>
                  <span className="hidden min-[420px]:inline-block shrink-0 rounded-full bg-white/90 px-2 sm:px-2.5 py-0.5 sm:py-1 font-ui text-[8.5px] sm:text-[10px] font-bold text-[#131313]">
                    {reel.views}
                  </span>
                </div>

                {/* Centered Luxury Gold Play Button with subtle pulse ring */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="relative flex items-center justify-center">
                    <span
                      aria-hidden="true"
                      className="absolute w-16 h-16 sm:w-20 sm:h-20 rounded-full border border-[#FFD200]/60 scale-90 opacity-0 group-hover:scale-125 group-hover:opacity-100 transition-all duration-500"
                    />
                    <span className="relative w-11 h-11 sm:w-16 sm:h-16 rounded-full bg-[#FFD200] group-hover:bg-[#131313] text-[#131313] group-hover:text-[#FFD200] border-2 border-[#131313]/15 group-hover:border-[#FFD200] shadow-[0_12px_30px_rgba(0,0,0,0.38)] flex items-center justify-center transition-all duration-300 group-hover:scale-110">
                      <Play size={18} fill="currentColor" strokeWidth={1.6} className="ml-0.5 sm:w-[22px] sm:h-[22px]" />
                    </span>
                  </span>
                </div>
              </div>

              {/* Clean White Footer matching reference */}
              <div className="px-3 py-3 sm:px-5 sm:py-4.5 border-t border-[#131313]/8 flex items-center justify-between gap-2 sm:gap-3 bg-white">
                <div className="min-w-0">
                  <h3 className="text-[12.5px] sm:text-[15.5px] font-bold text-[#131313] leading-snug truncate group-hover:text-[#9A6C00] transition-colors">
                    {reel.title}
                  </h3>
                  <p className="mt-0.5 text-[11px] sm:text-[13px] font-normal text-[#69727D] truncate">
                    {reel.subtitle}
                  </p>
                </div>

                <span className="hidden sm:flex w-8 h-8 rounded-full bg-[#F6F5F0] group-hover:bg-[#FFD200] text-[#131313] items-center justify-center shrink-0 transition-colors duration-250">
                  <ArrowUpRight size={15} strokeWidth={2.4} />
                </span>
              </div>
            </article>
          ))}
        </div>

        {/* Centered CTA Button */}
        <div className="mt-10 sm:mt-14 text-center">
          <a
            href="#portfolio"
            onClick={(e) => {
              e.preventDefault();
              onNavigate?.('#portfolio');
            }}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-[10px] bg-[#131313] hover:bg-[#FFD200] text-[#FFD200] hover:text-[#131313] px-6 sm:px-8 py-3.5 sm:py-4 text-[13px] sm:text-[13.5px] font-bold tracking-[0.04em] shadow-[0_12px_30px_rgba(19,19,19,0.16)] transition-all duration-300 hover:scale-[1.03]"
          >
            <span>View More Video Projects</span>
            <ArrowUpRight size={17} strokeWidth={2.4} />
          </a>
        </div>
      </div>

      {/* Interactive Video Reel Lightbox Modal */}
      <AnimatePresence>
        {activeReel && (
          <motion.div
            key="reel-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setActiveReel(null)}
            className="fixed inset-0 z-[90] bg-black/85 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.95 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl max-h-[90svh] overflow-y-auto bg-[#0F0F11] rounded-[20px] sm:rounded-[22px] border border-[#FFD200]/35 shadow-2xl text-white my-auto"
              style={{ fontFamily: "'Outfit', sans-serif" }}
            >
              <div className="relative aspect-video w-full bg-black">
                <video
                  src={SHOWREEL_MEDIA.videoSrc}
                  poster={activeReel.image}
                  controls
                  autoPlay
                  playsInline
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => setActiveReel(null)}
                  aria-label="Close video preview"
                  className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-black/80 border border-white/25 text-white hover:bg-[#FFD200] hover:text-black flex items-center justify-center transition-colors cursor-pointer"
                >
                  <X size={18} strokeWidth={2.4} />
                </button>
              </div>

              <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2.5 mb-1.5">
                    <span className="rounded-full bg-[#FFD200] text-[#131313] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.1em]">
                      {activeReel.tag}
                    </span>
                    <span className="text-xs font-semibold text-white/70">{activeReel.views}</span>
                  </div>
                  <h3 className="text-xl font-bold text-white">{activeReel.title}</h3>
                  <p className="text-sm text-white/65">{activeReel.subtitle}</p>
                </div>

                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    setActiveReel(null);
                    onNavigate?.('#contact');
                  }}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#FFD200] hover:bg-white text-[#131313] px-6 py-3 text-xs font-bold uppercase tracking-[0.1em] transition-colors shrink-0"
                >
                  Produce Similar
                  <ArrowUpRight size={15} strokeWidth={2.5} />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
