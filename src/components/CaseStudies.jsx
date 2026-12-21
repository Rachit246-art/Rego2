import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';
import { CASE_STUDIES } from '../assets/assetsConfig';
import { gsap, EASE_EDITORIAL, prefersReducedMotion } from '../animations/gsapConfig';
import {
  animateClipReveal,
  animateScrollParallax,
  animateSplitLines,
} from '../animations/scrollAnimations';

function CaseCard({ project, onOpen, onHoverChange }) {
  return (
    <article
      className="case-card group cursor-pointer"
      onClick={() => onOpen(project)}
      onMouseEnter={() => onHoverChange(true)}
      onMouseLeave={() => onHoverChange(false)}
    >
      <div className="case-media-reveal clip-reveal-media relative aspect-[16/10] w-full bg-[#131313] border-2 border-[#131313] overflow-hidden">
        <img
          src={project.image}
          alt={project.imageAlt}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <span className="absolute top-4 left-4 bg-white border-2 border-[#131313] shadow-[3px_3px_0px_#131313] px-3 py-1 font-ui text-[11px] font-bold uppercase tracking-[0.12em] text-[#131313]">
          {project.category}
        </span>
        <span className="absolute bottom-4 right-4 bg-[#FC7942] border-2 border-[#131313] shadow-[3px_3px_0px_#131313] px-3 py-1 font-ui text-xs font-bold uppercase tracking-[0.06em] text-[#131313]">
          {project.impact}
        </span>
      </div>

      <div className="pt-5 sm:pt-6">
        <h3 className="case-title font-editorial text-[clamp(1.65rem,2.75vw,2.6rem)] font-semibold leading-[1.18] tracking-[-0.02em] text-[#131313] group-hover:underline decoration-[3px] underline-offset-4">
          {project.title}
        </h3>

        <div className="mt-4 flex items-center justify-between gap-4 border-t border-[#131313]/30 pt-3.5">
          <span className="text-link-dark">
            Read More
            <ArrowUpRight size={16} strokeWidth={2.5} className="btn-arrow" />
          </span>
          <span className="font-ui text-xs font-bold tracking-[0.16em] text-[#131313]/75">
            {project.year}
          </span>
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

  const leftProjects = CASE_STUDIES.filter((p) => p.column === 'left');
  const rightProjects = CASE_STUDIES.filter((p) => p.column === 'right');

  useEffect(() => {
    const handleMove = (e) => {
      if (!cursorRef.current) return;
      cursorRef.current.style.left = `${e.clientX}px`;
      cursorRef.current.style.top = `${e.clientY}px`;
    };
    window.addEventListener('pointermove', handleMove, { passive: true });
    return () => window.removeEventListener('pointermove', handleMove);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const headingLines = sectionRef.current.querySelectorAll('.cases-heading-line');
      animateSplitLines(headingLines, {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 82%',
          once: true,
        },
      });

      const cards = sectionRef.current.querySelectorAll('.case-card');
      cards.forEach((card) => {
        const media = card.querySelector('.case-media-reveal');
        const title = card.querySelector('.case-title');

        if (media) {
          animateClipReveal(media, {
            trigger: card,
            start: 'top 85%',
            duration: 1.0,
            direction: 'up',
            scaleFrom: 1.12,
          });
        }

        if (title && !prefersReducedMotion()) {
          gsap.fromTo(
            title,
            { y: 24, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.72,
              ease: EASE_EDITORIAL,
              scrollTrigger: {
                trigger: card,
                start: 'top 78%',
                once: true,
              },
            }
          );
        }
      });

      // Decorative Neo-Brutalist Parallax Shapes (desktop only)
      const mm = gsap.matchMedia();
      mm.add('(min-width: 1024px)', () => {
        animateScrollParallax('.shape-cross', {
          trigger: sectionRef.current,
          y: 120,
          rotation: 42,
        });
        animateScrollParallax('.shape-wedge', {
          trigger: sectionRef.current,
          y: -110,
          rotation: -18,
        });
        animateScrollParallax('.shape-rect', {
          trigger: sectionRef.current,
          y: -130,
          rotation: 26,
        });
      });

      return () => mm.revert();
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
      className="relative bg-[#FFD200] py-20 sm:py-28 md:py-32 overflow-x-clip border-y-2 border-[#131313]"
    >
      {/* Floating Neo-Brutalist Parallax Shapes (strictly hidden on small screens to avoid overlap) */}
      <svg
        aria-hidden="true"
        className="shape-cross hidden lg:block pointer-events-none select-none absolute top-14 right-[4%] w-24 h-24 xl:w-28 xl:h-28 z-0"
        viewBox="0 0 120 120"
        fill="none"
      >
        <path
          d="M44 10H76V44H110V76H76V110H44V76H10V44H44V10Z"
          fill="#FFD200"
          stroke="#131313"
          strokeWidth="5"
          strokeLinejoin="miter"
        />
      </svg>

      <svg
        aria-hidden="true"
        className="shape-wedge hidden lg:block pointer-events-none select-none absolute top-[46%] left-[-18px] w-24 h-28 xl:w-28 xl:h-32 z-0"
        viewBox="0 0 120 140"
        fill="none"
      >
        <path
          d="M10 10C75 10 110 45 110 110L10 130V10Z"
          fill="#FC7942"
          stroke="#131313"
          strokeWidth="5"
        />
      </svg>

      <div
        aria-hidden="true"
        className="shape-rect hidden lg:block pointer-events-none select-none absolute bottom-32 right-[-20px] w-24 h-16 xl:w-28 xl:h-20 bg-[#7E91FF] border-[4px] border-[#131313] shadow-[5px_5px_0px_#131313] rotate-[-14deg] z-0"
      />

      {/* Custom Desktop Hover Cursor */}
      <div
        ref={cursorRef}
        className={`project-cursor hidden lg:flex items-center justify-center w-20 h-20 rounded-full bg-[#131313] border-2 border-[#FFD200] text-[#FFD200] font-ui text-xs font-bold uppercase tracking-[0.14em] ${
          cursorActive ? 'is-active' : ''
        }`}
        aria-hidden="true"
      >
        View ↗
      </div>

      <div className="site-container-narrow relative z-10">
        <div className="text-center mb-14 sm:mb-20">
          <p className="font-ui text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-[#131313] mb-4">
            Selected Campaigns
          </p>
          <h2 className="section-heading">
            <span className="split-line-outer">
              <span className="split-line-inner cases-heading-line">CASE STUDIES</span>
            </span>
          </h2>
        </div>

        {/* Asymmetric 2-Column Vertical Masonry Stack matching Unico Graphix */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16 items-start">
          <div className="space-y-12 lg:space-y-16">
            {leftProjects.map((project) => (
              <CaseCard
                key={project.id}
                project={project}
                onOpen={setSelectedProject}
                onHoverChange={setCursorActive}
              />
            ))}
          </div>

          <div className="space-y-12 lg:space-y-16 md:mt-20">
            {rightProjects.map((project) => (
              <CaseCard
                key={project.id}
                project={project}
                onOpen={setSelectedProject}
                onHoverChange={setCursorActive}
              />
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 sm:mt-20 text-center">
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              onNavigate?.('#contact');
            }}
            className="btn-brutal-white"
          >
            View All Projects
            <ArrowUpRight size={18} strokeWidth={2.5} className="btn-arrow" />
          </a>
        </div>
      </div>

      {/* Case Study Quick-View Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            key="case-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-[90] bg-[#131313]/75 backdrop-blur-[3px] flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          >
            <motion.div
              initial={{ opacity: 0, y: 28, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.96 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-3xl bg-white border-[3px] border-[#131313] shadow-[10px_10px_0px_#131313] overflow-hidden my-auto"
            >
              <div className="relative aspect-[16/9] w-full bg-[#131313] border-b-2 border-[#131313]">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.imageAlt}
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close case study details"
                  className="absolute top-4 right-4 w-10 h-10 bg-white border-2 border-[#131313] shadow-[3px_3px_0px_#131313] flex items-center justify-center text-[#131313] hover:bg-[#FFD200] cursor-pointer"
                >
                  <X size={20} strokeWidth={2.5} />
                </button>
              </div>

              <div className="p-6 sm:p-9">
                <div className="flex flex-wrap items-center gap-3 mb-4">
                  <span className="bg-[#FFD200] border border-[#131313] px-2.5 py-1 font-ui text-[11px] font-bold uppercase tracking-[0.12em]">
                    {selectedProject.category}
                  </span>
                  <span className="bg-[#FC7942] border border-[#131313] px-2.5 py-1 font-ui text-[11px] font-bold uppercase tracking-[0.08em]">
                    {selectedProject.impact}
                  </span>
                  <span className="font-ui text-xs font-bold text-[#69727D]">
                    {selectedProject.year}
                  </span>
                </div>

                <h3 className="font-editorial text-2xl sm:text-3xl font-bold text-[#131313]">
                  {selectedProject.title}
                </h3>
                <p className="mt-4 font-display text-base sm:text-lg leading-relaxed text-[#1F2124]">
                  {selectedProject.summary}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {selectedProject.deliverables.map((item) => (
                    <span
                      key={item}
                      className="border border-[#131313] bg-[#FFFDF4] px-3 py-1.5 font-ui text-xs font-semibold text-[#131313]"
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
                    className="btn-brutal-orange"
                  >
                    Start a Similar Campaign
                    <ArrowUpRight size={17} strokeWidth={2.5} />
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
