import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ArrowUpRight, CheckCircle2, Plus } from 'lucide-react';
import { getPillarSubServices, getServicePage } from '../data/servicesPagesData';
import HeroDodecahedrons from './HeroDodecahedrons';
import {
  gsap,
  EASE_EDITORIAL,
  REVEAL_START,
  prefersReducedMotion,
} from '../animations/gsapConfig';

function ServiceDodecahedron({ positionStyle, scale = 1, lineColor = 'rgba(255, 255, 255, 0.7)' }) {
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
              <div key={j} style={{ borderTopColor: lineColor }} />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

const WHATSAPP_URL = 'https://wa.me/917411909493';

function EditorialLayout({ service }) {
  return (
    <>
      {/* Oversized 3-Stat Gold Bar */}
      <section className="bg-[#FFCC00] border-y border-[#131313]/15 py-10 sm:py-12">
        <div className="w-full max-w-[1180px] mx-auto px-4 sm:px-8 lg:px-10 grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 text-center">
          {service.heroStats.map((stat) => (
            <div key={stat.label} className="srv-reveal">
              <p className="text-[clamp(2rem,4vw,3rem)] font-extrabold leading-none text-[#131313] tabular-nums">
                {stat.value}
              </p>
              <p className="mt-1.5 text-[12px] sm:text-[13px] font-bold uppercase tracking-[0.14em] text-[#131313]/75">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Split Editorial Feature + 2x2 Capability Matrix */}
      <section className="py-14 sm:py-22 bg-white">
        <div className="w-full max-w-[1180px] mx-auto px-4 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="srv-reveal lg:col-span-6">
              <div className="aspect-[16/11] rounded-[22px] overflow-hidden border border-[#131313]/12 shadow-[0_24px_56px_rgba(19,19,19,0.14)] bg-[#131313]">
                <img
                  src={service.image}
                  alt={service.title}
                  decoding="async"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
              {service.capabilities.map((cap) => (
                <article
                  key={cap.title}
                  className="srv-reveal rounded-[18px] bg-[#F9F8F5] border border-[#131313]/10 p-5 sm:p-6 hover:border-[#FFCC00] hover:bg-white hover:shadow-[0_14px_34px_rgba(19,19,19,0.08)] transition-all duration-300"
                >
                  <span className="inline-block w-2 h-2 rotate-45 bg-[#FFCC00] border border-[#131313]/30 mb-3" />
                  <h3 className="text-[1.05rem] font-extrabold text-[#131313]">{cap.title}</h3>
                  <p className="mt-2 text-[14px] font-light leading-[1.62] text-[#1F2124]/80">
                    {cap.desc}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function BentoLayout({ service }) {
  return (
    <section className="py-14 sm:py-22 bg-[#F9F8F5] border-b border-[#131313]/8">
      <div className="w-full max-w-[1180px] mx-auto px-4 sm:px-8 lg:px-10">
        {/* Asymmetric Luxury Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-6">
          {/* Featured Image Tile */}
          <div className="srv-reveal md:col-span-7 relative rounded-[22px] overflow-hidden border border-[#131313]/12 shadow-[0_20px_48px_rgba(19,19,19,0.12)] min-h-[280px] sm:min-h-[340px] bg-[#131313]">
            <img
              src={service.image}
              alt={service.title}
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent"
            />
            <div className="absolute bottom-6 left-6 right-6 text-white">
              <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#FFCC00]">
                {service.pillarTitle}
              </span>
              <p className="mt-1 text-xl sm:text-2xl font-extrabold">{service.tagline}</p>
            </div>
          </div>

          {/* Obsidian Stats Stack Tile */}
          <div className="srv-reveal md:col-span-5 rounded-[22px] bg-[#0B0B0D] text-white border border-[#FFCC00]/30 p-7 sm:p-8 flex flex-col justify-between shadow-[0_20px_48px_rgba(19,19,19,0.18)]">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#FFCC00]">
              Performance Benchmarks
            </p>
            <div className="mt-6 space-y-5 divide-y divide-white/10">
              {service.heroStats.map((stat) => (
                <div key={stat.label} className="pt-4 first:pt-0 flex items-baseline justify-between gap-4">
                  <span className="text-[13px] text-white/70">{stat.label}</span>
                  <span className="text-[1.75rem] sm:text-[2rem] font-extrabold text-[#FFCC00] tabular-nums">
                    {stat.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* 4 Capability Tiles */}
          {service.capabilities.map((cap, idx) => (
            <article
              key={cap.title}
              className={`srv-reveal md:col-span-6 lg:col-span-3 rounded-[18px] p-6 border transition-all duration-300 hover:-translate-y-1 ${
                idx === 0
                  ? 'bg-[#FFCC00] text-[#131313] border-[#131313]/15'
                  : 'bg-white text-[#131313] border-[#131313]/10 hover:border-[#FFCC00] shadow-sm'
              }`}
            >
              <h3 className="text-[1.05rem] font-extrabold">{cap.title}</h3>
              <p className={`mt-2 text-[14px] leading-[1.6] ${idx === 0 ? 'text-[#131313]/85 font-medium' : 'text-[#1F2124]/78 font-light'}`}>
                {cap.desc}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function SplitLayout({ service }) {
  return (
    <section className="py-14 sm:py-22 bg-white">
      <div className="w-full max-w-[1180px] mx-auto px-4 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Sticky Narrative + Image */}
          <div className="srv-reveal lg:col-span-5 lg:sticky lg:top-[104px] space-y-6">
            <div className="aspect-[4/3] rounded-[22px] overflow-hidden border border-[#131313]/12 shadow-[0_20px_48px_rgba(19,19,19,0.12)] bg-[#131313]">
              <img
                src={service.image}
                alt={service.title}
                decoding="async"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="rounded-[18px] bg-[#0B0B0D] text-white p-4 sm:p-6 grid grid-cols-3 gap-2 sm:gap-3 text-center border border-[#FFCC00]/25">
              {service.heroStats.map((stat) => (
                <div key={stat.label}>
                  <p className="text-[1.08rem] sm:text-[1.5rem] font-extrabold text-[#FFCC00] tabular-nums">
                    {stat.value}
                  </p>
                  <p className="mt-0.5 text-[10.5px] uppercase tracking-[0.08em] text-white/65">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Capability Stack */}
          <div className="lg:col-span-7 space-y-4">
            {service.capabilities.map((cap, idx) => (
              <article
                key={cap.title}
                className="srv-reveal rounded-[20px] bg-[#F9F8F5] border border-[#131313]/10 hover:border-[#FFCC00] hover:bg-white p-6 sm:p-8 flex items-start gap-5 transition-all duration-300"
              >
                <span className="w-11 h-11 rounded-full bg-[#FFCC00] text-[#131313] font-extrabold text-sm flex items-center justify-center shrink-0">
                  0{idx + 1}
                </span>
                <div>
                  <h3 className="text-[1.2rem] font-extrabold text-[#131313]">{cap.title}</h3>
                  <p className="mt-2 text-[15px] font-light leading-[1.68] text-[#1F2124]/82">
                    {cap.desc}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ShowcaseLayout({ service }) {
  return (
    <section className="py-14 sm:py-22 bg-white">
      <div className="w-full max-w-[1180px] mx-auto px-4 sm:px-8 lg:px-10">
        {/* Wide Showcase Visual + Overlapping 3-Stat Strip */}
        <div className="srv-reveal relative">
          <div className="aspect-[16/8.5] sm:aspect-[16/7.5] rounded-[24px] overflow-hidden border border-[#131313]/12 shadow-[0_26px_64px_rgba(19,19,19,0.16)] bg-[#131313]">
            <img
              src={service.image}
              alt={service.title}
              decoding="async"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="relative z-10 -mt-8 sm:-mt-12 mx-3 sm:mx-10 rounded-[18px] bg-[#0B0B0D] text-white border border-[#FFCC00]/35 shadow-2xl px-6 py-6 grid grid-cols-1 sm:grid-cols-3 gap-5 text-center">
            {service.heroStats.map((stat) => (
              <div key={stat.label}>
                <p className="text-[1.75rem] sm:text-[2.15rem] font-extrabold text-[#FFCC00] tabular-nums leading-none">
                  {stat.value}
                </p>
                <p className="mt-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-white/70">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* 4-Column Deliverables / Capabilities Row */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {service.capabilities.map((cap) => (
            <article
              key={cap.title}
              className="srv-reveal rounded-[18px] bg-[#F9F8F5] border border-[#131313]/10 p-6 hover:border-[#FFCC00] hover:bg-white hover:-translate-y-1 transition-all duration-300"
            >
              <CheckCircle2 size={20} className="text-[#C99200] mb-3" />
              <h3 className="text-[1.05rem] font-extrabold text-[#131313]">{cap.title}</h3>
              <p className="mt-2 text-[14px] font-light leading-[1.6] text-[#1F2124]/80">
                {cap.desc}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function TimelineCardsLayout({ service }) {
  return (
    <section className="py-14 sm:py-22 bg-[#0B0B0D] text-white border-y border-[#FFCC00]/25">
      <div className="w-full max-w-[1180px] mx-auto px-4 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-12">
          <div className="srv-reveal lg:col-span-5">
            <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#FFCC00]">
              Execution Blueprint
            </span>
            <h2 className="mt-2 text-[clamp(1.75rem,3.4vw,2.6rem)] font-extrabold leading-tight">
              {service.tagline}
            </h2>
          </div>
          <div className="srv-reveal lg:col-span-7 grid grid-cols-1 min-[390px]:grid-cols-3 gap-3 sm:gap-4">
            {service.heroStats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-[16px] bg-white/[0.06] border border-white/12 p-4 sm:p-5 text-center"
              >
                <p className="text-[clamp(1.4rem,3vw,2.1rem)] font-extrabold text-[#FFCC00] tabular-nums">
                  {stat.value}
                </p>
                <p className="mt-1 text-[11px] uppercase tracking-[0.1em] text-white/65">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {service.capabilities.map((cap, idx) => (
            <article
              key={cap.title}
              className="srv-reveal relative rounded-[18px] bg-white/[0.05] border border-white/12 hover:border-[#FFCC00] p-6 transition-all duration-300"
            >
              <span className="text-[2rem] font-black text-[#FFCC00]/30 leading-none">
                0{idx + 1}
              </span>
              <h3 className="mt-3 text-[1.08rem] font-extrabold text-white">{cap.title}</h3>
              <p className="mt-2 text-[14px] font-light leading-[1.6] text-white/75">{cap.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function MetricsMatrixLayout({ service }) {
  return (
    <section className="py-14 sm:py-22 bg-white">
      <div className="w-full max-w-[1180px] mx-auto px-4 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="srv-reveal lg:col-span-4 rounded-[22px] bg-[#FFCC00] text-[#131313] p-8 flex flex-col justify-between border border-[#131313]/15">
            <span className="text-[11px] font-extrabold uppercase tracking-[0.2em]">
              Key Outcomes
            </span>
            <div className="mt-8 space-y-6">
              {service.heroStats.map((stat) => (
                <div key={stat.label} className="border-t border-[#131313]/15 pt-4">
                  <p className="text-[2.2rem] font-extrabold leading-none tabular-nums">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-[12px] font-bold uppercase tracking-[0.12em] opacity-80">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {service.capabilities.map((cap) => (
              <article
                key={cap.title}
                className="srv-reveal rounded-[20px] border-2 border-[#131313]/10 hover:border-[#131313] bg-[#F9F8F5] hover:bg-white p-6 sm:p-7 flex flex-col justify-between transition-all duration-300"
              >
                <div>
                  <h3 className="text-[1.12rem] font-extrabold text-[#131313]">{cap.title}</h3>
                  <p className="mt-2.5 text-[14.5px] font-light leading-[1.64] text-[#1F2124]/82">
                    {cap.desc}
                  </p>
                </div>
                <span className="mt-5 inline-block h-[3px] w-10 bg-[#FFCC00] rounded-full" />
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ServiceHero({ service, onNavigate }) {
  const variant = service.heroVariant || 'centered-obsidian';

  const breadcrumb = (darkText = false) => (
    <div
      className={`srv-hero-item inline-flex flex-wrap items-center gap-2 text-[11px] sm:text-[12px] font-bold uppercase tracking-[0.18em] mb-4 ${
        darkText ? 'text-[#131313]/65' : 'text-white/65'
      }`}
    >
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
      <span className={darkText ? 'text-[#B88200]' : 'text-[#FFCC00]'}>/</span>
      <a
        href="#/services"
        onClick={(e) => {
          e.preventDefault();
          onNavigate?.('#/services');
        }}
        className="hover:text-[#FFCC00] transition-colors"
      >
        Services
      </a>
      {!service.isPillar && (
        <>
          <span className={darkText ? 'text-[#B88200]' : 'text-[#FFCC00]'}>/</span>
          <a
            href={`#/services/${service.pillarSlug}`}
            onClick={(e) => {
              e.preventDefault();
              onNavigate?.(`#/services/${service.pillarSlug}`);
            }}
            className="hover:text-[#FFCC00] transition-colors"
          >
            {service.pillarTitle}
          </a>
        </>
      )}
      <span className={darkText ? 'text-[#B88200]' : 'text-[#FFCC00]'}>/</span>
      <span className={darkText ? 'text-[#131313]' : 'text-[#FFCC00]'}>{service.title}</span>
    </div>
  );

  if (variant === 'split-gold') {
    return (
      <section
        aria-label={service.title}
        className="relative overflow-hidden pt-[118px] pb-14 sm:pt-[140px] sm:pb-20 border-b border-[#131313]/15"
        style={{ background: 'linear-gradient(125deg, #FFE466 0%, #FFCC00 55%, #E8AF00 100%)' }}
      >
        <HeroDodecahedrons dark />
        <div className="relative z-10 w-full max-w-[1180px] mx-auto px-4 sm:px-8 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            {breadcrumb(true)}
            <p className="srv-hero-item text-[11.5px] font-extrabold uppercase tracking-[0.22em] text-[#131313]/75 mb-2.5">
              {service.eyebrow}
            </p>
            <h1 className="srv-hero-item text-[clamp(2.2rem,5vw,4rem)] font-extrabold tracking-[-0.03em] leading-[1.06] text-[#131313]">
              {service.title}
            </h1>
            <p className="srv-hero-item mt-4 text-[15px] sm:text-[17.5px] font-normal leading-[1.65] text-[#131313]/82 max-w-xl">
              {service.description}
            </p>
            <div className="srv-hero-item mt-7 flex flex-wrap gap-3">
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate?.('#contact');
                }}
                className="inline-flex items-center gap-2 rounded-full bg-[#131313] hover:bg-white text-[#FFCC00] hover:text-[#131313] px-8 py-3.5 text-[13px] font-extrabold uppercase tracking-[0.12em] transition-colors"
              >
                <span>{service.ctaLabel}</span>
                <ArrowUpRight size={16} strokeWidth={2.5} />
              </a>
            </div>
          </div>

          <div className="srv-hero-item lg:col-span-5">
            <div className="aspect-[4/3] rounded-[20px] sm:rounded-[22px] overflow-hidden border-2 sm:border-4 border-[#131313] shadow-[6px_6px_0px_#131313] sm:shadow-[12px_12px_0px_#131313] bg-[#131313]">
              <img src={service.image} alt={service.title} decoding="async" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (variant === 'editorial-white') {
    return (
      <section
        aria-label={service.title}
        className="relative overflow-hidden bg-[#0A0A0C] text-white pt-[124px] pb-16 sm:pt-[148px] sm:pb-22 border-b border-[#FFCC00]/30"
      >
        {/* Subtle gold grid & ambient glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              'linear-gradient(to right, #FFCC00 1px, transparent 1px), linear-gradient(to bottom, #FFCC00 1px, transparent 1px)',
            backgroundSize: '56px 56px',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 top-0 w-[480px] h-[340px] rounded-full bg-[#FFCC00]/18 blur-[120px]"
        />
        <div className="mil-animation-frame pointer-events-none" aria-hidden="true">
          <ServiceDodecahedron
            scale={1.45}
            positionStyle={{ top: '4%', right: '4%', opacity: 0.24 }}
          />
          <ServiceDodecahedron
            scale={1.25}
            positionStyle={{ bottom: '-40px', left: '10%', opacity: 0.16 }}
          />
        </div>

        <div className="relative z-10 w-full max-w-[1220px] mx-auto px-4 sm:px-8 lg:px-10">
          {breadcrumb(false)}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <div className="srv-hero-item inline-flex items-center gap-2 rounded-full bg-white/[0.07] border border-[#FFCC00]/40 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#FFCC00] mb-5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#FFCC00]" />
                <span>{service.eyebrow}</span>
              </div>
              <h1 className="srv-hero-item text-[clamp(2.5rem,5.8vw,4.9rem)] font-extrabold tracking-[-0.035em] leading-[0.98] text-white uppercase">
                {service.title}
              </h1>
              <p className="srv-hero-item mt-5 text-[15px] sm:text-[17.5px] font-light leading-[1.68] text-white/78 max-w-xl">
                {service.description}
              </p>
              <div className="srv-hero-item mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate?.('#contact');
                  }}
                  className="inline-flex items-center gap-2 rounded-full bg-[#FFCC00] hover:bg-white text-[#131313] px-8 py-3.5 text-[12.5px] font-extrabold uppercase tracking-[0.12em] transition-all duration-200 hover:scale-[1.03]"
                >
                  <span>{service.ctaLabel}</span>
                  <ArrowUpRight size={16} strokeWidth={2.5} />
                </a>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 hover:border-[#FFCC00] text-white hover:text-[#FFCC00] px-7 py-3.5 text-[12.5px] font-bold uppercase tracking-[0.1em] transition-colors"
                >
                  WhatsApp Expert
                </a>
              </div>
            </div>

            <div className="srv-hero-item lg:col-span-5">
              <div className="relative">
                <div
                  aria-hidden="true"
                  className="hidden sm:block absolute -inset-3 rounded-[26px] border border-[#FFCC00]/30 translate-x-2 translate-y-2 pointer-events-none"
                />
                <div className="relative aspect-[4/3] rounded-[22px] overflow-hidden border border-white/15 shadow-[0_28px_68px_rgba(0,0,0,0.55)] bg-[#141416]">
                  <img
                    src={service.image}
                    alt={service.title}
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent"
                  />
                  <span className="absolute bottom-4 left-4 rounded-full bg-black/70 backdrop-blur-md border border-[#FFCC00]/45 px-3.5 py-1.5 text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#FFCC00]">
                    {service.pillarTitle}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (variant === 'spotlight-frame') {
    return (
      <section
        aria-label={service.title}
        className="relative overflow-hidden bg-[#050506] text-white pt-[124px] pb-16 sm:pt-[148px] sm:pb-22"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-25"
        >
          <img src={service.image} alt="" className="w-full h-full object-cover blur-[2px]" />
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050506] via-[#050506]/82 to-[#050506]/65"
        />
        <HeroDodecahedrons />
        <div className="relative z-10 w-full max-w-[1000px] mx-auto px-4 sm:px-8 text-center">
          {breadcrumb(false)}
          <p className="srv-hero-item text-[11.5px] font-bold uppercase tracking-[0.22em] text-[#FFCC00] mb-3">
            {service.eyebrow}
          </p>
          <h1 className="srv-hero-item text-[clamp(2.3rem,5.2vw,4.3rem)] font-extrabold tracking-[-0.03em] leading-[1.06] text-white">
            {service.title}
          </h1>
          <p className="srv-hero-item mt-4 text-[15px] sm:text-[18px] font-light leading-[1.68] text-white/82 max-w-2xl mx-auto">
            {service.description}
          </p>
          <div className="srv-hero-item mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigate?.('#contact');
              }}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#FFCC00] hover:bg-white text-[#131313] px-8 py-3.5 text-[13px] font-extrabold uppercase tracking-[0.12em] transition-colors"
            >
              <span>{service.ctaLabel}</span>
              <ArrowUpRight size={16} strokeWidth={2.5} />
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border border-white/30 hover:border-[#FFCC00] text-white hover:text-[#FFCC00] px-7 py-3.5 text-[13px] font-bold uppercase tracking-[0.1em] transition-colors"
            >
              WhatsApp Expert
            </a>
          </div>
        </div>
      </section>
    );
  }

  // Default: centered-obsidian
  return (
    <section
      aria-label={service.title}
      className="relative overflow-hidden pt-[124px] pb-16 sm:pt-[148px] sm:pb-22 md:pt-[160px] md:pb-24"
      style={{
        background: 'linear-gradient(122deg, #050506 0%, #161106 52%, #2B1F03 100%)',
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
        className="pointer-events-none absolute right-0 -top-24 w-[480px] h-[300px] rounded-full bg-[#FFCC00]/22 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#FFCC00]/0 via-[#FFCC00]/80 to-[#FFCC00]/0"
      />
      <HeroDodecahedrons />
      <div className="relative z-10 w-full max-w-[1180px] mx-auto px-4 sm:px-8 lg:px-10 text-center">
        {breadcrumb(false)}
        <p className="srv-hero-item text-[11.5px] font-bold uppercase tracking-[0.22em] text-[#FFCC00] mb-3">
          {service.eyebrow}
        </p>
        <h1 className="srv-hero-item text-[clamp(2.2rem,5vw,4.1rem)] font-extrabold tracking-[-0.03em] leading-[1.06] text-white">
          {service.title}
        </h1>
        <p className="srv-hero-item mt-4 text-[15px] sm:text-[18px] font-light leading-[1.68] text-white/80 max-w-2xl mx-auto">
          {service.description}
        </p>
        <div className="srv-hero-item mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              onNavigate?.('#contact');
            }}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#FFCC00] hover:bg-white text-[#131313] px-8 py-3.5 text-[13px] font-extrabold uppercase tracking-[0.12em] transition-all duration-200 hover:scale-[1.03]"
          >
            <span>{service.ctaLabel}</span>
            <ArrowUpRight size={16} strokeWidth={2.5} />
          </a>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border border-white/30 hover:border-[#FFCC00] text-white hover:text-[#FFCC00] px-7 py-3.5 text-[13px] font-bold uppercase tracking-[0.1em] transition-colors"
          >
            WhatsApp Expert
          </a>
        </div>
      </div>
    </section>
  );
}

export default function ServiceDetailPage({ slug, onNavigate }) {
  const pageRef = useRef(null);
  const [openFaq, setOpenFaq] = useState(0);
  const service = getServicePage(slug) || getServicePage('rego-growth');
  const relatedServices = getPillarSubServices(service.pillarId).filter(
    (item) => item.slug !== service.slug
  );

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setOpenFaq(0);
  }, [slug]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (prefersReducedMotion()) return;

      gsap.fromTo(
        '.srv-hero-item',
        { y: 18, opacity: 0.2 },
        { y: 0, opacity: 1, duration: 0.46, stagger: 0.05, ease: EASE_EDITORIAL }
      );

      gsap.utils.toArray('.srv-reveal').forEach((el) => {
        gsap.fromTo(
          el,
          { y: 18, opacity: 0.2 },
          {
            y: 0,
            opacity: 1,
            duration: 0.42,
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

  return (
    <div
      ref={pageRef}
      className="bg-white text-[#131313]"
      style={{ fontFamily: "'Outfit', 'Satoshi', sans-serif" }}
    >
      {/* 1. UNIQUE PER-PAGE HERO VARIANT */}
      <ServiceHero service={service} onNavigate={onNavigate} />

      {/* 2. DISTINCT PER-SERVICE LAYOUT VARIANT */}
      {service.layoutVariant === 'editorial' && <EditorialLayout service={service} />}
      {service.layoutVariant === 'bento' && <BentoLayout service={service} />}
      {service.layoutVariant === 'split' && <SplitLayout service={service} />}
      {service.layoutVariant === 'showcase' && <ShowcaseLayout service={service} />}
      {service.layoutVariant === 'timeline-cards' && <TimelineCardsLayout service={service} />}
      {service.layoutVariant === 'metrics-matrix' && <MetricsMatrixLayout service={service} />}

      {/* 3. 4-STEP PROCESS BAND */}
      <section
        className={`relative py-16 sm:py-22 overflow-hidden border-y ${
          service.layoutVariant === 'editorial' || service.layoutVariant === 'showcase'
            ? 'bg-[#09090B] text-white border-[#FFCC00]/25'
            : 'bg-[#F9F8F5] text-[#131313] border-[#131313]/8'
        }`}
      >
        {(service.layoutVariant === 'editorial' || service.layoutVariant === 'showcase') && (
          <div className="mil-animation-frame pointer-events-none" aria-hidden="true">
            <ServiceDodecahedron
              scale={1.4}
              positionStyle={{ top: '-10px', right: '4%', opacity: 0.2 }}
            />
            <ServiceDodecahedron
              scale={1.3}
              positionStyle={{ bottom: '-30px', left: '6%', opacity: 0.16 }}
            />
          </div>
        )}

        <div className="relative z-10 w-full max-w-[1180px] mx-auto px-4 sm:px-8 lg:px-10">
          <div className="text-center max-w-xl mx-auto mb-10 sm:mb-14">
            <span
              className={`text-[11px] font-bold uppercase tracking-[0.22em] ${
                service.layoutVariant === 'editorial' || service.layoutVariant === 'showcase'
                  ? 'text-[#FFCC00]'
                  : 'text-[#B88200]'
              }`}
            >
              How We Deliver
            </span>
            <h2
              className={`mt-2 text-[clamp(1.75rem,3.2vw,2.6rem)] font-extrabold tracking-[-0.02em] ${
                service.layoutVariant === 'editorial' || service.layoutVariant === 'showcase'
                  ? 'text-white'
                  : 'text-[#131313]'
              }`}
            >
              Our Proven <span className="luxury-gold-text">4-Step Process</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {service.processSteps.map((st) => {
              const isDarkProcess =
                service.layoutVariant === 'editorial' || service.layoutVariant === 'showcase';
              return (
                <div
                  key={st.step}
                  className={`srv-reveal group rounded-[20px] p-6 sm:p-7 border transition-all duration-300 hover:-translate-y-1 ${
                    isDarkProcess
                      ? 'bg-white/[0.04] border-white/12 hover:border-[#FFCC00] hover:bg-white/[0.07]'
                      : 'bg-white border-[#131313]/10 hover:border-[#FFCC00] shadow-sm hover:shadow-[0_18px_40px_rgba(19,19,19,0.08)]'
                  }`}
                >
                  <div className="flex items-center justify-between mb-5">
                    <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#FFCC00] text-[#131313] text-xs font-extrabold shadow-sm">
                      {st.step}
                    </span>
                    <span
                      className={`h-[2px] w-10 transition-all duration-300 group-hover:w-14 ${
                        isDarkProcess ? 'bg-[#FFCC00]/50' : 'bg-[#FFCC00]'
                      }`}
                    />
                  </div>
                  <h3
                    className={`text-[1.1rem] font-extrabold ${
                      isDarkProcess ? 'text-white' : 'text-[#131313]'
                    }`}
                  >
                    {st.title}
                  </h3>
                  <p
                    className={`mt-2 text-[14px] font-light leading-[1.62] ${
                      isDarkProcess ? 'text-white/70' : 'text-[#69727D]'
                    }`}
                  >
                    {st.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. FAQ + RELATED SERVICES */}
      <section className="py-14 sm:py-22 bg-white">
        <div className="w-full max-w-[1180px] mx-auto px-4 sm:px-8 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Left: Service FAQ */}
          <div className="lg:col-span-6">
            <h2 className="text-[1.6rem] sm:text-[2rem] font-extrabold text-[#131313] mb-5">
              Quick <span className="luxury-gold-text">Answers</span>
            </h2>
            <div className="space-y-3">
              {service.faq.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={item.q}
                    className={`rounded-[14px] border bg-white overflow-hidden transition-all ${
                      isOpen ? 'border-[#FFCC00] shadow-md' : 'border-[#131313]/12'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                      className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left cursor-pointer"
                    >
                      <span className="text-[14.5px] font-bold text-[#131313]">{item.q}</span>
                      <span
                        className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-transform ${
                          isOpen ? 'bg-[#FFCC00] text-[#131313] rotate-45' : 'bg-[#F5F4EE]'
                        }`}
                      >
                        <Plus size={15} strokeWidth={2.5} />
                      </span>
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.24 }}
                        >
                          <div className="px-5 pb-4 text-[14px] font-light leading-[1.66] text-[#1F2124]/80 border-t border-[#131313]/8">
                            {item.a}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Explore Related / Sub-Services */}
          <div className="lg:col-span-6">
            <h2 className="text-[1.6rem] sm:text-[2rem] font-extrabold text-[#131313] mb-5">
              {service.isPillar ? 'Inside' : 'More in'}{' '}
              <span className="luxury-gold-text">{service.pillarTitle}</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {relatedServices.map((rel, idx) => (
                <a
                  key={rel.slug}
                  href={`#/services/${rel.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate?.(`#/services/${rel.slug}`);
                  }}
                  className="group relative overflow-hidden flex items-center justify-between gap-3 rounded-[16px] border border-[#131313]/12 bg-[#FAF9F5] hover:bg-[#131313] hover:border-[#131313] px-4 py-4 text-[#131313] hover:text-[#FFCC00] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_30px_rgba(19,19,19,0.14)]"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="w-8 h-8 rounded-full bg-[#FFF8DC] border border-[#FFCC00]/45 text-[#A67800] group-hover:bg-[#FFCC00] group-hover:text-[#131313] text-[11px] font-extrabold flex items-center justify-center shrink-0 transition-colors">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <div className="min-w-0">
                      <span className="block text-[13.5px] sm:text-[14px] font-bold leading-snug truncate">
                        {rel.title}
                      </span>
                      <span className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-[#131313]/45 group-hover:text-[#FFCC00]/75 mt-0.5">
                        Explore
                      </span>
                    </div>
                  </div>
                  <span className="w-7 h-7 rounded-full bg-white group-hover:bg-[#FFCC00] text-[#131313] flex items-center justify-center shrink-0 transition-all duration-200">
                    <ArrowRight
                      size={14}
                      strokeWidth={2.5}
                      className="group-hover:translate-x-0.5 transition-transform"
                    />
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. BOTTOM OBSIDIAN & GOLD CTA */}
      <section
        className="py-14 sm:py-18 text-center border-t border-[#FFCC00]/30"
        style={{
          background: 'linear-gradient(115deg, #070708 0%, #1B1404 55%, #070708 100%)',
        }}
      >
        <div className="w-full max-w-2xl mx-auto px-4 sm:px-8">
          <h2 className="text-[clamp(1.75rem,3.4vw,2.6rem)] font-extrabold text-white">
            Ready to launch <span className="text-[#FFCC00]">{service.title}</span>?
          </h2>
          <p className="mt-3 text-[15px] font-light text-white/75">
            Get a free, tailored roadmap from our Bengaluru team in under 24 hours.
          </p>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              onNavigate?.('#contact');
            }}
            className="mt-7 inline-flex items-center justify-center gap-2 rounded-full bg-[#FFCC00] hover:bg-white text-[#131313] px-8 py-3.5 text-[13px] font-extrabold uppercase tracking-[0.12em] transition-all duration-200 hover:scale-[1.03]"
          >
            <span>Book Free Audit</span>
            <ArrowUpRight size={16} strokeWidth={2.5} />
          </a>
        </div>
      </section>
    </div>
  );
}
