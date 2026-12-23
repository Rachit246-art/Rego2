import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';
import {
  CASE_STUDIES,
  SERVICES,
} from '../assets/assetsConfig';
import { gsap, EASE_EDITORIAL, REVEAL_START, prefersReducedMotion } from '../animations/gsapConfig';

const PORTFOLIO_ITEMS = [
  {
    id: 'pf-aurelia',
    brand: 'AURELIA',
    brandStyle: 'tracking-[0.08em] sm:tracking-[0.12em] font-black text-[#FFCC00] text-[clamp(1.15rem,4.6vw,2.9rem)]',
    brandPosition: 'top',
    labelTop: 'Brand',
    labelBottom: 'Consultancy',
    category: 'BRAND CONSULTANCY',
    year: '2025',
    impact: '+240% Brand Recall',
    image: CASE_STUDIES[0].image,
    imageAlt: CASE_STUDIES[0].imageAlt,
    summary: CASE_STUDIES[0].summary,
    deliverables: CASE_STUDIES[0].deliverables,
  },
  {
    id: 'pf-spicecraft',
    brand: 'SpiceCraft',
    brandStyle: 'italic font-black tracking-[-0.03em] text-white text-[clamp(1.18rem,4.8vw,3rem)] drop-shadow-[0_4px_12px_rgba(0,0,0,0.45)]',
    brandPosition: 'top',
    labelTop: 'Branding',
    labelBottom: 'Exercise',
    category: 'BRAND CONSULTANCY',
    year: '2025',
    impact: '18M+ Organic Views',
    image: CASE_STUDIES[1].image,
    imageAlt: CASE_STUDIES[1].imageAlt,
    summary: CASE_STUDIES[1].summary,
    deliverables: CASE_STUDIES[1].deliverables,
  },
  {
    id: 'pf-kova',
    brand: 'KOVA',
    brandStyle: 'tracking-[0.14em] sm:tracking-[0.26em] font-bold text-[#FFCC00] text-[clamp(1.3rem,5vw,3.1rem)]',
    brandPosition: 'top',
    labelTop: 'Rebranding',
    labelBottom: 'Exercise',
    category: 'CGI & FILM',
    year: '2024',
    impact: '4.6× Launch ROAS',
    image: CASE_STUDIES[2].image,
    imageAlt: CASE_STUDIES[2].imageAlt,
    summary: CASE_STUDIES[2].summary,
    deliverables: CASE_STUDIES[2].deliverables,
  },
  {
    id: 'pf-brewline',
    brand: 'BREWLINE',
    brandStyle: 'tracking-[0.07em] sm:tracking-[0.14em] font-extrabold text-white text-[clamp(1.05rem,4.1vw,2.6rem)] drop-shadow-[0_4px_14px_rgba(0,0,0,0.6)]',
    brandPosition: 'center',
    labelTop: 'Branding',
    labelBottom: 'and Digital',
    category: 'BRAND CONSULTANCY',
    year: '2024',
    impact: '+175% Direct Orders',
    image: CASE_STUDIES[3].image,
    imageAlt: CASE_STUDIES[3].imageAlt,
    summary: CASE_STUDIES[3].summary,
    deliverables: CASE_STUDIES[3].deliverables,
  },
  {
    id: 'pf-pulse',
    brand: 'NEXORA',
    brandStyle: 'tracking-[0.1em] sm:tracking-[0.2em] font-black text-[#131313] bg-[#FFCC00] px-2.5 sm:px-4 py-0.5 sm:py-1 text-[clamp(0.95rem,3.6vw,2.2rem)]',
    brandPosition: 'top',
    labelTop: 'Branding',
    labelBottom: 'and Digital',
    category: 'DIGITAL & SOCIAL',
    year: '2025',
    impact: '3.8× Lead Velocity',
    image: SERVICES[0].image,
    imageAlt: SERVICES[0].imageAlt,
    summary:
      'Full-funnel social launch, paid acquisition design system, and high-converting visual language crafted for an ambitious tech-first consumer brand.',
    deliverables: ['Brand Identity', 'Social System', 'Paid Ads Suite', 'Performance Creative'],
  },
  {
    id: 'pf-frame',
    brand: 'ORBITA',
    brandStyle: 'tracking-[0.12em] sm:tracking-[0.24em] font-bold text-white text-[clamp(1.1rem,4.4vw,2.7rem)] drop-shadow-[0_4px_16px_rgba(0,0,0,0.65)]',
    brandPosition: 'top',
    labelTop: 'Rebranding',
    labelBottom: 'Exercise',
    category: 'CGI & FILM',
    year: '2024',
    impact: '12M+ Video Plays',
    image: SERVICES[1].image,
    imageAlt: SERVICES[1].imageAlt,
    summary:
      'End-to-end commercial film production, tabletop lighting direction, and digital launch rollout built to command instant category authority.',
    deliverables: ['Brand Film', 'Art Direction', 'Studio Shoot', 'Launch Cutdowns'],
  },
];

