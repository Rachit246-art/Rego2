import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Clapperboard,
  Code2,
  Compass,
  Layers,
  Rocket,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { SERVICES } from '../assets/assetsConfig';
import HeroDodecahedrons from './HeroDodecahedrons';
import { getPillarSlug, slugifyService } from '../data/servicesPagesData';
import {
  gsap,
  EASE_EDITORIAL,
  REVEAL_START,
  prefersReducedMotion,
} from '../animations/gsapConfig';

const ICON_MAP = {
  growth: TrendingUp,
  tech: Code2,
  social: Clapperboard,
};

const PILLAR_META = {
  growth: {
    eyebrow: 'Performance & Revenue',
    tagline: 'Data-backed acquisition engineered for compounding ROI.',
    metric: '3.8× Avg. ROAS',
    theme: 'dark',
  },
  tech: {
    eyebrow: 'Digital Engineering',
    tagline: 'High-speed platforms, SaaS, and automated ecosystems built to scale.',
    metric: '99+ Core Vitals',
    theme: 'ivory',
  },
  social: {
    eyebrow: 'Creative & Production',
    tagline: 'Scroll-stopping content, CGI, and storytelling that owns the feed.',
    metric: '10M+ Organic Reach',
    theme: 'dark',
  },
};

const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Discover',
    desc: 'Deep-dive brand audit, audience intelligence, and competitor benchmarking.',
    icon: Compass,
  },
  {
    number: '02',
    title: 'Architect',
    desc: 'Custom roadmap blending growth channels, tech stack, and creative direction.',
    icon: Layers,
  },
  {
    number: '03',
    title: 'Craft & Launch',
    desc: 'Senior-led execution with luxury design standards and rapid sprint velocity.',
    icon: Rocket,
  },
  {
    number: '04',
    title: 'Scale & Optimize',
    desc: 'Continuous telemetry, A/B experimentation, and compounding revenue lift.',
    icon: Sparkles,
  },
];

