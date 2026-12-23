import { useEffect, useRef, useState } from 'react';
import HeroDodecahedrons from './HeroDodecahedrons';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Compass,
  Mail,
  MapPin,
  Send,
  Target,
  Users,
} from 'lucide-react';
import team1 from '../assets/images/team-1.webp';
import officeStrategist from '../assets/images/office-strategist.webp';
import officeFilmmaker from '../assets/images/office-filmmaker.webp';
import { BRAND, CASE_STUDIES, SERVICES } from '../assets/assetsConfig';
import {
  gsap,
  EASE_EDITORIAL,
  REVEAL_START,
  prefersReducedMotion,
} from '../animations/gsapConfig';
import { animateClipReveal } from '../animations/scrollAnimations';

const WHATSAPP_URL = 'https://wa.me/917411909493';

const TIMELINE_ITEMS = [
  {
    id: '2016',
    year: '2016',
    label: 'Our Birth',
    title: 'Started with one bold goal: measurable creativity.',
    body: 'Regortz began as a small, obsessed creative studio in Bengaluru helping local founders turn their ideas into standout digital brands. From our very first campaign, we paired sharp design with disciplined performance tracking.',
    highlight: 'Founded by strategists, designers, and storytellers.',
    image: CASE_STUDIES[0].image,
    imageAlt: 'Regortz founding brand identity work',
  },
  {
    id: '2018',
    year: '2018',
    label: 'Team Work',
    title: 'Growing into a multi-disciplinary creative house.',
    body: 'As demand grew, we brought paid media buyers, filmmakers, copywriters, and full-stack developers under one roof—eliminating the gap between great creative and real commercial ROI.',
    highlight: 'Integrated strategy, production, and ad buying.',
    image: officeStrategist,
    imageAlt: 'Regortz team collaborating in studio',
  },
  {
    id: '2020',
    year: '2020',
    label: 'Bengaluru HQ',
    title: 'Expanding across India from Residency Road.',
    body: 'We launched our dedicated Bengaluru headquarters and production studio, scaling campaigns across D2C, real estate, clinics, SaaS, and hospitality brands nationwide.',
    highlight: '100+ active brand partnerships across India.',
    image: SERVICES[1].image,
    imageAlt: 'Regortz Bengaluru headquarters studio',
  },
  {
    id: '2023',
    year: '2023',
    label: 'Rego Tech',
    title: 'Engineering websites, apps, CRMs & tracking.',
    body: 'Launching REGO TECH meant our clients no longer stopped at social media posts. We built high-converting landing pages, SaaS products, e-commerce stores, and end-to-end CRM attribution.',
    highlight: 'Closed-loop tracking from click to closed sale.',
    image: SERVICES[0].image,
    imageAlt: 'Regortz Rego Tech web and CRM engineering',
  },
  {
    id: '2025',
    year: '2025',
    label: 'AI-Driven Growth',
    title: 'Powering tomorrow with AI video, CGI & smart ads.',
    body: 'Today, Regortz combines AI-assisted video production, CGI advertising, GPT/AI ad placements, and performance creative to help ambitious brands scale faster than ever.',
    highlight: '450+ five-star Google Reviews · 1,000+ Clients Served.',
    image: CASE_STUDIES[2].image,
    imageAlt: 'Regortz AI-driven creative campaign',
  },
];

function WhatsAppIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.46 0 .09 5.37.09 11.97c0 2.11.55 4.17 1.6 5.99L0 24l6.21-1.63a11.92 11.92 0 0 0 5.85 1.5h.01c6.59 0 11.96-5.37 11.96-11.97 0-3.2-1.25-6.2-3.51-8.42ZM12.06 21.85h-.01a9.9 9.9 0 0 1-5.05-1.38l-.36-.22-3.68.97.98-3.59-.24-.37a9.88 9.88 0 0 1-1.52-5.29c0-5.46 4.44-9.9 9.9-9.9 2.64 0 5.13 1.03 7 2.9a9.84 9.84 0 0 1 2.9 7c-.01 5.45-4.45 9.88-9.92 9.88Zm5.43-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.47-1.75-1.64-2.05-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.21 5.08 4.5.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35Z" />
    </svg>
  );
}