const CATEGORIES = ['BRAND CONSULTANCY', 'ALL WORK', 'CGI & FILM', 'DIGITAL & SOCIAL'];

function PortfolioDodecahedron({ positionStyle, scale = 1 }) {
  return (
    <div
      className="mil-animation"
      style={{
        display: 'inline-block',
        transform: `scale(${scale})`,
        transformOrigin: 'center center',
        ...positionStyle,
      }}
      aria-hidden="true"
    >
      <div className="mil-dodecahedron">
        {Array.from({ length: 12 }).map((_, i) => (
          <div key={i} className="mil-pentagon">
            {Array.from({ length: 5 }).map((__, j) => (
              <div key={j} />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function PortfolioGrid({ onNavigate }) {
  const sectionRef = useRef(null);
  const [activeCat, setActiveCat] = useState('ALL WORK');
  const [selected, setSelected] = useState(null);

  const visibleItems =
    activeCat === 'ALL WORK'
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === activeCat);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (prefersReducedMotion()) return;

      gsap.fromTo(
        '.pf-heading',
        { y: 22, opacity: 0.2 },
        {
          y: 0,
          opacity: 1,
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
        '.pf-card',
        { y: 20, opacity: 0.2 },
        {
          y: 0,
          opacity: 1,
          duration: 0.4,
          stagger: 0.035,
          ease: EASE_EDITORIAL,
          scrollTrigger: {
            trigger: '.pf-grid',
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
    document.body.style.overflow = selected ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [selected]);

  return (
    <section
      id="portfolio"
      ref={sectionRef}
      aria-label="Portfolio"
      className="relative bg-black py-16 sm:py-24 md:py-28 overflow-hidden"
    >
      {/* Pure Black + Floating Rotating Wireframe Dodecahedrons (same as Hero) */}
      <div className="mil-animation-frame" aria-hidden="true">
        <PortfolioDodecahedron
          scale={1.55}
          positionStyle={{ top: '2%', left: '4%', opacity: 0.24 }}
        />
        <PortfolioDodecahedron
          scale={1.35}
          positionStyle={{ top: '6%', right: '8%', opacity: 0.2 }}
        />
        <PortfolioDodecahedron
          scale={1.7}
          positionStyle={{ top: '34%', left: '42%', opacity: 0.14 }}
        />
        <PortfolioDodecahedron
          scale={1.45}
          positionStyle={{ top: '42%', left: '-2%', opacity: 0.18 }}
        />
        <PortfolioDodecahedron
          scale={1.85}
          positionStyle={{ top: '48%', right: '2%', opacity: 0.22 }}
        />
        <PortfolioDodecahedron
          scale={1.5}
          positionStyle={{ bottom: '-40px', left: '16%', opacity: 0.2 }}
        />
        <PortfolioDodecahedron
          scale={1.4}
          positionStyle={{ bottom: '-20px', right: '18%', opacity: 0.18 }}
        />
      </div>

      {/* Subtle top & bottom dark vignettes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-black to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black to-transparent"
      />

      <div className="relative z-10 w-full max-w-[1320px] mx-auto px-4 sm:px-8 lg:px-10">
        {/* Giant Condensed Left-Aligned PORTFOLIO Heading */}
        <h2
          className="pf-heading text-white text-left uppercase select-none"
          style={{
            fontFamily: "'Antonio', 'Outfit', sans-serif",
            fontSize: 'clamp(3.25rem, 13vw, 11.2rem)',
            fontWeight: 500,
            lineHeight: 0.9,
            letterSpacing: '0.008em',
          }}
        >
          PORTFOLIO
        </h2>

        {/* Pill Category Tabs matching reference emerald-border active pill */}
        <div
          role="tablist"
          aria-label="Portfolio categories"
          className="mt-8 sm:mt-14 md:mt-16 -mx-4 px-4 sm:mx-0 sm:px-0 flex items-center gap-2.5 sm:gap-5 overflow-x-auto pb-2 no-scrollbar"
        >
          {CATEGORIES.map((cat) => {
            const isActive = activeCat === cat;
            return (
              <button
                key={cat}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveCat(cat)}
                className={`shrink-0 rounded-full px-3.5 sm:px-5 py-1.5 min-h-[34px] font-ui text-[10.5px] sm:text-[13px] font-semibold uppercase tracking-[0.04em] border transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'bg-white text-[#323232] border-[#188758] hover:border-white hover:text-[#131313]'
                    : 'bg-transparent text-white border-white/75 hover:bg-white hover:text-[#131313] hover:border-white'
                }`}
                style={{ fontFamily: "'Outfit', 'Inter', sans-serif" }}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* 3-Column Desktop / 2-Column Mobile 3:4 Portrait Grid with Grayscale Hover */}
        <div className="pf-grid mt-6 sm:mt-11 grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-8 lg:gap-12">
          <AnimatePresence mode="popLayout">
            {visibleItems.map((item) => (
              <motion.article
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                onClick={() => setSelected(item)}
                className="pf-card group relative aspect-[3/4] rounded-[16px] sm:rounded-[25px] overflow-hidden bg-[#111111] cursor-pointer"
              >
                {/* Full-bleed image — transitions to grayscale on hover matching reference */}
                <img
                  src={item.image}
                  alt={item.imageAlt}
                  decoding="async"
                  className="absolute inset-0 w-full h-full object-cover transition-[filter] duration-500 ease-out group-hover:grayscale"
                />

                {/* Subtle top/bottom dark vignette for crisp wordmark & service label readability */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/75"
                />

                {/* Bold Cover Brand Wordmark */}
                <div
                  className={`pointer-events-none absolute inset-x-2 sm:inset-x-6 flex justify-center text-center transition-[filter] duration-500 group-hover:grayscale ${
                    item.brandPosition === 'center'
                      ? 'top-1/2 -translate-y-1/2'
                      : 'top-4 sm:top-9'
                  }`}
                >
                  <span
                    className={`leading-none max-w-full ${item.brandStyle}`}
                    style={{ fontFamily: "'Outfit', 'Clash Display', sans-serif" }}
                  >
                    {item.brand}
                  </span>
                </div>

                {/* Bottom-Left Two-Line White Service Label (stays crisp pure white on hover) */}
                <div
                  className="absolute bottom-3.5 left-3.5 sm:bottom-7 sm:left-7 text-left text-white pointer-events-none"
                  style={{ fontFamily: "'Outfit', sans-serif" }}
                >
                  <span className="block text-[12.5px] sm:text-[18px] font-bold leading-[1.15]">
                    {item.labelTop}
                  </span>
                  <span className="block text-[11.5px] sm:text-[17px] font-light leading-[1.15] text-white/95">
                    {item.labelBottom}
                  </span>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Interactive Project Preview Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            key="pf-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[90] bg-black/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.96 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-3xl max-h-[90svh] overflow-y-auto bg-[#0F0F11] border border-white/20 rounded-[20px] text-white my-auto shadow-2xl"
              style={{ fontFamily: "'Outfit', sans-serif" }}
            >
              <div className="relative aspect-[16/9] w-full bg-black shrink-0">
                <img
                  src={selected.image}
                  alt={selected.imageAlt}
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="Close portfolio preview"
                  className="absolute top-3 right-3 sm:top-4 sm:right-4 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-black/80 border border-white/30 text-white flex items-center justify-center hover:bg-[#FFCC00] hover:text-black transition-colors cursor-pointer"
                >
                  <X size={19} strokeWidth={2.4} />
                </button>
              </div>

              <div className="p-5 sm:p-9">
                <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-3">
                  <span className="rounded-full bg-white text-[#131313] border border-[#188758] px-3 py-0.5 text-[10.5px] sm:text-[11px] font-semibold uppercase tracking-[0.06em]">
                    {selected.category}
                  </span>
                  <span className="rounded-full bg-[#FFCC00] text-black px-3 py-0.5 text-[10.5px] sm:text-[11px] font-bold uppercase tracking-[0.05em]">
                    {selected.impact}
                  </span>
                  <span className="text-xs font-medium text-white/60">{selected.year}</span>
                </div>

                <h3 className="text-xl sm:text-3xl font-bold text-white">
                  {selected.brand} — {selected.labelTop} {selected.labelBottom}
                </h3>
                <p className="mt-3 text-sm sm:text-base text-white/75 leading-relaxed">{selected.summary}</p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {selected.deliverables.map((d) => (
                    <span
                      key={d}
                      className="rounded-full border border-white/25 px-3 py-1 text-xs text-white/85"
                    >
                      {d}
                    </span>
                  ))}
                </div>

                <div className="mt-7">
                  <a
                    href="#contact"
                    onClick={(e) => {
                      e.preventDefault();
                      setSelected(null);
                      onNavigate?.('#contact');
                    }}
                    className="inline-flex items-center gap-2 rounded-full bg-[#FFCC00] hover:bg-[#FFD93B] text-black px-7 py-3 text-xs font-bold uppercase tracking-[0.12em] transition-colors"
                  >
                    Start a Similar Project
                    <ArrowUpRight size={16} strokeWidth={2.5} />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