function Dodecahedron({ positionStyle, scale = 1 }) {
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

export default function ServicesPage({ onNavigate }) {
  const pageRef = useRef(null);
  const [activePillar, setActivePillar] = useState(SERVICES[0]?.id || 'growth');

  const totalSubServices = SERVICES.reduce((sum, s) => sum + (s.items?.length || 0), 0);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (prefersReducedMotion()) return;

      gsap.fromTo(
        '.svp-hero-item',
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.55, stagger: 0.06, ease: EASE_EDITORIAL }
      );

      gsap.utils.toArray('.svp-chapter').forEach((chapter) => {
        const media = chapter.querySelector('.svp-chapter-media');
        const content = chapter.querySelector('.svp-chapter-content');
        const items = chapter.querySelectorAll('.svp-sub-item');

        if (media) {
          gsap.fromTo(
            media,
            { y: 28, scale: 0.97, opacity: 0 },
            {
              y: 0,
              scale: 1,
              opacity: 1,
              duration: 0.65,
              ease: EASE_EDITORIAL,
              scrollTrigger: {
                trigger: chapter,
                start: REVEAL_START,
                once: true,
                fastScrollEnd: true,
              },
            }
          );
        }

        if (content) {
          gsap.fromTo(
            content,
            { y: 22, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.58,
              delay: 0.08,
              ease: EASE_EDITORIAL,
              scrollTrigger: {
                trigger: chapter,
                start: REVEAL_START,
                once: true,
                fastScrollEnd: true,
              },
            }
          );
        }

        if (items.length) {
          gsap.fromTo(
            items,
            { y: 14, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.42,
              stagger: 0.035,
              delay: 0.14,
              ease: EASE_EDITORIAL,
              scrollTrigger: {
                trigger: chapter,
                start: REVEAL_START,
                once: true,
                fastScrollEnd: true,
              },
            }
          );
        }
      });

      gsap.fromTo(
        '.svp-process-card',
        { y: 22, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          stagger: 0.08,
          ease: EASE_EDITORIAL,
          scrollTrigger: {
            trigger: '.svp-process-grid',
            start: REVEAL_START,
            once: true,
            fastScrollEnd: true,
          },
        }
      );
    }, pageRef);

    return () => ctx.revert();
  }, []);

  const scrollToPillar = (id) => {
    setActivePillar(id);
    const el = document.getElementById(`svp-pillar-${id}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div
      ref={pageRef}
      className="bg-white text-[#131313] min-h-screen"
      style={{ fontFamily: "'Outfit', 'Satoshi', sans-serif" }}
    >
      {/* 1. LUXURY SERVICES HERO (Black & Gold) */}
      <section
        aria-label="Our Services Hero"
        className="relative overflow-hidden pt-[112px] pb-12 sm:pt-[152px] sm:pb-16 md:pt-[168px] md:pb-20 text-center"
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
          className="pointer-events-none absolute left-1/2 -top-28 -translate-x-1/2 w-[620px] h-[340px] rounded-full bg-[#FFCC00]/22 blur-[120px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#FFCC00]/0 via-[#FFCC00]/80 to-[#FFCC00]/0"
        />
        <HeroDodecahedrons />

        <div className="relative z-10 w-full max-w-[980px] mx-auto px-4 sm:px-8">
          <div className="svp-hero-item inline-flex items-center gap-2 text-[11px] sm:text-[12px] font-bold uppercase tracking-[0.22em] text-white/65 mb-4">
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
            <span className="text-[#FFCC00]">Our Services</span>
          </div>

          <h1 className="svp-hero-item text-[clamp(2.25rem,6.8vw,5rem)] font-extrabold tracking-[-0.03em] leading-[1.01] text-white uppercase">
            Our <span className="text-[#FFCC00]">Services</span>
          </h1>

          <p className="svp-hero-item mt-4 sm:mt-5 text-[15px] sm:text-[18px] font-light leading-[1.68] text-white/78 max-w-2xl mx-auto">
            Three specialized disciplines working as one — creative, technology, and performance
            marketing engineered to turn ambitious brands into category leaders.
          </p>

          <div className="svp-hero-item mt-7 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/[0.08] border border-[#FFCC00]/40 px-4 py-1.5 text-[11px] sm:text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#FFCC00]">
              {SERVICES.length} Core Pillars
            </span>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/[0.06] border border-white/15 px-4 py-1.5 text-[11px] sm:text-[11.5px] font-bold uppercase tracking-[0.16em] text-white/85">
              {totalSubServices} Specialized Services
            </span>
          </div>
        </div>
      </section>

      {/* 2. STICKY PILLAR JUMP BAR */}
      <div className="sticky top-[68px] z-30 bg-white/90 backdrop-blur-md border-b border-[#131313]/10">
        <div className="w-full max-w-[1320px] mx-auto px-4 sm:px-8 py-3 flex items-center sm:justify-center gap-2 sm:gap-3 overflow-x-auto no-scrollbar">
          {SERVICES.map((service) => {
            const isActive = activePillar === service.id;
            return (
              <button
                key={service.id}
                type="button"
                onClick={() => scrollToPillar(service.id)}
                className={`shrink-0 inline-flex items-center gap-2 rounded-full px-4 sm:px-5 py-2 text-[11px] sm:text-[12px] font-bold uppercase tracking-[0.12em] border transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'bg-[#131313] text-[#FFCC00] border-[#131313] shadow-sm'
                    : 'bg-[#F9F8F5] text-[#131313]/75 border-[#131313]/12 hover:border-[#FFCC00] hover:bg-[#FFFDF4]'
                }`}
              >
                <span className={isActive ? 'text-[#FFCC00]' : 'text-[#D99B00]'}>
                  {service.number}
                </span>
                <span>{service.title}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. ALTERNATING EDITORIAL PILLAR SHOWCASES */}
      {SERVICES.map((service, idx) => {
        const Icon = ICON_MAP[service.id] || TrendingUp;
        const meta = PILLAR_META[service.id] || PILLAR_META.growth;
        const isDark = meta.theme === 'dark';
        const isIvory = meta.theme === 'ivory';
        const reversed = idx % 2 === 1;
        const pillarHref = `#/services/${getPillarSlug(service.id)}`;

        const bgClass = isDark
          ? 'bg-[#09090B] text-white'
          : isIvory
          ? 'bg-[#F8F6F0] text-[#131313]'
          : 'bg-white text-[#131313]';

        return (
          <section
            key={service.id}
            id={`svp-pillar-${service.id}`}
            className={`svp-chapter relative scroll-mt-[126px] py-16 sm:py-24 lg:py-28 overflow-hidden ${bgClass} ${
              isDark ? 'border-t border-[#FFCC00]/20' : 'border-t border-[#131313]/8'
            }`}
          >
            {isDark && (
              <>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-40 top-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full bg-[#FFCC00]/10 blur-[140px]"
                />
                <div
                  className="mil-animation-frame pointer-events-none"
                  aria-hidden="true"
                >
                  <Dodecahedron
                    scale={1.5}
                    positionStyle={{ top: '2%', left: '3%', opacity: 0.28 }}
                  />
                  <Dodecahedron
                    scale={1.35}
                    positionStyle={{ top: '8%', right: '7%', opacity: 0.24 }}
                  />
                  <Dodecahedron
                    scale={1.6}
                    positionStyle={{ top: '38%', left: '44%', opacity: 0.16 }}
                  />
                  <Dodecahedron
                    scale={1.45}
                    positionStyle={{ bottom: '-30px', left: '14%', opacity: 0.22 }}
                  />
                  <Dodecahedron
                    scale={1.7}
                    positionStyle={{ bottom: '-20px', right: '4%', opacity: 0.26 }}
                  />
                </div>
              </>
            )}

            <div className="relative z-10 w-full max-w-[1320px] mx-auto px-4 sm:px-8 lg:px-10">
              <div
                className={`grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 xl:gap-16 items-center`}
              >
                {/* Visual Panel */}
                <div
                  className={`svp-chapter-media lg:col-span-5 ${
                    reversed ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <div className="relative">
                    {/* Offset decorative gold border frame */}
                    <div
                      aria-hidden="true"
                      className={`hidden sm:block absolute -inset-3 rounded-[28px] border pointer-events-none ${
                        isDark ? 'border-[#FFCC00]/25' : 'border-[#FFCC00]/45'
                      } ${reversed ? 'translate-x-2 translate-y-2' : '-translate-x-2 translate-y-2'}`}
                    />

                    <a
                      href={pillarHref}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate?.(pillarHref);
                      }}
                      className={`group relative block aspect-[4/3] sm:aspect-[16/12] rounded-[22px] overflow-hidden border shadow-[0_24px_60px_rgba(0,0,0,0.16)] ${
                        isDark ? 'border-white/15 bg-[#121214]' : 'border-[#131313]/12 bg-[#111111]'
                      }`}
                    >
                      <img
                        src={service.image}
                        alt={service.imageAlt}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent"
                      />

                      {/* Floating Top Index Pill */}
                      <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-2 rounded-full bg-black/75 backdrop-blur-md border border-[#FFCC00]/45 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#FFCC00]">
                          <span>{service.number}</span>
                          <span className="text-white/40">/</span>
                          <span className="text-white/85">0{SERVICES.length}</span>
                        </span>

                        <span className="w-9 h-9 rounded-full bg-[#FFCC00] text-[#131313] flex items-center justify-center shadow-lg transition-transform duration-300 group-hover:scale-110">
                          <Icon size={17} strokeWidth={2.3} />
                        </span>
                      </div>

                      {/* Bottom Glass Stat Overlay */}
                      <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3">
                        <div className="rounded-[12px] bg-black/65 backdrop-blur-md border border-white/15 px-3.5 py-2">
                          <span className="block text-[9.5px] font-bold uppercase tracking-[0.18em] text-[#FFCC00]">
                            Benchmark
                          </span>
                          <span className="block text-[14px] sm:text-[15px] font-extrabold text-white">
                            {meta.metric}
                          </span>
                        </div>
                        <span className="inline-flex items-center gap-1 rounded-full bg-white/12 backdrop-blur-md border border-white/20 px-3 py-1.5 text-[10.5px] font-bold uppercase tracking-[0.12em] text-white">
                          {service.items.length} Services
                        </span>
                      </div>
                    </a>
                  </div>
                </div>

                {/* Editorial Details + Interactive Sub-Service Bento */}
                <div
                  className={`svp-chapter-content lg:col-span-7 ${
                    reversed ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <div className="inline-flex items-center gap-2.5 mb-3">
                    <span className="w-6 h-[2px] bg-[#FFCC00]" />
                    <span
                      className={`text-[11px] sm:text-[12px] font-bold uppercase tracking-[0.22em] ${
                        isDark ? 'text-[#FFCC00]' : 'text-[#A67800]'
                      }`}
                    >
                      {meta.eyebrow}
                    </span>
                  </div>

                  <h2
                    className={`text-[clamp(1.9rem,4vw,3.2rem)] font-extrabold tracking-[-0.025em] leading-[1.06] uppercase ${
                      isDark ? 'text-white' : 'text-[#131313]'
                    }`}
                  >
                    {service.title}
                  </h2>

                  <p
                    className={`mt-3 text-[15px] sm:text-[17px] font-light leading-[1.68] max-w-2xl ${
                      isDark ? 'text-white/75' : 'text-[#1F2124]/75'
                    }`}
                  >
                    {service.description} {meta.tagline}
                  </p>

                  {/* Sub-Services Interactive Luxury Grid */}
                  <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {service.items.map((subItem, subIdx) => {
                      const subHref = `#/services/${slugifyService(subItem)}`;
                      const isLastOdd =
                        service.items.length % 2 === 1 && subIdx === service.items.length - 1;
                      return (
                        <motion.a
                          key={subItem}
                          href={subHref}
                          whileHover={{ y: -3 }}
                          whileTap={{ scale: 0.99 }}
                          onClick={(e) => {
                            e.preventDefault();
                            onNavigate?.(subHref);
                          }}
                          className={`svp-sub-item group/sub relative overflow-hidden flex items-center justify-between gap-3 rounded-[16px] px-4 py-3.5 border transition-all duration-300 ${
                            isLastOdd ? 'sm:col-span-2' : ''
                          } ${
                            isDark
                              ? 'bg-white/[0.05] border-white/15 hover:bg-[#FFCC00] hover:border-[#FFCC00] text-white hover:text-[#131313] shadow-[0_8px_24px_rgba(0,0,0,0.3)] hover:shadow-[0_14px_34px_rgba(255,204,0,0.22)]'
                              : 'bg-white border-[#131313]/12 hover:border-[#FFCC00] text-[#131313] shadow-[0_6px_18px_rgba(19,19,19,0.05)] hover:shadow-[0_16px_36px_rgba(19,19,19,0.11)]'
                          }`}
                        >
                          {/* Subtle gold sweep accent bar on hover */}
                          <span
                            aria-hidden="true"
                            className={`pointer-events-none absolute left-0 top-0 bottom-0 w-1 transition-transform duration-300 origin-bottom scale-y-0 group-hover/sub:scale-y-100 ${
                              isDark ? 'bg-[#131313]' : 'bg-[#FFCC00]'
                            }`}
                          />

                          <div className="flex items-center gap-3.5 min-w-0">
                            <span
                              className={`w-8 h-8 rounded-full text-[11px] font-extrabold tracking-[0.06em] flex items-center justify-center shrink-0 transition-all duration-300 ${
                                isDark
                                  ? 'bg-[#FFCC00]/15 text-[#FFCC00] border border-[#FFCC00]/35 group-hover/sub:bg-[#131313] group-hover/sub:text-[#FFCC00] group-hover/sub:border-[#131313]'
                                  : 'bg-[#FFF8DC] text-[#A67800] border border-[#FFCC00]/40 group-hover/sub:bg-[#FFCC00] group-hover/sub:text-[#131313]'
                              }`}
                            >
                              {String(subIdx + 1).padStart(2, '0')}
                            </span>
                            <div className="min-w-0">
                              <span className="block text-[14px] sm:text-[14.5px] font-bold leading-tight truncate">
                                {subItem}
                              </span>
                              <span
                                className={`block text-[10.5px] font-semibold uppercase tracking-[0.14em] mt-0.5 transition-colors duration-200 ${
                                  isDark
                                    ? 'text-white/45 group-hover/sub:text-[#131313]/75'
                                    : 'text-[#131313]/45 group-hover/sub:text-[#A67800]'
                                }`}
                              >
                                View Service
                              </span>
                            </div>
                          </div>

                          <span
                            className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 group-hover/sub:scale-105 ${
                              isDark
                                ? 'bg-white/10 text-white/75 group-hover/sub:bg-[#131313] group-hover/sub:text-[#FFCC00]'
                                : 'bg-[#F5F3EC] text-[#131313]/65 group-hover/sub:bg-[#131313] group-hover/sub:text-[#FFCC00]'
                            }`}
                          >
                            <ArrowUpRight
                              size={15}
                              strokeWidth={2.5}
                              className="transition-transform duration-200 group-hover/sub:translate-x-0.5 group-hover/sub:-translate-y-0.5"
                            />
                          </span>
                        </motion.a>
                      );
                    })}
                  </div>

                  {/* Pillar Actions */}
                  <div className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
                    <a
                      href={pillarHref}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate?.(pillarHref);
                      }}
                      className={`inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 text-[12px] font-extrabold uppercase tracking-[0.12em] transition-all duration-200 hover:scale-[1.03] ${
                        isDark
                          ? 'bg-[#FFCC00] hover:bg-white text-[#131313]'
                          : 'bg-[#131313] hover:bg-[#FFCC00] text-[#FFCC00] hover:text-[#131313]'
                      }`}
                    >
                      <span>Explore {service.title}</span>
                      <ArrowUpRight size={15} strokeWidth={2.6} />
                    </a>

                    <a
                      href="#/contact"
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate?.('#/contact');
                      }}
                      className={`inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-[12px] font-bold uppercase tracking-[0.12em] border transition-colors ${
                        isDark
                          ? 'border-white/25 text-white hover:border-[#FFCC00] hover:text-[#FFCC00]'
                          : 'border-[#131313]/20 text-[#131313] hover:border-[#131313]'
                      }`}
                    >
                      <span>Get Custom Quote</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </section>
        );
      })}

      {/* 4. HOW WE DELIVER — 4-STEP LUXURY PROCESS */}
      <section className="bg-white py-16 sm:py-24 border-t border-[#131313]/10">
        <div className="w-full max-w-[1320px] mx-auto px-4 sm:px-8 lg:px-10">
          <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-[#131313]/15 bg-[#FFFDF4] mb-4">
              <span className="w-2 h-2 rotate-45 bg-[#FFCC00] border border-[#131313]/40 inline-block" />
              <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#131313]">
                Our Methodology
              </span>
            </div>
            <h2 className="text-[clamp(1.85rem,4vw,3.1rem)] font-extrabold tracking-[-0.025em] leading-[1.08] text-[#131313]">
              How We Turn Strategy Into <span className="text-[#C89300]">Growth</span>
            </h2>
          </div>

          <div className="svp-process-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {PROCESS_STEPS.map((step) => {
              const StepIcon = step.icon;
              return (
                <div
                  key={step.number}
                  className="svp-process-card group relative rounded-[20px] bg-[#FAF9F5] border border-[#131313]/10 hover:border-[#FFCC00] p-6 sm:p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_44px_rgba(19,19,19,0.08)]"
                >
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-[12px] font-extrabold tracking-[0.18em] text-[#C89300]">
                      {step.number}
                    </span>
                    <div className="w-10 h-10 rounded-full bg-[#131313] text-[#FFCC00] flex items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:bg-[#FFCC00] group-hover:text-[#131313]">
                      <StepIcon size={18} strokeWidth={2.2} />
                    </div>
                  </div>
                  <h3 className="text-[1.15rem] font-extrabold text-[#131313]">{step.title}</h3>
                  <p className="mt-2.5 text-[13.5px] font-light leading-[1.6] text-[#1F2124]/75">
                    {step.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. BOTTOM CTA BAND (Black & Gold) */}
      <section
        className="py-16 sm:py-22 text-center border-t border-[#FFCC00]/30"
        style={{
          background: 'linear-gradient(115deg, #070708 0%, #1B1404 55%, #070708 100%)',
        }}
      >
        <div className="w-full max-w-2xl mx-auto px-4 sm:px-8">
          <h2 className="text-[clamp(1.85rem,3.6vw,2.8rem)] font-extrabold text-white leading-[1.1]">
            Ready to build something <span className="text-[#FFCC00]">unforgettable?</span>
          </h2>
          <p className="mt-3.5 text-[15px] sm:text-[16px] font-light text-white/75">
            Get a tailored Growth, Tech &amp; Social roadmap for your brand from our Bengaluru
            studio.
          </p>
          <a
            href="#/contact"
            onClick={(e) => {
              e.preventDefault();
              onNavigate?.('#/contact');
            }}
            className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-[#FFCC00] hover:bg-white text-[#131313] px-9 py-4 text-[13px] font-extrabold uppercase tracking-[0.12em] transition-all duration-200 hover:scale-[1.03]"
          >
            <span>Book Free Audit</span>
            <ArrowUpRight size={16} strokeWidth={2.5} />
          </a>
        </div>
      </section>
    </div>
  );
}
