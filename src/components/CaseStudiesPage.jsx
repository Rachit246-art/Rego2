import { useEffect, useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { DETAILED_CASE_STUDIES } from '../data/caseStudiesData';
import {
  gsap,
  EASE_EDITORIAL,
  REVEAL_START,
  prefersReducedMotion,
} from '../animations/gsapConfig';

export default function CaseStudiesPage({ onNavigate }) {
  const pageRef = useRef(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (prefersReducedMotion()) return;

      gsap.fromTo(
        '.csp-header-item',
        { y: 16, opacity: 0.2 },
        { y: 0, opacity: 1, duration: 0.42, stagger: 0.045, ease: EASE_EDITORIAL }
      );

      gsap.fromTo(
        '.csp-card',
        { y: 18, opacity: 0.2 },
        {
          y: 0,
          opacity: 1,
          duration: 0.4,
          stagger: 0.035,
          ease: EASE_EDITORIAL,
          scrollTrigger: {
            trigger: '.csp-grid',
            start: REVEAL_START,
            once: true,
            fastScrollEnd: true,
          },
        }
      );
    }, pageRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={pageRef}
      className="bg-white text-[#131313] min-h-screen"
      style={{ fontFamily: "'Outfit', 'Satoshi', sans-serif" }}
    >
      {/* 1. BLACK & GOLD TOP HERO STRIP */}
      <section
        aria-label="Case Studies Hero"
        className="relative overflow-hidden pt-[108px] pb-10 sm:pt-[138px] sm:pb-14 text-center"
        style={{
          background: 'linear-gradient(125deg, #050506 0%, #151005 55%, #281D03 100%)',
        }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#FFD200]/0 via-[#FFD200]/80 to-[#FFD200]/0"
        />
        <div className="relative z-10 w-full max-w-[900px] mx-auto px-4 sm:px-8">
          <div className="csp-header-item inline-flex items-center gap-2 text-[11px] sm:text-[12px] font-bold uppercase tracking-[0.22em] text-white/65 mb-3">
            <a
              href="#hero"
              onClick={(e) => {
                e.preventDefault();
                onNavigate?.('#hero');
              }}
              className="hover:text-[#FFD200] transition-colors"
            >
              Home
            </a>
            <span className="text-[#FFD200]">/</span>
            <span className="text-[#FFD200]">Case Studies</span>
          </div>

          <h1 className="csp-header-item text-[clamp(2rem,4.6vw,3.35rem)] font-extrabold tracking-[-0.025em] leading-[1.08] text-white">
            Real Results. <span className="text-[#FFD200]">Real Business Growth.</span>
          </h1>

          <p className="csp-header-item mt-3 text-[14px] sm:text-[16px] font-light leading-[1.64] text-white/78 max-w-2xl mx-auto">
            Discover how Regortz has helped businesses across Bengaluru and India grow through
            AI-driven marketing, high-converting websites, CGI advertising, and creative branding.
          </p>
        </div>
      </section>

      {/* 2. CLEAN 3×3 WHITE STAT-CARD GRID (Reference Style in Regortz Theme) */}
      <section className="py-10 sm:py-16 md:py-20 bg-white">
        <div className="w-full max-w-[1160px] mx-auto px-4 sm:px-8">
          <div className="csp-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 items-stretch">
            {DETAILED_CASE_STUDIES.map((cs) => (
              <article
                key={cs.slug}
                onClick={() => onNavigate?.(`#/case-studies/${cs.slug}`)}
                className={`csp-card group relative h-full flex flex-col bg-white rounded-[14px] p-4 sm:p-6 cursor-pointer transition-all duration-300 hover:-translate-y-1.5 active:scale-[0.99] hover:shadow-[0_22px_48px_rgba(19,19,19,0.12)] ${
                  cs.featured
                    ? 'border-2 border-[#FFD200] shadow-[0_10px_28px_rgba(255,210,0,0.18)]'
                    : 'border border-[#131313]/14 hover:border-[#FFD200]'
                }`}
              >
                {cs.featured && (
                  <span className="absolute -top-2.5 right-4 rounded-[4px] bg-[#131313] text-[#FFD200] px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-[0.08em] shadow-sm">
                    New
                  </span>
                )}

                {/* Brand Wordmark */}
                <div className="flex items-center justify-between gap-2 pb-3.5 sm:pb-4 border-b border-[#131313]/8">
                  <span className="text-[1rem] sm:text-[1.15rem] font-black tracking-[0.12em] text-[#131313] group-hover:text-[#9A6C00] transition-colors">
                    {cs.brand}
                  </span>
                  <span className="w-7 h-7 rounded-full bg-[#F9F8F5] group-hover:bg-[#FFD200] text-[#131313] flex items-center justify-center transition-all duration-300 group-hover:scale-110">
                    <ArrowUpRight size={14} strokeWidth={2.5} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>

                {/* 2 Prominent KPI Stats Side-by-Side */}
                <div className="mt-4 sm:mt-5 grid grid-cols-2 gap-3 pb-4 sm:pb-5 border-b border-[#131313]/8">
                  {cs.cardStats.map((stat) => (
                    <div key={stat.label}>
                      <p className="text-[1.2rem] sm:text-[1.55rem] font-extrabold leading-none text-[#131313] tabular-nums flex items-center gap-1">
                        <span>{stat.value}</span>
                        <span className="text-[#C99200] text-[0.95rem] sm:text-[1rem] transition-transform duration-300 group-hover:-translate-y-0.5" aria-hidden="true">
                          ↑
                        </span>
                      </p>
                      <p className="mt-1.5 text-[10.5px] sm:text-[11.5px] font-medium leading-[1.35] text-[#69727D]">
                        {stat.label}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Service Tags */}
                <div className="mt-4 flex flex-wrap items-center gap-2">
                  {cs.tags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center gap-1.5 text-[9.5px] sm:text-[10px] font-extrabold uppercase tracking-[0.08em] text-[#131313]/80"
                    >
                      <span className="w-1.5 h-1.5 rounded-[1px] bg-[#FFD200] border border-[#131313]/30" />
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Title */}
                <h2 className="mt-2.5 text-[1rem] sm:text-[1.06rem] font-bold leading-[1.35] text-[#131313] group-hover:text-[#9A6C00] transition-colors">
                  {cs.title}
                </h2>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. BOTTOM BLACK & GOLD CTA BAND */}
      <section
        className="py-14 sm:py-18 text-center border-t border-[#FFD200]/30"
        style={{
          background: 'linear-gradient(115deg, #070708 0%, #1B1404 55%, #070708 100%)',
        }}
      >
        <div className="w-full max-w-2xl mx-auto px-4 sm:px-8">
          <h2 className="text-[clamp(1.75rem,3.4vw,2.6rem)] font-extrabold text-white">
            Ready to write your <span className="text-[#FFD200]">success story?</span>
          </h2>
          <p className="mt-3 text-[15px] font-light text-white/75">
            Let&apos;s build a measurable campaign roadmap tailored to your brand goals.
          </p>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              onNavigate?.('#contact');
            }}
            className="mt-7 inline-flex items-center justify-center gap-2 rounded-full bg-[#FFD200] hover:bg-white text-[#131313] px-8 py-3.5 text-[13px] font-extrabold uppercase tracking-[0.12em] transition-all duration-200 hover:scale-[1.03]"
          >
            <span>Start a Project</span>
            <ArrowUpRight size={16} strokeWidth={2.5} />
          </a>
        </div>
      </section>
    </div>
  );
}
