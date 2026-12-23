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
          className="pointer-events-none absolute bottom-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#FFCC00]/0 via-[#FFCC00]/80 to-[#FFCC00]/0"
        />
        <div className="relative z-10 w-full max-w-[900px] mx-auto px-4 sm:px-8">
          <div className="csp-header-item inline-flex items-center gap-2 text-[11px] sm:text-[12px] font-bold uppercase tracking-[0.22em] text-white/65 mb-3">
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
            <span className="text-[#FFCC00]">Case Studies</span>
          </div>

          <h1 className="csp-header-item text-[clamp(2rem,4.6vw,3.35rem)] font-extrabold tracking-[-0.025em] leading-[1.08] text-white">
            Real Results. <span className="text-[#FFCC00]">Real Business Growth.</span>
          </h1>

          <p className="csp-header-item mt-3 text-[14px] sm:text-[16px] font-light leading-[1.64] text-white/78 max-w-2xl mx-auto">
            Discover how Regortz has helped businesses across Bengaluru and India grow through
            AI-driven marketing, high-converting websites, CGI advertising, and creative branding.
          </p>
        </div>
      </section>

      {/* 2. PREMIUM 3×3 VISUAL CASE STUDY GRID */}
      <section className="py-12 sm:py-16 md:py-24 bg-[#F7F5F0]">
        <div className="w-full max-w-[1260px] mx-auto px-4 sm:px-8">
          <div className="csp-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7 items-stretch">
            {DETAILED_CASE_STUDIES.map((cs) => (
              <article
                key={cs.slug}
                onClick={() => onNavigate?.(`#/case-studies/${cs.slug}`)}
                className={`csp-card group relative h-full flex flex-col bg-white rounded-[20px] overflow-hidden cursor-pointer transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_26px_58px_rgba(19,19,19,0.14)] ${
                  cs.featured
                    ? 'border-2 border-[#FFCC00] shadow-[0_14px_34px_rgba(255,204,0,0.2)]'
                    : 'border border-[#131313]/10 shadow-[0_12px_30px_rgba(19,19,19,0.06)] hover:border-[#FFCC00]'
                }`}
              >
                {/* Top 16:10 Campaign Visual */}
                <div className="relative aspect-[16/10] w-full bg-[#111111] overflow-hidden shrink-0">
                  <img
                    src={cs.image}
                    alt={`${cs.brand} — ${cs.title}`}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-black/25"
                  />

                  {/* Top-left Brand Pill */}
                  <span className="absolute top-3.5 left-3.5 rounded-full bg-white/95 backdrop-blur-md px-3.5 py-1 text-[10.5px] font-black uppercase tracking-[0.14em] text-[#131313] shadow-sm">
                    {cs.brand}
                  </span>

                  {/* Top-right Featured Badge */}
                  {cs.featured && (
                    <span className="absolute top-3.5 right-3.5 rounded-full bg-[#FFCC00] text-[#131313] px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.12em] shadow-md">
                      Featured
                    </span>
                  )}

                  {/* Bottom-left Industry Pill */}
                  <span className="absolute bottom-3.5 left-3.5 rounded-full bg-black/70 backdrop-blur-md border border-white/15 px-3 py-1 text-[10.5px] font-medium text-white/95">
                    {cs.industry}
                  </span>
                </div>

                {/* Card Body */}
                <div className="flex-1 flex flex-col p-5 sm:p-6">
                  {/* Service Tags */}
                  <div className="flex flex-wrap items-center gap-2">
                    {cs.tags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#F7F5F0] border border-[#131313]/10 px-2.5 py-0.5 text-[9.5px] font-extrabold uppercase tracking-[0.08em] text-[#131313]/85"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#FFCC00]" />
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Title */}
                  <h2 className="mt-3 text-[1.08rem] sm:text-[1.16rem] font-bold leading-[1.32] text-[#131313] group-hover:text-[#9A6C00] transition-colors">
                    {cs.title}
                  </h2>

                  {/* Side-by-Side KPI Metrics Box */}
                  <div className="mt-4 grid grid-cols-2 gap-3 rounded-[14px] bg-[#F7F5F0] border border-[#131313]/8 p-3.5">
                    {cs.cardStats.map((stat) => (
                      <div key={stat.label}>
                        <p className="text-[1.25rem] sm:text-[1.42rem] font-extrabold leading-none text-[#131313] tabular-nums flex items-center gap-1">
                          <span>{stat.value}</span>
                          <span
                            className="text-[#C99200] text-[0.95rem] transition-transform duration-300 group-hover:-translate-y-0.5"
                            aria-hidden="true"
                          >
                            &uarr;
                          </span>
                        </p>
                        <p className="mt-1 text-[10.5px] font-medium leading-[1.3] text-[#5C646E]">
                          {stat.label}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Pinned Bottom Action Row */}
                  <div className="mt-auto pt-5">
                    <div className="pt-4 border-t border-[#131313]/10 flex items-center justify-between gap-3">
                      <span className="text-[11.5px] font-extrabold uppercase tracking-[0.14em] text-[#131313] group-hover:text-[#9A6C00] transition-colors">
                        Read Case Study
                      </span>
                      <span className="w-9 h-9 rounded-full bg-[#131313] text-[#FFCC00] group-hover:bg-[#FFCC00] group-hover:text-[#131313] flex items-center justify-center transition-all duration-300 group-hover:scale-105">
                        <ArrowUpRight
                          size={16}
                          strokeWidth={2.5}
                          className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                      </span>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. BOTTOM BLACK & GOLD CTA BAND */}
      <section
        className="py-14 sm:py-18 text-center border-t border-[#FFCC00]/30"
        style={{
          background: 'linear-gradient(115deg, #070708 0%, #1B1404 55%, #070708 100%)',
        }}
      >
        <div className="w-full max-w-2xl mx-auto px-4 sm:px-8">
          <h2 className="text-[clamp(1.75rem,3.4vw,2.6rem)] font-extrabold text-white">
            Ready to write your <span className="text-[#FFCC00]">success story?</span>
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
            className="mt-7 inline-flex items-center justify-center gap-2 rounded-full bg-[#FFCC00] hover:bg-white text-[#131313] px-8 py-3.5 text-[13px] font-extrabold uppercase tracking-[0.12em] transition-all duration-200 hover:scale-[1.03]"
          >
            <span>Start a Project</span>
            <ArrowUpRight size={16} strokeWidth={2.5} />
          </a>
        </div>
      </section>
    </div>
  );
}