export default function AboutPage({ onNavigate }) {
  const pageRef = useRef(null);
  const [activeTab, setActiveTab] = useState(0);
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const activeMilestone = TIMELINE_ITEMS[activeTab];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (prefersReducedMotion()) return;

      gsap.fromTo(
        '.about-hero-item',
        { y: 18, opacity: 0.2 },
        { y: 0, opacity: 1, duration: 0.48, stagger: 0.06, ease: EASE_EDITORIAL }
      );

      gsap.utils.toArray('.about-reveal').forEach((el) => {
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

      const whyMedia = pageRef.current?.querySelector('.about-why-media');
      if (whyMedia) {
        animateClipReveal(whyMedia, {
          trigger: whyMedia,
          start: REVEAL_START,
          duration: 0.48,
          direction: 'up',
          scaleFrom: 1.04,
        });
      }

      gsap.to('.about-layer-back', {
        yPercent: -4,
        ease: 'none',
        scrollTrigger: {
          trigger: '.about-layer-stage',
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.8,
        },
      });

      gsap.to('.about-layer-front', {
        yPercent: 5,
        ease: 'none',
        scrollTrigger: {
          trigger: '.about-layer-stage',
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.8,
        },
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.phone.trim()) return;
    setSubmitted(true);
    setForm({ name: '', email: '', phone: '', message: '' });
  };

  return (
    <div
      ref={pageRef}
      className="bg-white text-[#131313]"
      style={{ fontFamily: "'Outfit', 'Satoshi', sans-serif" }}
    >
      {/* 1. HERO BANNER */}
      <section
        aria-label="About Us Hero"
        className="relative overflow-hidden pt-[124px] pb-16 sm:pt-[148px] sm:pb-22 md:pt-[160px] md:pb-24 text-center"
        style={{
          background: 'linear-gradient(125deg, #050506 0%, #171206 52%, #291E03 100%)',
        }}
      >
        {/* Subtle Gold Architectural Grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              'linear-gradient(to right, #FFCC00 1px, transparent 1px), linear-gradient(to bottom, #FFCC00 1px, transparent 1px)',
            backgroundSize: '56px 56px',
          }}
        />
        {/* Ambient Gold Spotlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 -top-24 -translate-x-1/2 w-[560px] h-[300px] rounded-full bg-[#FFCC00]/22 blur-[110px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#FFCC00]/0 via-[#FFCC00]/80 to-[#FFCC00]/0"
        />
        <HeroDodecahedrons />

        <div className="relative z-10 w-full max-w-[900px] mx-auto px-4 sm:px-8">
          <div className="about-hero-item inline-flex items-center gap-2 text-[11px] sm:text-[12px] font-bold uppercase tracking-[0.22em] text-white/65 mb-4">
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
            <span className="text-[#FFCC00]">About Us</span>
          </div>

          <h1 className="about-hero-item text-[clamp(2.4rem,5.4vw,4.25rem)] font-extrabold tracking-[-0.03em] leading-[1.06] text-white">
            About <span className="text-[#FFCC00]">Us</span>
          </h1>

          <p className="about-hero-item mt-4 sm:mt-5 text-[15px] sm:text-[17.5px] font-light leading-[1.68] text-white/78 max-w-2xl mx-auto">
            We are Bengaluru&apos;s integrated creative, AI-driven marketing, and web technology
            agency—partnering with ambitious founders to build standout brands, generate qualified
            leads, and drive measurable revenue across India.
          </p>
        </div>
      </section>

      {/* 2. AGENCY INTRO & FIRST CONVERSATION (2-Column Split) */}
      <section className="py-14 sm:py-20 md:py-24 bg-white">
        <div className="w-full max-w-[1180px] mx-auto px-4 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left Copy Column */}
            <div className="about-reveal lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-[#131313]/12 bg-[#FFFDF4] mb-4">
                <span className="w-2 h-2 rotate-45 bg-[#FFCC00] border border-[#131313]/30" />
                <span className="font-ui text-[10.5px] font-bold uppercase tracking-[0.2em] text-[#131313]">
                  Who We Are
                </span>
              </div>

              <h2 className="text-[clamp(1.9rem,3.6vw,2.85rem)] font-extrabold tracking-[-0.025em] leading-[1.12] text-[#131313]">
                We are <span className="luxury-gold-text">REGORTZ</span>
              </h2>

              <p className="mt-4 text-[15px] sm:text-[16px] font-light leading-[1.72] text-[#1F2124]/82">
                At Regortz, we don&apos;t just market brands—we architect success stories. By
                uniting{' '}
                <a
                  href="#service-tech"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate?.('#service-tech');
                  }}
                  className="font-semibold text-[#B88200] hover:text-[#131313] underline underline-offset-4 transition-colors"
                >
                  REGO TECH
                </a>{' '}
                (high-converting websites, apps &amp; CRM systems),{' '}
                <a
                  href="#service-growth"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate?.('#service-growth');
                  }}
                  className="font-semibold text-[#B88200] hover:text-[#131313] underline underline-offset-4 transition-colors"
                >
                  REGO GROWTH
                </a>{' '}
                (AI-driven paid acquisition &amp; sales tracking), and{' '}
                <a
                  href="#service-social"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate?.('#service-social');
                  }}
                  className="font-semibold text-[#B88200] hover:text-[#131313] underline underline-offset-4 transition-colors"
                >
                  REGO SOCIAL
                </a>{' '}
                (content, branding &amp; CGI films), we turn attention into pipeline.
              </p>

              <h3 className="mt-8 text-[1.25rem] sm:text-[1.45rem] font-bold text-[#131313]">
                What to bring to your first conversation
              </h3>

              <ul className="mt-3.5 space-y-2.5 text-[14.5px] sm:text-[15.5px] font-light text-[#1F2124]/85">
                <li className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D99B00] mt-2 shrink-0" />
                  <span>
                    <strong className="font-bold text-[#131313]">Website:</strong> Your current
                    URL, target audience, and any key conversion goals.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D99B00] mt-2 shrink-0" />
                  <span>
                    <strong className="font-bold text-[#131313]">Campaign:</strong> Your monthly
                    growth objective, channels you&apos;ve tried, and ideal lead cost.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D99B00] mt-2 shrink-0" />
                  <span>
                    <strong className="font-bold text-[#131313]">App &amp; Creative:</strong> A
                    brief overview of your product, launch timeline, and brand references.
                  </span>
                </li>
              </ul>

              <p className="mt-4 text-[14px] sm:text-[15px] font-light leading-[1.68] text-[#69727D]">
                Don&apos;t have everything mapped out yet? No problem—our Bengaluru strategy team
                will run a quick discovery audit and send a clear roadmap before you commit.
              </p>
            </div>

            {/* Right Portrait Column + Floating 1,000+ Stat Badge */}
            <div className="about-reveal lg:col-span-5 relative flex justify-center lg:justify-end">
              <div className="relative w-full max-w-[400px]">
                {/* Gold Decorative Offset Frame */}
                <div
                  aria-hidden="true"
                  className="hidden sm:block absolute -bottom-3.5 -right-3.5 inset-0 rounded-[24px] bg-[#FFCC00]/25 border border-[#FFCC00]/50"
                />

                <div className="relative z-10 aspect-[4/4.7] w-full rounded-[22px] overflow-hidden border border-[#131313]/12 shadow-[0_24px_56px_rgba(19,19,19,0.14)] bg-[#EFECE3]">
                  <img
                    src={team1}
                    alt="Regortz leadership portrait"
                    decoding="async"
                    className="w-full h-full object-cover object-top"
                  />
                </div>

                {/* Floating Stat Badge Overlapping Left Edge */}
                <div className="absolute -left-2 sm:-left-8 bottom-6 sm:bottom-12 z-20 bg-white rounded-[14px] sm:rounded-[16px] border border-[#131313]/10 shadow-[0_18px_42px_rgba(19,19,19,0.16)] px-3.5 sm:px-5 py-3 sm:py-4 flex items-center gap-3 sm:gap-3.5">
                  <div className="w-11 h-11 rounded-[12px] bg-[#FFCC00] text-[#131313] flex items-center justify-center shrink-0">
                    <Users size={21} strokeWidth={2.3} />
                  </div>
                  <div>
                    <p className="text-[1.4rem] sm:text-[1.65rem] font-extrabold leading-none text-[#131313] tabular-nums">
                      1,000+
                    </p>
                    <p className="text-[11.5px] sm:text-[12px] font-semibold text-[#69727D] mt-0.5">
                      Clients Served
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. MISSION & VISION CARDS */}
      <section className="py-6 sm:py-10 bg-white">
        <div className="w-full max-w-[1180px] mx-auto px-4 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-7 items-stretch">
            {/* Our Mission (Obsidian + Gold) */}
            <div className="about-reveal relative overflow-hidden rounded-[22px] bg-[#0B0B0D] text-white p-8 sm:p-11 text-center border border-[#FFCC00]/30 shadow-[0_20px_48px_rgba(19,19,19,0.16)] hover:-translate-y-1 transition-transform duration-300 flex flex-col justify-center">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-20 -right-20 w-56 h-56 rounded-full bg-[#FFCC00]/16 blur-[60px]"
              />
              <div className="relative z-10 w-12 h-12 rounded-full bg-[#FFCC00] text-[#131313] mx-auto flex items-center justify-center mb-5 shadow-md">
                <Target size={23} strokeWidth={2.3} />
              </div>
              <h2 className="relative z-10 text-[1.65rem] sm:text-[1.95rem] font-extrabold text-[#FFCC00] tracking-[-0.02em]">
                Our Mission
              </h2>
              <p className="relative z-10 mt-3.5 text-[14.5px] sm:text-[15.5px] font-light leading-[1.7] text-white/82 max-w-md mx-auto">
                To empower ambitious businesses in Bengaluru and across India with AI-driven
                marketing, high-converting technology, and unforgettable creative campaigns that
                deliver transparent, compounding ROI.
              </p>
            </div>

            {/* Our Vision (Liquid Gold + Obsidian) */}
            <div
              className="about-reveal relative overflow-hidden rounded-[22px] text-[#131313] p-8 sm:p-11 text-center border border-[#131313]/15 shadow-[0_20px_48px_rgba(201,146,0,0.2)] hover:-translate-y-1 transition-transform duration-300 flex flex-col justify-center"
              style={{
                background: 'linear-gradient(135deg, #FFE466 0%, #FFCC00 55%, #E8AF00 100%)',
              }}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-20 -left-20 w-56 h-56 rounded-full bg-white/30 blur-[60px]"
              />
              <div className="relative z-10 w-12 h-12 rounded-full bg-[#131313] text-[#FFCC00] mx-auto flex items-center justify-center mb-5 shadow-md">
                <Compass size={23} strokeWidth={2.3} />
              </div>
              <h2 className="relative z-10 text-[1.65rem] sm:text-[1.95rem] font-extrabold text-[#131313] tracking-[-0.02em]">
                Our Vision
              </h2>
              <p className="relative z-10 mt-3.5 text-[14.5px] sm:text-[15.5px] font-normal leading-[1.7] text-[#131313]/85 max-w-md mx-auto">
                To become India&apos;s most trusted full-stack growth partner—where creativity,
                engineering, and data science operate seamlessly under one roof to build category
                leaders.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. MID-PAGE CORPORATE SPLIT (Overlapping Layered Photos Left + Copy Right) */}
      <section className="py-16 sm:py-22 md:py-26 bg-[#F9F8F5] mt-12 sm:mt-16 border-y border-[#131313]/8">
        <div className="w-full max-w-[1180px] mx-auto px-4 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Layered Photo Composition */}
            <div className="about-layer-stage lg:col-span-6 relative pb-8 sm:pb-12 pr-6 sm:pr-12">
              <div className="about-layer-back w-[86%] aspect-[4/3] rounded-[20px] overflow-hidden border-4 border-white shadow-[0_20px_48px_rgba(19,19,19,0.14)] bg-[#131313]">
                <img
                  src={officeStrategist}
                  alt="Regortz digital strategy workspace"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="about-layer-front absolute right-0 bottom-0 w-[56%] aspect-[4/3] rounded-[18px] overflow-hidden border-4 border-white shadow-[0_20px_48px_rgba(19,19,19,0.18)] bg-[#131313]">
                <img
                  src={officeFilmmaker}
                  alt="Regortz creative filmmaking team"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Right Editorial Copy */}
            <div className="about-reveal lg:col-span-6">
              <h2 className="text-[clamp(1.65rem,3vw,2.35rem)] font-extrabold tracking-[-0.02em] leading-[1.18] text-[#131313]">
                Built for performance, crafted for{' '}
                <span className="luxury-gold-text">lasting brand equity</span>
              </h2>

              <p className="mt-4 text-[15px] sm:text-[16px] font-light leading-[1.72] text-[#1F2124]/82">
                Most agencies split creative, performance ads, and web development across separate
                vendors. At Regortz, our{' '}
                <a
                  href="#service-growth"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate?.('#service-growth');
                  }}
                  className="font-semibold text-[#B88200] hover:underline"
                >
                  paid advertising
                </a>{' '}
                and{' '}
                <a
                  href="#service-social"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate?.('#service-social');
                  }}
                  className="font-semibold text-[#B88200] hover:underline"
                >
                  social content
                </a>{' '}
                specialists collaborate daily with UI/UX designers and engineers so every landing
                page loads fast, looks luxury, and tracks every enquiry directly into your CRM.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-2.5">
                {['10+ Years Experience', '450+ 5★ Google Reviews', 'Bengaluru HQ'].map((pill) => (
                  <span
                    key={pill}
                    className="inline-flex items-center gap-1.5 rounded-full bg-white border border-[#131313]/12 px-4 py-1.5 text-[12px] font-bold text-[#131313] shadow-sm"
                  >
                    <Award size={13} className="text-[#C99200]" />
                    <span>{pill}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. INTERACTIVE COMPANY TIMELINE */}
      <section
        aria-label="Regortz Company Timeline"
        className="relative overflow-hidden py-16 sm:py-22 md:py-26"
        style={{
          background: 'linear-gradient(115deg, #070708 0%, #161208 55%, #2B1F03 100%)',
        }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 inset-x-0 h-[1.5px] bg-gradient-to-r from-[#FFCC00]/0 via-[#FFCC00]/75 to-[#FFCC00]/0"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 inset-x-0 h-[1.5px] bg-gradient-to-r from-[#FFCC00]/0 via-[#FFCC00]/75 to-[#FFCC00]/0"
        />

        <div className="relative z-10 w-full max-w-[1180px] mx-auto px-4 sm:px-8 lg:px-10">
          <div className="text-center max-w-xl mx-auto mb-9 sm:mb-12">
            <span className="inline-block text-[11px] font-bold uppercase tracking-[0.22em] text-[#FFCC00] mb-2.5">
              Our Journey
            </span>
            <h2 className="text-[clamp(1.85rem,3.4vw,2.75rem)] font-extrabold text-white tracking-[-0.02em]">
              Growing with <span className="text-[#FFCC00]">ambitious brands</span>
            </h2>
          </div>

          {/* 5-Tab Horizontal Selector Row */}
          <div
            role="tablist"
            aria-label="Company milestones"
            className="flex items-center sm:justify-center gap-2.5 sm:gap-3 overflow-x-auto pb-2 mb-9 sm:mb-12 no-scrollbar"
          >
            {TIMELINE_ITEMS.map((item, idx) => {
              const isActive = idx === activeTab;
              return (
                <button
                  key={item.id}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(idx)}
                  className={`shrink-0 rounded-[12px] px-4 sm:px-5 py-2.5 sm:py-3 text-left transition-all duration-200 border cursor-pointer ${
                    isActive
                      ? 'bg-[#FFCC00] text-[#131313] border-[#FFCC00] shadow-[0_10px_28px_rgba(255,210,0,0.3)]'
                      : 'bg-white/[0.08] text-white border-white/15 hover:border-[#FFCC00]/60 hover:bg-white/[0.14]'
                  }`}
                >
                  <span className="block text-[11px] font-extrabold uppercase tracking-[0.14em] opacity-80">
                    {item.year}
                  </span>
                  <span className="block text-[13.5px] sm:text-[14.5px] font-bold whitespace-nowrap">
                    {item.label}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Tab 2-Column Panel */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeMilestone.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center bg-white/[0.04] backdrop-blur-sm rounded-[22px] border border-white/12 p-6 sm:p-9 lg:p-10"
            >
              <div className="lg:col-span-7">
                <span className="inline-flex items-center gap-2 rounded-full bg-[#FFCC00]/15 border border-[#FFCC00]/45 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#FFCC00] mb-4">
                  {activeMilestone.year} · {activeMilestone.label}
                </span>
                <h3 className="text-[1.45rem] sm:text-[1.95rem] font-extrabold text-white leading-[1.2]">
                  {activeMilestone.title}
                </h3>
                <p className="mt-4 text-[14.5px] sm:text-[16px] font-light leading-[1.72] text-white/80">
                  {activeMilestone.body}
                </p>
                <p className="mt-5 inline-flex items-center gap-2 text-[13.5px] font-bold text-[#FFCC00]">
                  <CheckCircle2 size={16} strokeWidth={2.4} />
                  <span>{activeMilestone.highlight}</span>
                </p>
              </div>

              <div className="lg:col-span-5">
                <div className="aspect-[16/11] w-full rounded-[16px] overflow-hidden border border-[#FFCC00]/30 shadow-2xl bg-black">
                  <img
                    src={activeMilestone.image}
                    alt={activeMilestone.imageAlt}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* 6. "WHY CHOOSE US?" CENTERED VISUAL */}
      <section className="py-16 sm:py-22 bg-white text-center">
        <div className="w-full max-w-[920px] mx-auto px-4 sm:px-8">
          <h2 className="text-[clamp(1.9rem,3.6vw,2.9rem)] font-extrabold tracking-[-0.025em] text-[#131313]">
            Why Choose <span className="luxury-gold-text">Regortz?</span>
          </h2>

          <div className="about-why-media clip-reveal-media mt-8 sm:mt-10 rounded-[22px] overflow-hidden border border-[#131313]/12 shadow-[0_24px_60px_rgba(19,19,19,0.14)] bg-[#131313]">
            <img
              src={SERVICES[2].image}
              alt="Regortz creative production team at work"
              loading="lazy"
              decoding="async"
              className="w-full aspect-[16/9] object-cover"
            />
          </div>
        </div>
      </section>

      {/* 7. EDITORIAL / SERVICE DETAILS STACK */}
      <section className="pb-16 sm:pb-24 bg-white">
        <div className="w-full max-w-[820px] mx-auto px-4 sm:px-8 space-y-11 sm:space-y-13">
          <div className="about-reveal">
            <h2 className="text-[1.5rem] sm:text-[1.85rem] font-extrabold text-[#131313] tracking-[-0.02em]">
              Who we work with
            </h2>
            <p className="mt-3 text-[15px] sm:text-[16px] font-light leading-[1.74] text-[#1F2124]/82">
              From high-growth D2C brands and Bengaluru tech startups to real estate developers,
              clinics, automotive brands, hospitality groups, education institutes, and e-commerce
              retailers—we partner with teams that care about measurable outcomes, not vanity
              metrics.
            </p>
          </div>

          <div>
            <h2 className="text-[1.5rem] sm:text-[1.85rem] font-extrabold text-[#131313] tracking-[-0.02em]">
              What we do
            </h2>
            <ul className="mt-4 space-y-3 text-[15px] sm:text-[16px] font-light leading-[1.68] text-[#1F2124]/84">
              <li className="flex items-start gap-2.5">
                <span className="w-2 h-2 rounded-full bg-[#FFCC00] border border-[#131313]/30 mt-2 shrink-0" />
                <span>
                  <strong className="font-bold text-[#131313]">REGO GROWTH:</strong> Meta Ads,
                  Google Ads, LinkedIn Ads, GPT/AI Ads, CRM integration, sales tracking, Bulk
                  WhatsApp, and Bulk SMS.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="w-2 h-2 rounded-full bg-[#FFCC00] border border-[#131313]/30 mt-2 shrink-0" />
                <span>
                  <strong className="font-bold text-[#131313]">REGO TECH:</strong> Single-page
                  sites, high-converting landing pages, corporate websites, mobile apps, CRMs,
                  SaaS/Micro-SaaS, and e-commerce stores.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="w-2 h-2 rounded-full bg-[#FFCC00] border border-[#131313]/30 mt-2 shrink-0" />
                <span>
                  <strong className="font-bold text-[#131313]">REGO SOCIAL:</strong> Social media
                  strategy &amp; handling, branding, original content creation, CGI advertising, and
                  AI-assisted video production.
                </span>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-[1.5rem] sm:text-[1.85rem] font-extrabold text-[#131313] tracking-[-0.02em]">
              How we work with you
            </h2>
            <p className="mt-3 text-[15px] sm:text-[16px] font-light leading-[1.74] text-[#1F2124]/82">
              Every engagement starts with agreed KPIs, clear scope, and realistic timelines. Our
              account strategists share transparent weekly updates and monthly performance reviews
              tied directly to qualified enquiries, calls, WhatsApp leads, and revenue—never just
              likes or impressions.
            </p>
          </div>

          <div className="about-reveal rounded-[18px] bg-[#F9F8F5] border border-[#131313]/10 p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-full bg-[#FFCC00] text-[#131313] flex items-center justify-center shrink-0 mt-0.5">
                <MapPin size={18} strokeWidth={2.3} />
              </div>
              <div>
                <h3 className="text-[1.15rem] font-bold text-[#131313]">Visit us</h3>
                <p className="mt-1 text-[14.5px] font-light text-[#1F2124]/80">{BRAND.address}</p>
              </div>
            </div>
            <a
              href={BRAND.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#131313] hover:bg-[#FFCC00] text-[#FFCC00] hover:text-[#131313] px-5 py-2.5 text-[12px] font-bold uppercase tracking-[0.1em] transition-colors shrink-0"
            >
              <span>Directions</span>
              <ArrowRight size={14} strokeWidth={2.4} />
            </a>
          </div>
        </div>
      </section>

      {/* 8. BOTTOM LEAD-CAPTURE CTA BAND */}
      <section
        aria-label="Start a project with Regortz"
        className="relative overflow-hidden py-14 sm:py-20 md:py-24"
        style={{
          background: 'linear-gradient(118deg, #070708 0%, #191306 48%, #2E2103 100%)',
        }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 left-1/4 w-[480px] h-[300px] rounded-full bg-[#FFCC00]/18 blur-[100px]"
        />

        <div className="relative z-10 w-full max-w-[1180px] mx-auto px-4 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Heading + Direct Buttons */}
            <div className="lg:col-span-6 text-white">
              <p className="text-[11.5px] font-bold uppercase tracking-[0.22em] text-[#FFCC00] mb-3">
                Let&apos;s Build Something Bold
              </p>
              <h2 className="text-[clamp(2.2rem,4.6vw,3.65rem)] font-extrabold tracking-[-0.03em] leading-[1.05]">
                GOT AN <span className="text-[#FFCC00]">IDEA?</span>
              </h2>
              <p className="mt-3 text-[1.1rem] sm:text-[1.35rem] font-light text-white/82">
                Let&apos;s get in touch!
              </p>

              <div className="mt-7 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-[10px] bg-[#FFCC00] hover:bg-white text-[#131313] px-7 py-3.5 text-[14px] font-bold transition-all duration-200 hover:scale-[1.02]"
                >
                  <WhatsAppIcon />
                  <span>WhatsApp</span>
                </a>
                <a
                  href={`mailto:${BRAND.email}`}
                  className="inline-flex items-center justify-center gap-2 rounded-[10px] bg-white hover:bg-[#FFCC00] text-[#131313] px-7 py-3.5 text-[14px] font-bold transition-all duration-200 hover:scale-[1.02]"
                >
                  <Mail size={16} strokeWidth={2.3} />
                  <span>Email</span>
                </a>
              </div>
            </div>

            {/* Right Elevated Lead Form Card */}
            <div className="lg:col-span-6 bg-white rounded-[22px] p-6 sm:p-9 shadow-[0_28px_70px_rgba(0,0,0,0.38)] border border-[#FFCC00]/35">
              {submitted ? (
                <div className="py-10 text-center">
                  <div className="w-14 h-14 rounded-full bg-[#FFCC00] text-[#131313] mx-auto flex items-center justify-center mb-4">
                    <CheckCircle2 size={28} strokeWidth={2.3} />
                  </div>
                  <h3 className="text-2xl font-extrabold text-[#131313]">Message Received!</h3>
                  <p className="mt-2 text-sm text-[#69727D] max-w-sm mx-auto">
                    Our Bengaluru experts will get back to you within one business day.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-6 rounded-full bg-[#131313] text-[#FFCC00] px-6 py-2.5 text-xs font-bold uppercase tracking-[0.12em] cursor-pointer"
                  >
                    Send Another
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <h3 className="text-[1.25rem] sm:text-[1.45rem] font-extrabold text-[#131313] mb-2">
                    Get In Touch With Our Experts
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <input
                      type="text"
                      required
                      placeholder="Name *"
                      value={form.name}
                      onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                      className="w-full rounded-[10px] border border-[#131313]/18 bg-[#F9F8F5] focus:bg-white px-4 py-3 text-[16px] sm:text-[14.5px] text-[#131313] outline-none focus:border-[#D99B00] focus:ring-2 focus:ring-[#FFCC00]/30 transition-all"
                    />
                    <input
                      type="email"
                      required
                      placeholder="Email *"
                      value={form.email}
                      onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                      className="w-full rounded-[10px] border border-[#131313]/18 bg-[#F9F8F5] focus:bg-white px-4 py-3 text-[16px] sm:text-[14.5px] text-[#131313] outline-none focus:border-[#D99B00] focus:ring-2 focus:ring-[#FFCC00]/30 transition-all"
                    />
                  </div>

                  <input
                    type="tel"
                    required
                    placeholder="Phone *"
                    value={form.phone}
                    onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
                    className="w-full rounded-[10px] border border-[#131313]/18 bg-[#F9F8F5] focus:bg-white px-4 py-3 text-[16px] sm:text-[14.5px] text-[#131313] outline-none focus:border-[#D99B00] focus:ring-2 focus:ring-[#FFCC00]/30 transition-all"
                  />

                  <textarea
                    rows={3}
                    placeholder="Message"
                    value={form.message}
                    onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
                    className="w-full rounded-[10px] border border-[#131313]/18 bg-[#F9F8F5] focus:bg-white px-4 py-3 text-[16px] sm:text-[14.5px] text-[#131313] outline-none focus:border-[#D99B00] focus:ring-2 focus:ring-[#FFCC00]/30 transition-all resize-y"
                  />

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-[10px] bg-[#FFCC00] hover:bg-[#131313] text-[#131313] hover:text-[#FFCC00] py-3.5 text-[14px] font-extrabold uppercase tracking-[0.12em] shadow-[0_10px_24px_rgba(255,210,0,0.3)] transition-all duration-200 cursor-pointer"
                  >
                    <span>Send</span>
                    <Send size={15} strokeWidth={2.4} />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
