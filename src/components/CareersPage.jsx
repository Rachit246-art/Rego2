import { useEffect, useRef, useState } from 'react';
import HeroDodecahedrons from './HeroDodecahedrons';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  Briefcase,
  CheckCircle2,
  Clock,
  MapPin,
  Send,
  Sparkles,
  TrendingUp,
  Users,
  X,
} from 'lucide-react';
import { BRAND } from '../assets/assetsConfig';
import {
  gsap,
  EASE_EDITORIAL,
  REVEAL_START,
  prefersReducedMotion,
} from '../animations/gsapConfig';

const PERKS = [
  {
    icon: TrendingUp,
    title: 'Real Growth Ownership',
    desc: 'Work directly with founders and senior leads on high-impact campaigns across India.',
  },
  {
    icon: Sparkles,
    title: 'AI-First Creative Lab',
    desc: 'Experiment with the latest AI video, CGI, automation, and performance tools daily.',
  },
  {
    icon: Users,
    title: 'Tight-Knit Studio',
    desc: 'Collaborate inside our Residency Road Bengaluru studio with zero corporate bloat.',
  },
  {
    icon: Briefcase,
    title: 'Fast Career Velocity',
    desc: 'Merit-led promotions, clear KPIs, and hands-on mentorship across Growth, Tech & Social.',
  },
];

const DEPARTMENTS = ['ALL', 'GROWTH', 'TECH', 'SOCIAL', 'PRODUCTION'];

const OPEN_ROLES = [
  {
    id: 'role-perf',
    title: 'Performance Marketing Specialist',
    dept: 'GROWTH',
    type: 'Full-Time',
    location: 'Bengaluru (On-Site)',
    exp: '2–4 Years',
    summary: 'Plan, launch, and scale high-ROAS Meta, Google, and LinkedIn ad campaigns with closed-loop CRM tracking.',
  },
  {
    id: 'role-crm',
    title: 'CRM & Marketing Automation Lead',
    dept: 'GROWTH',
    type: 'Full-Time',
    location: 'Bengaluru (Hybrid)',
    exp: '2–5 Years',
    summary: 'Architect HubSpot/Zoho pipelines, WhatsApp API flows, GA4 server-side tracking, and attribution dashboards.',
  },
  {
    id: 'role-react',
    title: 'Frontend React / Next.js Developer',
    dept: 'TECH',
    type: 'Full-Time',
    location: 'Bengaluru (Hybrid)',
    exp: '1–4 Years',
    summary: 'Build lightning-fast, luxury animated websites, landing pages, and web apps with Tailwind and GSAP.',
  },
  {
    id: 'role-uiux',
    title: 'UI/UX & Brand Designer',
    dept: 'SOCIAL',
    type: 'Full-Time',
    location: 'Bengaluru (On-Site)',
    exp: '1–3 Years',
    summary: 'Craft editorial brand identities, social carousels, ad creatives, and high-converting Figma layouts.',
  },
  {
    id: 'role-video',
    title: 'Reels & Motion Video Editor',
    dept: 'PRODUCTION',
    type: 'Full-Time',
    location: 'Bengaluru (On-Site)',
    exp: '1–4 Years',
    summary: 'Cut punchy vertical reels, ad films, and AI-assisted/CGI visual campaigns built for high retention.',
  },
  {
    id: 'role-smm',
    title: 'Social Media Strategist',
    dept: 'SOCIAL',
    type: 'Full-Time',
    location: 'Bengaluru (Hybrid)',
    exp: '1–3 Years',
    summary: 'Own monthly content calendars, hook scripting, trend execution, and client reporting across Instagram & LinkedIn.',
  },
];

