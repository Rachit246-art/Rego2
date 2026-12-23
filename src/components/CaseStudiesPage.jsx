import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  AlertTriangle,
  ArrowUpRight,
  ChevronDown,
  Lightbulb,
  ListChecks,
  TrendingUp,
} from 'lucide-react';
import HeroDodecahedrons from './HeroDodecahedrons';
import { DETAILED_CASE_STUDIES } from '../data/caseStudiesData';

export default function CaseStudiesPage({ onNavigate }) {
  const [expandedSlug, setExpandedSlug] = useState(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const toggleSteps = (slug) => {
    setExpandedSlug((prev) => (prev === slug ? null : slug));
  };

  return (
    <div
      className="bg-[#FAF9F5] text-[#131313] min-h-screen"
      style={{ fontFamily: "'Outfit', 'Satoshi', sans-serif" }}
    >
      {/* 1. BLACK & GOLD HERO */}
      <section
        aria-label="Case Studies Hero"
        className="relative overflow-hidden pt-[110px] pb-12 sm:pt-[140px] sm:pb-16 text-center border-b border-[#FFCC00]/30"
        style={{
          background: 'linear-gradient(125deg, #050506 0%, #151005 55%, #241903 100%)',
        }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              'linear-gradient(to right, #FFCC00 1px, transparent 1px), linear-gradient(to bottom, #FFCC00 1px, transparent 1px)',
            backgroundSize: '56px 56px',
          }}
        />
        <HeroDodecahedrons />

        <div className="relative z-10 w-full max-w-[880px] mx-auto px-4 sm:px-8">
          <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.22em] text-white/60 mb-3">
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

          <h1 className="text-[clamp(2.1rem,5vw,3.9rem)] font-extrabold tracking-[-0.03em] leading-[1.05] text-white">
            Real Problems. <span className="text-[#FFCC00]">Proven Impact.</span>
          </h1>
          <p className="mt-3 text-[14.5px] sm:text-[16.5px] font-light text-white/75 max-w-2xl mx-auto">
            Browse every brand transformation — the problem, how we solved it, the steps we took,
            and the measurable results achieved.
          </p>
        </div>
      </section>

      {/* 2. ALL CASE STUDIES VISIBLE — LUXURY STORY CARDS */}
      <section className="py-12 sm:py-18 lg:py-22 bg-[#F5F3EE]">
        <div className="w-full max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7 items-stretch">
            {DETAILED_CASE_STUDIES.map((cs, idx) => {
              const isOpen = expandedSlug === cs.slug;
              const allSteps = cs.approach.flatMap((a) => a.points || []);

              return (
                <article
                  key={cs.slug}
                  className="group h-full flex flex-col rounded-[22px] bg-white border border-[#131313]/10 hover:border-[#FFCC00] shadow-[0_14px_38px_rgba(19,19,19,0.06)] hover:shadow-[0_26px_64px_rgba(19,19,19,0.14)] hover:-translate-y-1.5 overflow-hidden transition-all duration-300"
                >
                  {/* Compact Visual Header */}
                  <div className="relative aspect-[16/9] bg-[#111111] overflow-hidden shrink-0">
                    <img
                      src={cs.image}
                      alt={`${cs.brand} — ${cs.title}`}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-black/88 via-black/30 to-black/15"
                    />
                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#FFCC00] text-[#131313] px-2.5 py-0.5 text-[10px] font-black uppercase tracking-[0.1em]">
                        <span>{String(idx + 1).padStart(2, '0')}</span>
                        <span className="opacity-45">·</span>
                        <span>{cs.brand}</span>
                      </span>
                      <span className="rounded-full bg-black/70 backdrop-blur-md border border-white/20 px-2.5 py-0.5 text-[10px] font-bold text-white/95">
                        {cs.duration}
                      </span>
                    </div>

                    <div className="absolute bottom-3 left-3.5 right-3.5 text-white">
                      <p className="text-[9.5px] font-bold uppercase tracking-[0.16em] text-[#FFCC00] truncate">
                        {cs.industry}
                      </p>
                      <h2 className="mt-0.5 text-[1rem] sm:text-[1.08rem] font-extrabold leading-[1.22] line-clamp-2">
                        {cs.title}
                      </h2>
                    </div>
                  </div>

                  {/* Luxury KPI Strip with Hairline Dividers */}
                  <div className="bg-[#0A0A0C] text-white px-2 py-3.5 grid grid-cols-3 divide-x divide-white/12 text-center border-b-2 border-[#FFCC00] shrink-0">
                    {cs.heroStats.map((st) => (
                      <div key={st.label} className="px-1.5">
                        <p className="text-[1.08rem] sm:text-[1.22rem] font-extrabold text-[#FFCC00] leading-none tabular-nums">
                          {st.value}
                        </p>
                        <p className="mt-1 text-[9px] font-medium uppercase tracking-[0.06em] text-white/65 leading-tight line-clamp-1">
                          {st.label}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Card Storytelling Body */}
                  <div className="flex-1 flex flex-col p-5 space-y-3">
                    {/* Problem — Minimalist Obsidian Accent */}
                    <div className="rounded-[12px] bg-[#FAF9F5] border border-[#131313]/8 border-l-[3px] border-l-[#131313] px-3.5 py-2.5 flex items-start gap-2.5">
                      <AlertTriangle size={14} className="text-[#131313]/75 shrink-0 mt-0.5" />
                      <div className="min-w-0">
                        <p className="text-[9.5px] font-extrabold uppercase tracking-[0.16em] text-[#131313]/65">
                          The Problem
                        </p>
                        <p className="mt-0.5 text-[12.5px] font-medium text-[#131313] leading-snug line-clamp-2">
                          {cs.challenge[0]}
                        </p>
                      </div>
                    </div>

                    {/* How We Solved It — Minimalist Gold Accent */}
                    <div className="rounded-[12px] bg-[#FFFDF4] border border-[#FFCC00]/35 border-l-[3px] border-l-[#FFCC00] px-3.5 py-2.5 flex items-start gap-2.5">
                      <Lightbulb size={14} className="text-[#B88200] shrink-0 mt-0.5" />
                      <div className="min-w-0">
                        <p className="text-[9.5px] font-extrabold uppercase tracking-[0.16em] text-[#A67800]">
                          How We Solved It
                        </p>
                        <p className="mt-0.5 text-[12.5px] font-medium text-[#131313] leading-snug line-clamp-2">
                          {cs.approach[0]?.desc}
                        </p>
                      </div>
                    </div>

                    {/* Interactive Expandable Steps We Took */}
                    <div className="rounded-[12px] border border-[#131313]/12 overflow-hidden">
                      <button
                        type="button"
                        onClick={() => toggleSteps(cs.slug)}
                        aria-expanded={isOpen}
                        className="w-full px-3 py-2.5 bg-[#FAF9F5] hover:bg-[#F3F0E6] flex items-center justify-between gap-2 text-left transition-colors cursor-pointer"
                      >
                        <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-[0.1em] text-[#131313]">
                          <ListChecks size={13} className="text-[#C89300]" />
                          <span>Steps ({allSteps.length})</span>
                        </span>
                        <ChevronDown
                          size={14}
                          className={`text-[#131313] transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.22 }}
                            className="overflow-hidden"
                          >
                            <div className="p-2.5 bg-white border-t border-[#131313]/8 space-y-1.5">
                              {allSteps.map((step, sIdx) => (
                                <div
                                  key={step}
                                  className="flex items-center gap-2 rounded-[8px] bg-[#FAF9F5] px-2.5 py-1.5 text-[11.5px] font-semibold text-[#131313]"
                                >
                                  <span className="w-4 h-4 rounded-full bg-[#FFCC00] text-[#131313] text-[9px] font-black flex items-center justify-center shrink-0">
                                    {sIdx + 1}
                                  </span>
                                  <span className="truncate">{step}</span>
                                </div>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    {/* Pinned Bottom Action Row */}
                    <div className="mt-auto pt-2 flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1 text-[10.5px] font-bold text-[#131313]/70 truncate">
                        <TrendingUp size={12} className="text-[#C89300] shrink-0" />
                        <span className="truncate">{cs.tags[0]}</span>
                      </span>

                      <a
                        href={`#/case-studies/${cs.slug}`}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate?.(`#/case-studies/${cs.slug}`);
                        }}
                        className="shrink-0 inline-flex items-center gap-1.5 rounded-full bg-[#131313] hover:bg-[#FFCC00] text-[#FFCC00] hover:text-[#131313] px-3.5 py-2 text-[10.5px] font-extrabold uppercase tracking-[0.1em] transition-colors"
                      >
                        <span>Full Story</span>
                        <ArrowUpRight size={13} strokeWidth={2.5} />
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
