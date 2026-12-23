import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';
import { CASE_STUDIES } from '../assets/assetsConfig';
import { gsap, EASE_EDITORIAL, REVEAL_START, prefersReducedMotion } from '../animations/gsapConfig';
import { animateClipReveal } from '../animations/scrollAnimations';

function CaseStudyDodecahedron({ positionStyle, scale = 1 }) {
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
              <div key={j} style={{ borderTopColor: 'rgba(19, 19, 19, 0.65)' }} />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function CaseCard({ project, onOpen, onHoverChange }) {
  return (
    <article
      className="case-card group h-full flex flex-col bg-white rounded-[24px] border border-[#131313]/10 shadow-[0_20px_48px_rgba(19,19,19,0.13)] hover:shadow-[0_32px_72px_rgba(19,19,19,0.22)] hover:-translate-y-2 transition-all duration-300 overflow-hidden cursor-pointer"
      onClick={() => onOpen(project)}
      onMouseEnter={() => onHoverChange(true)}
      onMouseLeave={() => onHoverChange(false)}
    >
      {/* Top 16:10 Campaign Visual with Clip-Path Reveal */}
      <div className="case-media-reveal clip-reveal-media relative aspect-[16/10] w-full bg-[#111111] overflow-hidden shrink-0">
        <img
          src={project.image}
          alt={project.imageAlt}
          decoding="async"
          className="case-card-img w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/20"
        />

        {/* Top-left Category Pill */}
        <span className="absolute top-2.5 left-2.5 sm:top-4 sm:left-4 rounded-full bg-white/95 backdrop-blur-md px-2.5 sm:px-3.5 py-1 sm:py-1.5 font-ui text-[9.5px] sm:text-[10.5px] font-bold uppercase tracking-[0.1em] sm:tracking-[0.12em] text-[#131313] shadow-sm">
          {project.category}
        </span>

        {/* Top-right Year Pill */}
        <span className="absolute top-2.5 right-2.5 sm:top-4 sm:right-4 rounded-full bg-black/75 backdrop-blur-md border border-white/20 px-2.5 sm:px-3 py-0.5 sm:py-1 font-ui text-[10px] sm:text-[11px] font-bold tracking-[0.1em] text-white">
          {project.year}
        </span>

        {/* Bottom-right Impact Pill */}
        <span className="absolute bottom-2.5 right-2.5 sm:bottom-4 sm:right-4 rounded-full bg-[#131313] border border-[#FFCC00]/70 px-3 sm:px-4 py-1 sm:py-1.5 font-ui text-[10px] sm:text-[11.5px] font-bold uppercase tracking-[0.06em] text-[#FFCC00] shadow-lg">
          {project.impact}
        </span>
      </div>

      {/* Equal-Height Aligned Card Body */}
      <div className="flex-1 flex flex-col p-5 sm:p-8">
        <h3 className="text-[1.22rem] sm:text-[1.72rem] font-bold leading-[1.2] tracking-[-0.02em] text-[#131313] group-hover:text-[#9A6C00] transition-colors">
          {project.title}
        </h3>

        <p className="mt-2.5 sm:mt-3 text-[14px] sm:text-[15.5px] font-light leading-[1.65] text-[#1F2124]/75 line-clamp-2">
          {project.summary}
        </p>

        {/* Deliverable Pills */}
        <div className="mt-5 flex flex-wrap gap-2">
          {project.deliverables.slice(0, 3).map((item) => (
            <span
              key={item}
              className="rounded-full bg-[#F6F5F0] border border-[#131313]/10 px-3 py-1 text-[11.5px] font-semibold text-[#131313]/85"
            >
              {item}
            </span>
          ))}
        </div>

        {/* Pinned Bottom Action Row — identical baseline across every card */}
        <div className="mt-auto pt-6">
          <div className="pt-5 border-t border-[#131313]/10 flex items-center justify-between gap-4">
            <span className="text-[12px] font-bold uppercase tracking-[0.16em] text-[#131313] group-hover:text-[#9A6C00] transition-colors">
              Read Case Study
            </span>

            <span className="w-10 h-10 rounded-full bg-[#131313] text-[#FFCC00] flex items-center justify-center group-hover:bg-[#FFCC00] group-hover:text-[#131313] transition-all duration-300 group-hover:scale-105">
              <ArrowUpRight
                size={17}
                strokeWidth={2.5}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function CaseStudies({ onNavigate }) {
  const sectionRef = useRef(null);
  const cursorRef = useRef(null);
  const [cursorActive, setCursorActive] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    let rafId;
    let targetX = 0;
    let targetY = 0;
    let curX = 0;
    let curY = 0;

    const handleMove = (e) => {
      targetX = e.clientX;
      targetY = e.clientY;
    };

    const tick = () => {
      curX += (targetX - curX) * 0.18;
      curY += (targetY - curY) * 0.18;
      if (cursorRef.current) {
        cursorRef.current.style.left = `${curX}px`;
        cursorRef.current.style.top = `${curY}px`;
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    rafId = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener('pointermove', handleMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (!prefersReducedMotion()) {
        gsap.fromTo(
          '.cases-header-item',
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
      }

      const cards = sectionRef.current.querySelectorAll('.case-card');
      cards.forEach((card, idx) => {
        const media = card.querySelector('.case-media-reveal');
        if (media) {
          animateClipReveal(media, {
            trigger: card,
            start: REVEAL_START,
            duration: 0.44,
            direction: 'up',
            scaleFrom: 1.045,
          });
        }

        if (!prefersReducedMotion()) {
          gsap.fromTo(
            card,
            { y: 18, opacity: 0.2 },
            {
              y: 0,
              opacity: 1,
              duration: 0.4,
              delay: (idx % 2) * 0.035,
              ease: EASE_EDITORIAL,
              scrollTrigger: {
                trigger: card,
                start: REVEAL_START,
                once: true,
                fastScrollEnd: true,
              },
            }
          );
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    document.body.style.overflow = selectedProject ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [selectedProject]);

  return (
    <section
      id="case-studies"
      ref={sectionRef}
      aria-label="Case Studies"
      className="relative bg-[#FFCC00] py-14 sm:py-24 md:py-28 overflow-hidden border-y border-[#131313]/15"
      style={{ fontFamily: "'Outfit', 'Satoshi', sans-serif" }}
    >
      {/* Hero-style floating rotating wireframe dodecahedrons */}
      <div className="mil-animation-frame" aria-hidden="true">
        <CaseStudyDodecahedron
          scale={1.55}
          positionStyle={{ top: '2rem', left: '-2rem', opacity: 0.72 }}
        />
        <CaseStudyDodecahedron
          scale={1.4}
          positionStyle={{ top: '6%', right: '6%', opacity: 0.64 }}
        />
        <CaseStudyDodecahedron
          scale={1.65}
          positionStyle={{ top: '36%', left: '6%', opacity: 0.58 }}
        />
        <CaseStudyDodecahedron
          scale={1.5}
          positionStyle={{ top: '32%', right: '18%', opacity: 0.48 }}
        />
        <CaseStudyDodecahedron
          scale={1.85}
          positionStyle={{ top: '52%', right: '-3rem', opacity: 0.68 }}
        />
        <CaseStudyDodecahedron
          scale={1.5}
          positionStyle={{ bottom: '-3rem', left: '16%', opacity: 0.6 }}
        />
        <CaseStudyDodecahedron
          scale={1.35}
          positionStyle={{ bottom: '2rem', right: '22%', opacity: 0.52 }}
        />
      </div>

      {/* Subtle Luxury Architectural Grid Overlay (zero cartoon shapes) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #131313 1px, transparent 1px), linear-gradient(to bottom, #131313 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />

      {/* Soft Luminous Top Center Highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/2 -translate-x-1/2 w-[680px] h-[340px] rounded-full bg-white/30 blur-[100px]"
      />

      {/* Custom Smooth-Follow Desktop Hover Cursor */}
      <div
        ref={cursorRef}
        className={`project-cursor hidden lg:flex items-center justify-center w-20 h-20 rounded-full bg-[#131313] border-2 border-[#FFCC00] text-[#FFCC00] font-ui text-xs font-bold uppercase tracking-[0.14em] shadow-xl ${
          cursorActive ? 'is-active' : ''
        }`}
        aria-hidden="true"
      >
        View ↗
      </div>

      <div className="relative z-10 w-full max-w-[1320px] mx-auto px-4 sm:px-8 lg:px-10">
        {/* Perfectly Centered Luxury Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-16">
          <div className="cases-header-item inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#131313] shadow-md mb-4">
            <span className="w-2 h-2 rotate-45 bg-[#FFCC00] inline-block" />
            <span className="font-ui text-[11px] font-bold uppercase tracking-[0.22em] text-[#FFCC00]">
              Selected Campaigns
            </span>
          </div>

          <h2 className="cases-header-item text-[clamp(2rem,4.5vw,3.75rem)] font-extrabold tracking-[-0.03em] leading-[1.06] text-[#131313]">
            Case Studies
          </h2>

          <p className="cases-header-item mt-3.5 sm:mt-4 text-[14.5px] sm:text-[17px] font-normal leading-[1.65] text-[#131313]/80 max-w-xl mx-auto">
            Real campaigns engineered for measurable brand recall, viral reach, and commercial
            return across India.
          </p>
        </div>

        {/* Perfectly Aligned Equal-Height 2×2 Luxury Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 lg:gap-10 items-stretch">
          {CASE_STUDIES.map((project) => (
            <CaseCard
              key={project.id}
              project={project}
              onOpen={setSelectedProject}
              onHoverChange={setCursorActive}
            />
          ))}
        </div>

        {/* Centered Luxury Pill CTA */}
        <div className="mt-10 sm:mt-16 text-center">
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              onNavigate?.('#contact');
            }}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 rounded-full bg-[#131313] hover:bg-white text-[#FFCC00] hover:text-[#131313] px-7 sm:px-9 py-3.5 sm:py-4 font-ui text-[12px] sm:text-[12.5px] font-bold uppercase tracking-[0.16em] shadow-[0_14px_34px_rgba(19,19,19,0.22)] transition-all duration-300 hover:scale-[1.03]"
          >
            <span>View All Projects</span>
            <ArrowUpRight size={17} strokeWidth={2.5} />
          </a>
        </div>
      </div>

      {/* Luxury Case Study Quick-View Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            key="case-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-[90] bg-black/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.96 }}
              transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-3xl max-h-[90svh] overflow-y-auto bg-white rounded-[22px] sm:rounded-[24px] my-auto shadow-2xl border border-[#131313]/15"
              style={{ fontFamily: "'Outfit', sans-serif" }}
            >
              <div className="relative aspect-[16/9] w-full bg-[#111111] shrink-0">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.imageAlt}
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close case study details"
                  className="absolute top-3 right-3 sm:top-4 sm:right-4 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white text-[#131313] shadow-lg flex items-center justify-center hover:bg-[#FFCC00] transition-colors cursor-pointer"
                >
                  <X size={19} strokeWidth={2.5} />
                </button>
              </div>

              <div className="p-5 sm:p-9">
                <div className="flex flex-wrap items-center gap-3 mb-4">
                  <span className="rounded-full bg-[#FFCC00] text-[#131313] px-3 py-1 font-ui text-[11px] font-bold uppercase tracking-[0.12em]">
                    {selectedProject.category}
                  </span>
                  <span className="rounded-full bg-[#131313] text-[#FFCC00] px-3 py-1 font-ui text-[11px] font-bold uppercase tracking-[0.08em]">
                    {selectedProject.impact}
                  </span>
                  <span className="font-ui text-xs font-bold text-[#69727D]">
                    {selectedProject.year}
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-bold text-[#131313]">
                  {selectedProject.title}
                </h3>
                <p className="mt-4 text-base sm:text-lg font-light leading-relaxed text-[#1F2124]/85">
                  {selectedProject.summary}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {selectedProject.deliverables.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-[#131313]/15 bg-[#F9F8F5] px-3.5 py-1.5 text-xs font-semibold text-[#131313]"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                <div className="mt-8 flex flex-wrap gap-4">
                  <a
                    href="#contact"
                    onClick={(e) => {
                      e.preventDefault();
                      setSelectedProject(null);
                      onNavigate?.('#contact');
                    }}
                    className="inline-flex items-center gap-2 rounded-full bg-[#131313] hover:bg-[#FFCC00] text-[#FFCC00] hover:text-[#131313] px-7 py-3.5 font-ui text-xs font-bold uppercase tracking-[0.14em] transition-colors"
                  >
                    Start a Similar Campaign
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
