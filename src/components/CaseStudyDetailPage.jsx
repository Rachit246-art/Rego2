import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowUpRight, Building2, Calendar, Check, MapPin, User } from 'lucide-react';
import { getDetailedCaseStudy } from '../data/caseStudiesData';
import {
  gsap,
  EASE_EDITORIAL,
  REVEAL_START,
  prefersReducedMotion,
} from '../animations/gsapConfig';

const SIDEBAR_LINKS = [
  { id: 'overview', label: 'Client Overview' },
  { id: 'challenge', label: 'The Challenge' },
  { id: 'objectives', label: 'Our Objectives' },
  { id: 'approach', label: 'Our Approach' },
  { id: 'summary', label: 'Summary' },
];

export default function CaseStudyDetailPage({ slug, onNavigate }) {
  const pageRef = useRef(null);
  const study = getDetailedCaseStudy(slug);
  const [activeId, setActiveId] = useState('overview');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setActiveId('overview');
  }, [slug]);

  // Automatically highlight the active sidebar section on scroll
  useEffect(() => {
    const onScroll = () => {
      const triggerY = 180;
      let current = SIDEBAR_LINKS[0].id;
      for (const item of SIDEBAR_LINKS) {
        const el = document.getElementById(`cs-sec-${item.id}`);
        if (el && el.getBoundingClientRect().top <= triggerY) {
          current = item.id;
        }
      }
      setActiveId(current);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [slug]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (prefersReducedMotion()) return;

      gsap.fromTo(
        '.csd-hero-item',
        { y: 16, opacity: 0.2 },
        { y: 0, opacity: 1, duration: 0.44, stagger: 0.05, ease: EASE_EDITORIAL }
      );

      gsap.utils.toArray('.csd-reveal').forEach((el) => {
        gsap.fromTo(
          el,
          { y: 16, opacity: 0.2 },
          {
            y: 0,
            opacity: 1,
            duration: 0.4,
            ease: EASE_EDITORIAL,
            scrollTrigger: {
              trigger: el,
              start: REVEAL_START,
              once: true,
              fastScrollEnd: true,
            },
          }
        );
      });
    }, pageRef);

    return () => ctx.revert();
  }, [slug]);

  const jumpTo = (id) => {
    setActiveId(id);
    const el = document.getElementById(`cs-sec-${id}`);
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 96;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <div
      ref={pageRef}
      className="bg-white text-[#131313] min-h-screen"
      style={{ fontFamily: "'Outfit', 'Satoshi', sans-serif" }}
    >
      {/* 1. BLACK & GOLD HERO BANNER */}
      <section
        className="relative pt-[112px] pb-20 sm:pt-[142px] sm:pb-24 text-center"
        style={{
          background: 'linear-gradient(125deg, #050506 0%, #151005 55%, #281D03 100%)',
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
        <div className="relative z-10 w-full max-w-[920px] mx-auto px-4 sm:px-8">
          <div className="inline-flex flex-wrap items-center justify-center gap-2 text-[11px] sm:text-[12px] font-bold uppercase tracking-[0.18em] text-white/65 mb-4">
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
            <a
              href="#/case-studies"
              onClick={(e) => {
                e.preventDefault();
                onNavigate?.('#/case-studies');
              }}
              className="hover:text-[#FFCC00] transition-colors"
            >
              Case Studies
            </a>
            <span className="text-[#FFCC00]">/</span>
            <span className="text-[#FFCC00]">{study.brand}</span>
          </div>

          <h1 className="text-[clamp(1.8rem,4.4vw,3.15rem)] font-extrabold tracking-[-0.025em] leading-[1.12] text-white">
            {study.title}
          </h1>
        </div>
      </section>

      {/* 2. FLOATING WHITE 3-STAT KPI CARD OVERLAPPING HERO */}
      <div className="csd-hero-item relative z-20 -mt-8 sm:-mt-14 w-full max-w-[980px] mx-auto px-4 sm:px-8">
        <div className="bg-white rounded-[16px] border border-[#131313]/12 shadow-[0_18px_48px_rgba(19,19,19,0.12)] px-4 sm:px-8 py-4 sm:py-6 grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 divide-y sm:divide-y-0 sm:divide-x divide-[#131313]/10">
          {study.heroStats.map((stat, idx) => (
            <div key={stat.label} className={`${idx > 0 ? 'pt-4 sm:pt-0 sm:pl-6' : ''} text-center sm:text-left`}>
              <p className="text-[1.6rem] sm:text-[2rem] font-extrabold text-[#131313] tabular-nums leading-none flex items-center justify-center sm:justify-start gap-1.5">
                <span>{stat.value}</span>
                <span className="text-[#C99200] text-[1.25rem]" aria-hidden="true">
                  ↑
                </span>
              </p>
              <p className="mt-1.5 text-[12px] font-medium text-[#69727D]">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* 3. TWO-COLUMN DETAILED CASE STUDY BODY */}
      <section className="py-12 sm:py-16 md:py-20">
        <div className="w-full max-w-[1160px] mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Sticky Sidebar */}
          <aside className="lg:col-span-3 lg:sticky lg:top-[104px]">
            <button
              type="button"
              onClick={() => onNavigate?.('#/case-studies')}
              className="inline-flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-[0.12em] text-[#69727D] hover:text-[#131313] mb-6 cursor-pointer"
            >
              <ArrowLeft size={14} strokeWidth={2.4} />
              <span>All Case Studies</span>
            </button>

            <div className="hidden lg:flex flex-col items-center justify-center w-24 h-24 rounded-full bg-[#0B0B0D] border-2 border-[#FFCC00] text-[#FFCC00] font-black tracking-[0.08em] text-[11px] px-2 text-center leading-tight shadow-md mb-6">
              {study.brand}
            </div>

            <nav className="flex lg:flex-col gap-2 overflow-x-auto pb-2 lg:pb-0 no-scrollbar">
              {SIDEBAR_LINKS.map((link) => {
                const isActive = activeId === link.id;
                return (
                  <button
                    key={link.id}
                    type="button"
                    onClick={() => jumpTo(link.id)}
                    className={`shrink-0 text-left text-[11.5px] font-extrabold uppercase tracking-[0.12em] px-3 py-2 rounded-[8px] transition-colors cursor-pointer ${
                      isActive
                        ? 'text-[#B88200] bg-[#FFFDF4] border border-[#FFCC00]/50 lg:border-0 lg:bg-transparent lg:px-0'
                        : 'text-[#69727D] hover:text-[#131313] lg:px-0'
                    }`}
                  >
                    {link.label}
                  </button>
                );
              })}
            </nav>
          </aside>

          {/* Right Main Editorial Content */}
          <div className="lg:col-span-9 space-y-11 sm:space-y-13">
            {/* Hero Visual */}
            <div className="csd-reveal rounded-[18px] overflow-hidden border border-[#131313]/12 shadow-[0_18px_46px_rgba(19,19,19,0.1)] bg-[#131313]">
              <img
                src={study.image}
                alt={study.title}
                decoding="async"
                className="w-full aspect-[16/9] object-cover"
              />
            </div>

            {/* Intro Headline + Story */}
            <div>
              <h2 className="text-[clamp(1.45rem,2.6vw,2rem)] font-extrabold text-[#131313] leading-snug">
                {study.heroHeadline}
              </h2>
              <div className="mt-4 space-y-3.5 text-[15px] sm:text-[16px] font-light leading-[1.74] text-[#1F2124]/84">
                {study.intro.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>

            {/* Client Overview */}
            <div id="cs-sec-overview" className="csd-reveal pt-8 border-t border-[#131313]/10">
              <h3 className="text-[1.45rem] font-extrabold text-[#131313] mb-4">
                Client Overview
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-[14px]">
                <p className="flex items-center gap-2.5">
                  <User size={16} className="text-[#C99200] shrink-0" />
                  <span><strong className="font-bold">Client:</strong> {study.client}</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Building2 size={16} className="text-[#C99200] shrink-0" />
                  <span><strong className="font-bold">Industry:</strong> {study.industry}</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <MapPin size={16} className="text-[#C99200] shrink-0" />
                  <span><strong className="font-bold">Location:</strong> {study.location}</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Calendar size={16} className="text-[#C99200] shrink-0" />
                  <span><strong className="font-bold">Duration:</strong> {study.duration}</span>
                </p>
              </div>
              <p className="mt-4 text-[14px] text-[#1F2124]/84">
                <strong className="font-bold text-[#131313]">Services Provided:</strong>{' '}
                {study.servicesProvided}
              </p>
            </div>

            {/* The Challenge */}
            <div id="cs-sec-challenge" className="csd-reveal pt-8 border-t border-[#131313]/10">
              <h3 className="text-[1.45rem] font-extrabold text-[#131313] mb-4">
                The Challenge
              </h3>
              <ul className="space-y-2.5">
                {study.challenge.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-[15px] font-light text-[#1F2124]/84">
                    <Check size={16} strokeWidth={2.8} className="text-[#C99200] shrink-0 mt-1" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Our Objectives */}
            <div id="cs-sec-objectives" className="csd-reveal pt-8 border-t border-[#131313]/10">
              <h3 className="text-[1.45rem] font-extrabold text-[#131313] mb-4">
                Our Objectives
              </h3>
              <ul className="space-y-2.5">
                {study.objectives.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-[15px] font-light text-[#1F2124]/84">
                    <Check size={16} strokeWidth={2.8} className="text-[#C99200] shrink-0 mt-1" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Our Approach */}
            <div id="cs-sec-approach" className="csd-reveal pt-8 border-t border-[#131313]/10 space-y-8">
              <h3 className="text-[1.45rem] font-extrabold text-[#131313]">Our Approach</h3>
              {study.approach.map((block) => (
                <div
                  key={block.title}
                  className="rounded-[16px] bg-[#F9F8F5] border border-[#131313]/10 p-5 sm:p-7"
                >
                  <h4 className="text-[1.15rem] font-extrabold text-[#131313]">{block.title}</h4>
                  <p className="mt-2 text-[14.5px] font-light text-[#1F2124]/80">{block.desc}</p>
                  <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {block.points.map((pt) => (
                      <li key={pt} className="flex items-center gap-2 text-[14px] font-medium text-[#131313]">
                        <Check size={14} strokeWidth={2.8} className="text-[#C99200] shrink-0" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Summary */}
            <div
              id="cs-sec-summary"
              className="csd-reveal rounded-[18px] bg-[#0B0B0D] text-white p-6 sm:p-8 border border-[#FFCC00]/30"
            >
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#FFCC00]">
                Summary
              </span>
              <p className="mt-2.5 text-[15.5px] sm:text-[17px] font-light leading-[1.68] text-white/88">
                {study.summary}
              </p>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate?.('#contact');
                }}
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#FFCC00] hover:bg-white text-[#131313] px-7 py-3 text-[12.5px] font-extrabold uppercase tracking-[0.12em] transition-colors"
              >
                <span>Build Similar Results</span>
                <ArrowUpRight size={15} strokeWidth={2.5} />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
