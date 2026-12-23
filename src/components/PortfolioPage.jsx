import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import HeroDodecahedrons from './HeroDodecahedrons';
import {
  gsap,
  EASE_EDITORIAL,
  REVEAL_START,
  prefersReducedMotion,
} from '../animations/gsapConfig';

const GALLERY_MODULES = import.meta.glob('../assets/gallery-images/*.{jpg,jpeg,png,webp}', {
  eager: true,
  import: 'default',
});

const CATEGORY_CYCLE = ['BRANDING', 'SOCIAL MEDIA', 'CAMPAIGNS', 'PRODUCTION'];
const FILTERS = ['ALL WORK', ...CATEGORY_CYCLE];

function buildGalleryItems() {
  return Object.entries(GALLERY_MODULES)
    .map(([path, src]) => {
      const filename = path.split('/').pop() || '';
      const numMatch = filename.match(/\d+/);
      const order = numMatch ? parseInt(numMatch[0], 10) : 999;
      return { path, filename, order, src };
    })
    .sort((a, b) => a.order - b.order || a.filename.localeCompare(b.filename))
    .map((item, idx) => ({
      id: `work-${item.filename}`,
      number: String(idx + 1).padStart(2, '0'),
      title: `Creative Work ${String(idx + 1).padStart(2, '0')}`,
      category: CATEGORY_CYCLE[idx % CATEGORY_CYCLE.length],
      src: item.src,
    }));
}