export default function CareersPage({ onNavigate }) {
  const pageRef = useRef(null);
  const [deptFilter, setDeptFilter] = useState('ALL');
  const [applyingRole, setApplyingRole] = useState(null);
  const [form, setForm] = useState({ name: '', email: '', phone: '', portfolio: '', note: '' });
  const [submitted, setSubmitted] = useState(false);

  const visibleRoles =
    deptFilter === 'ALL'
      ? OPEN_ROLES
      : OPEN_ROLES.filter((role) => role.dept === deptFilter);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (prefersReducedMotion()) return;

      gsap.fromTo(
        '.car-hero-item',
        { y: 18, opacity: 0.2 },
        { y: 0, opacity: 1, duration: 0.45, stagger: 0.05, ease: EASE_EDITORIAL }
      );

      gsap.utils.toArray('.car-reveal').forEach((el) => {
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
  }, [deptFilter]);

  useEffect(() => {
    document.body.style.overflow = applyingRole ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [applyingRole]);

  const handleApplySubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.phone.trim()) return;
    setSubmitted(true);
    setForm({ name: '', email: '', phone: '', portfolio: '', note: '' });
  };

  return (
    <div
      ref={pageRef}
      className="bg-white text-[#131313] min-h-screen"
      style={{ fontFamily: "'Outfit', 'Satoshi', sans-serif" }}
    >
      {/* 1. BLACK & GOLD HERO BANNER */}
      <section
        aria-label="Careers Hero"
        className="relative overflow-hidden pt-[104px] pb-10 sm:pt-[148px] sm:pb-20 md:pt-[160px] md:pb-22 text-center"
        style={{
          background: 'linear-gradient(125deg, #050506 0%, #151005 55%, #281D03 100%)',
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
          className="pointer-events-none absolute left-1/2 -top-24 -translate-x-1/2 w-[560px] h-[300px] rounded-full bg-[#FFCC00]/22 blur-[110px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#FFCC00]/0 via-[#FFCC00]/80 to-[#FFCC00]/0"
        />
        <HeroDodecahedrons />

        <div className="relative z-10 w-full max-w-[920px] mx-auto px-4 sm:px-8">
          <div className="car-hero-item inline-flex items-center gap-2 text-[11px] sm:text-[12px] font-bold uppercase tracking-[0.22em] text-white/65 mb-4">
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
            <span className="text-[#FFCC00]">Careers</span>
          </div>

          <h1 className="car-hero-item text-[clamp(1.95rem,6vw,4.35rem)] font-extrabold tracking-[-0.03em] leading-[1.08] text-white">
            Build Bold Work at <span className="text-[#FFCC00]">Regortz</span>
          </h1>

          <p className="car-hero-item mt-3.5 sm:mt-4 text-[14px] sm:text-[17.5px] font-light leading-[1.64] text-white/78 max-w-2xl mx-auto">
            Join a high-energy Bengaluru team of marketers, filmmakers, designers, and engineers
            creating AI-driven campaigns that actually move revenue.
          </p>

          <div className="car-hero-item mt-7 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
            {['35+ Team Members', 'Bengaluru Studio', '6 Open Roles'].map((pill) => (
              <span
                key={pill}
                className="rounded-full bg-white/[0.08] border border-[#FFCC00]/40 px-4 py-1.5 text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#FFCC00]"
              >
                {pill}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 2. WHY WORK AT REGORTZ (4-Column Grid) */}
      <section className="py-14 sm:py-20 bg-white">
        <div className="w-full max-w-[1180px] mx-auto px-4 sm:px-8 lg:px-10">
          <div className="text-center max-w-xl mx-auto mb-10 sm:mb-12">
            <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#B88200]">
              Life &amp; Culture
            </span>
            <h2 className="mt-2 text-[clamp(1.8rem,3.4vw,2.65rem)] font-extrabold text-[#131313] tracking-[-0.02em]">
              Why Work With <span className="luxury-gold-text">Us</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
            {PERKS.map((perk) => {
              const Icon = perk.icon;
              return (
                <article
                  key={perk.title}
                  className="car-reveal rounded-[16px] sm:rounded-[18px] bg-[#F9F8F5] border border-[#131313]/10 hover:border-[#FFCC00] hover:bg-white hover:shadow-[0_16px_38px_rgba(19,19,19,0.08)] p-5 sm:p-6 transition-all duration-300"
                >
                  <div className="w-11 h-11 rounded-[12px] bg-[#FFCC00] text-[#131313] flex items-center justify-center mb-4">
                    <Icon size={21} strokeWidth={2.2} />
                  </div>
                  <h3 className="text-[1.08rem] font-extrabold text-[#131313]">{perk.title}</h3>
                  <p className="mt-2 text-[14px] font-light leading-[1.6] text-[#1F2124]/80">
                    {perk.desc}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. OPEN POSITIONS */}
      <section className="py-14 sm:py-20 bg-[#F9F8F5] border-y border-[#131313]/10">
        <div className="w-full max-w-[1100px] mx-auto px-4 sm:px-8">
          <div className="text-center max-w-xl mx-auto mb-8 sm:mb-10">
            <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#B88200]">
              Open Positions
            </span>
            <h2 className="mt-2 text-[clamp(1.8rem,3.4vw,2.65rem)] font-extrabold text-[#131313] tracking-[-0.02em]">
              Current <span className="luxury-gold-text">Openings</span>
            </h2>
          </div>

          {/* Department Filter Pills */}
          <div className="flex items-center sm:justify-center gap-2.5 overflow-x-auto pb-2 mb-8 no-scrollbar">
            {DEPARTMENTS.map((dept) => {
              const active = deptFilter === dept;
              return (
                <button
                  key={dept}
                  type="button"
                  onClick={() => setDeptFilter(dept)}
                  className={`shrink-0 rounded-full px-4 sm:px-5 py-2 text-[11px] sm:text-[12px] font-bold uppercase tracking-[0.12em] border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#131313] text-[#FFCC00] border-[#131313]'
                      : 'bg-white text-[#131313]/80 border-[#131313]/15 hover:border-[#FFCC00]'
                  }`}
                >
                  {dept}
                </button>
              );
            })}
          </div>

          {/* Role Cards Stack */}
          <div className="space-y-4">
            {visibleRoles.map((role) => (
              <article
                key={role.id}
                className="car-reveal rounded-[18px] bg-white border border-[#131313]/10 hover:border-[#FFCC00] hover:shadow-[0_14px_34px_rgba(19,19,19,0.08)] p-5 sm:p-7 flex flex-col md:flex-row md:items-center justify-between gap-5 transition-all duration-300"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span className="rounded-full bg-[#FFCC00] text-[#131313] px-3 py-0.5 text-[10.5px] font-extrabold uppercase tracking-[0.1em]">
                      {role.dept}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[12px] font-medium text-[#69727D]">
                      <MapPin size={13} /> {role.location}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[12px] font-medium text-[#69727D]">
                      <Clock size={13} /> {role.type} · {role.exp}
                    </span>
                  </div>

                  <h3 className="text-[1.2rem] sm:text-[1.35rem] font-extrabold text-[#131313]">
                    {role.title}
                  </h3>
                  <p className="mt-1.5 text-[14px] sm:text-[14.5px] font-light leading-[1.6] text-[#1F2124]/80 max-w-2xl">
                    {role.summary}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setApplyingRole(role);
                  }}
                  className="w-full md:w-auto shrink-0 inline-flex items-center justify-center gap-2 rounded-full bg-[#131313] hover:bg-[#FFCC00] text-[#FFCC00] hover:text-[#131313] px-6 py-3 text-[12.5px] font-extrabold uppercase tracking-[0.1em] transition-colors cursor-pointer"
                >
                  <span>Apply Now</span>
                  <ArrowUpRight size={15} strokeWidth={2.5} />
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. SPONTANEOUS APPLICATION CTA (Black & Gold) */}
      <section
        className="py-14 sm:py-18 text-center border-t border-[#FFCC00]/30"
        style={{
          background: 'linear-gradient(115deg, #070708 0%, #1B1404 55%, #070708 100%)',
        }}
      >
        <div className="w-full max-w-2xl mx-auto px-4 sm:px-8">
          <h2 className="text-[clamp(1.75rem,3.4vw,2.6rem)] font-extrabold text-white">
            Don&apos;t see your <span className="text-[#FFCC00]">role?</span>
          </h2>
          <p className="mt-3 text-[15px] font-light text-white/75">
            Send your portfolio or resume straight to our Bengaluru hiring team—we&apos;re always
            excited to meet standout talent.
          </p>
          <a
            href={`mailto:${BRAND.email}?subject=Career%20Application%20-%20Regortz`}
            className="mt-7 inline-flex items-center justify-center gap-2 rounded-full bg-[#FFCC00] hover:bg-white text-[#131313] px-8 py-3.5 text-[13px] font-extrabold uppercase tracking-[0.12em] transition-all duration-200 hover:scale-[1.03]"
          >
            <span>Send Resume</span>
            <ArrowUpRight size={16} strokeWidth={2.5} />
          </a>
        </div>
      </section>

      {/* APPLICATION MODAL */}
      <AnimatePresence>
        {applyingRole && (
          <motion.div
            key="career-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setApplyingRole(null)}
            className="fixed inset-0 z-[95] bg-black/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.96 }}
              transition={{ duration: 0.24 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg max-h-[90svh] overflow-y-auto bg-white rounded-[18px] sm:rounded-[22px] p-5 sm:p-8 shadow-2xl border border-[#131313]/15 relative"
            >
              <button
                type="button"
                onClick={() => setApplyingRole(null)}
                aria-label="Close application form"
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#F5F4EE] hover:bg-[#FFCC00] text-[#131313] flex items-center justify-center transition-colors cursor-pointer"
              >
                <X size={18} strokeWidth={2.4} />
              </button>

              {submitted ? (
                <div className="py-8 text-center">
                  <div className="w-14 h-14 rounded-full bg-[#FFCC00] text-[#131313] mx-auto flex items-center justify-center mb-4">
                    <CheckCircle2 size={28} strokeWidth={2.3} />
                  </div>
                  <h3 className="text-2xl font-extrabold text-[#131313]">Application Sent!</h3>
                  <p className="mt-2 text-sm text-[#69727D]">
                    Thanks for applying for <strong>{applyingRole.title}</strong>. Our team will
                    review your profile and reach out shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => setApplyingRole(null)}
                    className="mt-6 rounded-full bg-[#131313] text-[#FFCC00] px-6 py-2.5 text-xs font-bold uppercase tracking-[0.12em] cursor-pointer"
                  >
                    Done
                  </button>
                </div>
              ) : (
                <form onSubmit={handleApplySubmit} className="space-y-4">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#B88200]">
                      Apply · {applyingRole.dept}
                    </span>
                    <h3 className="mt-1 text-xl sm:text-2xl font-extrabold text-[#131313] pr-8">
                      {applyingRole.title}
                    </h3>
                  </div>

                  <input
                    type="text"
                    required
                    placeholder="Full Name *"
                    value={form.name}
                    onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                    className="w-full rounded-[10px] border border-[#131313]/18 bg-[#F9F8F5] focus:bg-white px-4 py-3 text-[16px] sm:text-[14.5px] outline-none focus:border-[#D99B00]"
                  />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <input
                      type="email"
                      required
                      placeholder="Email *"
                      value={form.email}
                      onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                      className="w-full rounded-[10px] border border-[#131313]/18 bg-[#F9F8F5] focus:bg-white px-4 py-3 text-[16px] sm:text-[14.5px] outline-none focus:border-[#D99B00]"
                    />
                    <input
                      type="tel"
                      required
                      placeholder="Phone *"
                      value={form.phone}
                      onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
                      className="w-full rounded-[10px] border border-[#131313]/18 bg-[#F9F8F5] focus:bg-white px-4 py-3 text-[16px] sm:text-[14.5px] outline-none focus:border-[#D99B00]"
                    />
                  </div>
                  <input
                    type="url"
                    placeholder="Portfolio / LinkedIn / Resume URL"
                    value={form.portfolio}
                    onChange={(e) => setForm((p) => ({ ...p, portfolio: e.target.value }))}
                    className="w-full rounded-[10px] border border-[#131313]/18 bg-[#F9F8F5] focus:bg-white px-4 py-3 text-[16px] sm:text-[14.5px] outline-none focus:border-[#D99B00]"
                  />
                  <textarea
                    rows={3}
                    placeholder="Tell us briefly why you'd be a great fit..."
                    value={form.note}
                    onChange={(e) => setForm((p) => ({ ...p, note: e.target.value }))}
                    className="w-full rounded-[10px] border border-[#131313]/18 bg-[#F9F8F5] focus:bg-white px-4 py-3 text-[16px] sm:text-[14.5px] outline-none focus:border-[#D99B00] resize-y"
                  />
                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#FFCC00] hover:bg-[#131313] text-[#131313] hover:text-[#FFCC00] py-3.5 text-[13px] font-extrabold uppercase tracking-[0.12em] transition-colors cursor-pointer"
                  >
                    <span>Submit Application</span>
                    <Send size={15} strokeWidth={2.4} />
                  </button>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