export default function PortfolioPage({ onNavigate }) {
  const pageRef = useRef(null);
  const items = useMemo(() => buildGalleryItems(), []);
  const [activeFilter, setActiveFilter] = useState('ALL WORK');
  const [lightboxIdx, setLightboxIdx] = useState(-1);

  const filteredItems =
    activeFilter === 'ALL WORK'
      ? items
      : items.filter((item) => item.category === activeFilter);

  const activeItem = lightboxIdx >= 0 ? filteredItems[lightboxIdx] : null;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (prefersReducedMotion()) return;

      gsap.fromTo(
        '.pfp-hero-item',
        { y: 18, opacity: 0.2 },
        { y: 0, opacity: 1, duration: 0.46, stagger: 0.05, ease: EASE_EDITORIAL }
      );

      gsap.fromTo(
        '.pfp-tile',
        { y: 16, opacity: 0.25 },
        {
          y: 0,
          opacity: 1,
          duration: 0.4,
          stagger: 0.015,
          ease: EASE_EDITORIAL,
          scrollTrigger: {
            trigger: '.pfp-grid',
            start: REVEAL_START,
            once: true,
            fastScrollEnd: true,
          },
        }
      );
    }, pageRef);

    return () => ctx.revert();
  }, [activeFilter]);

  useEffect(() => {
    document.body.style.overflow = activeItem ? 'hidden' : '';
    const onKeyDown = (e) => {
      if (!activeItem) return;
      if (e.key === 'Escape') setLightboxIdx(-1);
      if (e.key === 'ArrowRight') {
        setLightboxIdx((prev) => (prev + 1) % filteredItems.length);
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIdx((prev) => (prev - 1 + filteredItems.length) % filteredItems.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeItem, filteredItems.length]);

  const handleFilterChange = (cat) => {
    setActiveFilter(cat);
    setLightboxIdx(-1);
  };

  return (
    <div
      ref={pageRef}
      className="bg-white text-[#131313] min-h-screen"
      style={{ fontFamily: "'Outfit', 'Satoshi', sans-serif" }}
    >
      {/* 1. LUXURY PORTFOLIO HERO (Black & Gold) */}
      <section
        aria-label="Portfolio Hero"
        className="relative overflow-hidden pt-[108px] pb-10 sm:pt-[148px] sm:pb-16 md:pt-[160px] md:pb-18 text-center"
        style={{
          background: 'linear-gradient(125deg, #050506 0%, #141005 55%, #261C03 100%)',
        }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              'linear-gradient(to right, #FFCC00 1px, transparent 1px), linear-gradient(to bottom, #FFCC00 1px, transparent 1px)',
            backgroundSize: '56px 56px',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 -top-24 -translate-x-1/2 w-[560px] h-[300px] rounded-full bg-[#FFCC00]/22 blur-[110px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#FFCC00]/0 via-[#FFCC00]/80 to-[#FFCC00]/0"
        />
        <HeroDodecahedrons />

        <div className="relative z-10 w-full max-w-[960px] mx-auto px-4 sm:px-8">
          <div className="pfp-hero-item inline-flex items-center gap-2 text-[11px] sm:text-[12px] font-bold uppercase tracking-[0.22em] text-white/65 mb-4">
            <a
              href="#hero"
              onClick={(e) => {
                e.preventDefault();
                onNavigate?.('#hero');
              }}
              className="hover:text-[#FFCC00] transition-colors"
            >
              Home
            </a>
            <span className="text-[#FFCC00]">/</span>
            <span className="text-[#FFCC00]">Portfolio</span>
          </div>

          <h1 className="pfp-hero-item text-[clamp(2.1rem,6.5vw,4.75rem)] font-extrabold tracking-[-0.03em] leading-[1.02] text-white uppercase">
            Our <span className="text-[#FFCC00]">Portfolio</span>
          </h1>

          <p className="pfp-hero-item mt-4 text-[14.5px] sm:text-[17px] font-light leading-[1.68] text-white/78 max-w-2xl mx-auto">
            A curated gallery of branding, social media creatives, campaigns, and production
            visuals crafted by our Bengaluru studio.
          </p>

          <div className="pfp-hero-item mt-6 inline-flex items-center gap-2 rounded-full bg-white/[0.08] border border-[#FFCC00]/40 px-4 py-1.5 text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#FFCC00]">
            <span>{items.length} Creative Works</span>
          </div>
        </div>
      </section>

      {/* 2. FILTER BAR */}
      <section className="bg-[#F9F8F5] border-b border-[#131313]/10 py-5">
        <div className="w-full max-w-[1360px] mx-auto px-4 sm:px-8">
          <div
            role="tablist"
            aria-label="Filter portfolio gallery"
            className="flex items-center sm:justify-center gap-2.5 sm:gap-3 overflow-x-auto pb-1 no-scrollbar"
          >
            {FILTERS.map((cat) => {
              const active = activeFilter === cat;
              return (
                <button
                  key={cat}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => handleFilterChange(cat)}
                  className={`shrink-0 rounded-full px-4 sm:px-5 py-2 text-[11px] sm:text-[12px] font-bold uppercase tracking-[0.12em] border transition-all duration-200 cursor-pointer ${
                    active
                      ? 'bg-[#131313] text-[#FFCC00] border-[#131313] shadow-sm'
                      : 'bg-white text-[#131313]/80 border-[#131313]/15 hover:border-[#FFCC00] hover:bg-[#FFFDF4]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. MASONRY GALLERY GRID (Natural Aspect Ratios, White Theme) */}
      <section className="bg-white py-8 sm:py-16 md:py-20">
        <div className="w-full max-w-[1400px] mx-auto px-4 sm:px-8">
          <div className="pfp-grid columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4 sm:gap-5">
            {filteredItems.map((item, idx) => (
              <figure
                key={item.id}
                onClick={() => setLightboxIdx(idx)}
                className="pfp-tile group relative mb-4 sm:mb-5 break-inside-avoid rounded-[14px] sm:rounded-[16px] overflow-hidden border border-[#131313]/10 hover:border-[#FFCC00] bg-[#F9F8F5] shadow-[0_8px_22px_rgba(19,19,19,0.06)] hover:shadow-[0_20px_44px_rgba(19,19,19,0.14)] cursor-pointer transition-all duration-300"
              >
                <img
                  src={item.src}
                  alt={item.title}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-auto block transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                />

                {/* Hover Overlay */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                />

                <div className="absolute bottom-2.5 left-2.5 right-2.5 sm:bottom-3 sm:left-3 sm:right-3 flex items-center justify-between gap-2 opacity-0 group-hover:opacity-100 translate-y-1.5 group-hover:translate-y-0 transition-all duration-300">
                  <div className="min-w-0">
                    <span className="block text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.12em] text-[#FFCC00] truncate">
                      {item.category}
                    </span>
                    <span className="block text-[11.5px] sm:text-[13px] font-bold text-white leading-tight">
                      Work {item.number}
                    </span>
                  </div>
                  <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#FFCC00] text-[#131313] flex items-center justify-center shrink-0">
                    <Expand size={13} strokeWidth={2.4} />
                  </span>
                </div>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 4. BOTTOM CTA BAND (Black & Gold) */}
      <section
        className="py-14 sm:py-18 text-center border-t border-[#FFCC00]/30"
        style={{
          background: 'linear-gradient(115deg, #070708 0%, #1B1404 55%, #070708 100%)',
        }}
      >
        <div className="w-full max-w-2xl mx-auto px-4 sm:px-8">
          <h2 className="text-[clamp(1.75rem,3.4vw,2.6rem)] font-extrabold text-white">
            Want work like this for <span className="text-[#FFCC00]">your brand?</span>
          </h2>
          <p className="mt-3 text-[15px] font-light text-white/75">
            Let&apos;s plan your next campaign, identity refresh, or content shoot in Bengaluru.
          </p>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              onNavigate?.('#contact');
            }}
            className="mt-7 inline-flex items-center justify-center gap-2 rounded-full bg-[#FFCC00] hover:bg-white text-[#131313] px-8 py-3.5 text-[13px] font-extrabold uppercase tracking-[0.12em] transition-all duration-200 hover:scale-[1.03]"
          >
            <span>Start a Project</span>
            <ArrowUpRight size={16} strokeWidth={2.5} />
          </a>
        </div>
      </section>

      {/* FULL-SCREEN LIGHTBOX */}
      <AnimatePresence>
        {activeItem && (
          <motion.div
            key="pf-gallery-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIdx(-1)}
            className="fixed inset-0 z-[95] bg-black/92 backdrop-blur-md flex items-center justify-center p-3 sm:p-6"
          >
            <button
              type="button"
              onClick={() => setLightboxIdx(-1)}
              aria-label="Close preview"
              className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-white/10 hover:bg-[#FFCC00] text-white hover:text-[#131313] border border-white/25 flex items-center justify-center transition-colors cursor-pointer"
            >
              <X size={20} strokeWidth={2.4} />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIdx((prev) => (prev - 1 + filteredItems.length) % filteredItems.length);
              }}
              aria-label="Previous image"
              className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-black/70 hover:bg-[#FFCC00] text-white hover:text-[#131313] border border-white/25 flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft size={22} strokeWidth={2.4} />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIdx((prev) => (prev + 1) % filteredItems.length);
              }}
              aria-label="Next image"
              className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-black/70 hover:bg-[#FFCC00] text-white hover:text-[#131313] border border-white/25 flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight size={22} strokeWidth={2.4} />
            </button>

            <motion.div
              key={activeItem.id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="flex flex-col items-center max-w-5xl w-full px-8 sm:px-14"
            >
              <img
                src={activeItem.src}
                alt={activeItem.title}
                className="max-h-[70svh] sm:max-h-[78svh] w-auto max-w-full rounded-[12px] object-contain border border-white/15 shadow-2xl"
              />
              <div className="mt-4 flex flex-wrap items-center justify-center gap-3 text-xs sm:text-sm">
                <span className="rounded-full bg-[#FFCC00] text-[#131313] px-3 py-1 font-bold uppercase tracking-[0.1em]">
                  {activeItem.category}
                </span>
                <span className="text-white/75 font-semibold">
                  {lightboxIdx + 1} / {filteredItems.length}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
