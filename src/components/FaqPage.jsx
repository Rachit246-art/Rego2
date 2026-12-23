import { useEffect, useMemo, useRef, useState } from 'react';
import HeroDodecahedrons from './HeroDodecahedrons';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, MessageCircle, Plus, Search } from 'lucide-react';
import {
  gsap,
  EASE_EDITORIAL,
  REVEAL_START,
  prefersReducedMotion,
} from '../animations/gsapConfig';

const WHATSAPP_URL = 'https://wa.me/917411909493';

const CATEGORIES = ['ALL', 'GENERAL', 'REGO GROWTH', 'REGO TECH', 'REGO SOCIAL', 'PRICING'];

const FAQ_ITEMS = [
  {
    cat: 'GENERAL',
    q: 'What does Regortz do as an integrated digital agency in Bengaluru?',
    a: 'We unite REGO GROWTH (Meta, Google, LinkedIn & AI ads, CRM integration, sales tracking, Bulk WhatsApp & SMS), REGO TECH (websites, landing pages, SaaS, apps & e-commerce), and REGO SOCIAL (social media, branding, original content, CGI ads & AI-assisted video) under one roof.',
  },
  {
    cat: 'GENERAL',
    q: 'How do I get started with Regortz?',
    a: 'Start with a free discovery audit. Share your website, goals, or current campaigns, and our Bengaluru strategy team will send a tailored growth roadmap within one business day.',
  },
  {
    cat: 'PRICING',
    q: 'How much does digital marketing cost in Bengaluru?',
    a: 'Pricing depends on scope, platforms, content volume, and ad spend. We offer transparent monthly retainers and fixed-scope project builds tailored for startups, D2C brands, clinics, and enterprises.',
  },
  {
    cat: 'PRICING',
    q: 'Are there long-term lock-in contracts?',
    a: 'No unnecessary lock-ins. We align on clear 90-day growth milestones and report transparently every week so partnerships stay built on real ROI.',
  },
  {
    cat: 'REGO GROWTH',
    q: 'How quickly do Meta and Google Ads generate leads?',
    a: 'Most paid campaigns begin delivering qualified enquiries within 7–21 days once tracking, landing pages, and creative variants go live.',
  },
  {
    cat: 'REGO GROWTH',
    q: 'How do you track sales and ROI instead of just likes?',
    a: 'We implement GA4, Conversions API, UTM tracking, call tracking, and direct CRM integration (HubSpot, Zoho, LeadSquared) so you see exactly which ad drove every closed enquiry.',
  },
  {
    cat: 'REGO GROWTH',
    q: 'Do you set up official Bulk WhatsApp API campaigns?',
    a: 'Yes. We handle verified WhatsApp Business API onboarding, approved broadcast templates, click-to-WhatsApp ads, and automated lead-nurture flows.',
  },
  {
    cat: 'REGO TECH',
    q: 'Will my website or landing page be mobile responsive?',
    a: 'Every REGO TECH build is mobile-first, responsive from 320px phones to widescreen desktops, and engineered for fast load speed and crisp SEO fundamentals.',
  },
  {
    cat: 'REGO TECH',
    q: 'Do I own the source code and domain?',
    a: 'Yes, 100%. You retain complete ownership of your code repository, domain, hosting, and analytics accounts.',
  },
  {
    cat: 'REGO SOCIAL',
    q: 'What is included in monthly social media management?',
    a: 'Monthly strategy, content calendars, static & carousel design, vertical Reels scripting and editing, captions, publishing, DM coordination, and monthly insights reporting.',
  },
  {
    cat: 'REGO SOCIAL',
    q: 'Do you produce CGI ads and AI-assisted video campaigns?',
    a: 'Yes. Our in-house creative studio creates photorealistic 3D/FOOH CGI ads and human-directed AI-assisted video variations optimized for Instagram, YouTube, and paid social.',
  },
  {
    cat: 'REGO SOCIAL',
    q: 'Can you create content in English and regional Indian languages?',
    a: 'Yes! We produce scripts, reels, and ad copy in English as well as Kannada, Hindi, Tamil, and Telugu.',
  },
];

export default function FaqPage({ onNavigate }) {
  const pageRef = useRef(null);
  const [activeCat, setActiveCat] = useState('ALL');
  const [query, setQuery] = useState('');
  const [openIdx, setOpenIdx] = useState(0);

  const filteredFaqs = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FAQ_ITEMS.filter((item) => {
      const catMatch = activeCat === 'ALL' || item.cat === activeCat;
      const qMatch =
        !q || item.q.toLowerCase().includes(q) || item.a.toLowerCase().includes(q);
      return catMatch && qMatch;
    });
  }, [activeCat, query]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (prefersReducedMotion()) return;

      gsap.fromTo(
        '.faqp-hero-item',
        { y: 16, opacity: 0.2 },
        { y: 0, opacity: 1, duration: 0.44, stagger: 0.05, ease: EASE_EDITORIAL }
      );

      gsap.fromTo(
        '.faqp-item',
        { y: 14, opacity: 0.2 },
        {
          y: 0,
          opacity: 1,
          duration: 0.36,
          stagger: 0.03,
          ease: EASE_EDITORIAL,
          scrollTrigger: {
            trigger: '.faqp-list',
            start: REVEAL_START,
            once: true,
            fastScrollEnd: true,
          },
        }
      );
    }, pageRef);

    return () => ctx.revert();
  }, [activeCat]);

  return (
    <div
      ref={pageRef}
      className="bg-white text-[#131313] min-h-screen"
      style={{ fontFamily: "'Outfit', 'Satoshi', sans-serif" }}
    >
      {/* 1. BLACK & GOLD HERO BANNER + SEARCH */}
      <section
        aria-label="FAQs Hero"
        className="relative overflow-hidden pt-[104px] pb-10 sm:pt-[144px] sm:pb-16 text-center"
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
          className="pointer-events-none absolute bottom-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#FFCC00]/0 via-[#FFCC00]/80 to-[#FFCC00]/0"
        />
        <HeroDodecahedrons />

        <div className="relative z-10 w-full max-w-[820px] mx-auto px-4 sm:px-8">
          <div className="faqp-hero-item inline-flex items-center gap-2 text-[11px] sm:text-[12px] font-bold uppercase tracking-[0.22em] text-white/65 mb-4">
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
            <span className="text-[#FFCC00]">FAQs</span>
          </div>

          <h1 className="faqp-hero-item text-[clamp(2.1rem,5.2vw,4rem)] font-extrabold tracking-[-0.03em] leading-[1.06] text-white">
            Frequently Asked <span className="text-[#FFCC00]">Questions</span>
          </h1>

          <p className="faqp-hero-item mt-3.5 text-[14.5px] sm:text-[17px] font-light leading-[1.65] text-white/78 max-w-xl mx-auto">
            Clear, honest answers about our Growth, Tech, and Social services, timelines, tracking,
            and pricing.
          </p>

          {/* Search Bar */}
          <div className="faqp-hero-item mt-7 max-w-lg mx-auto relative">
            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-[#FFCC00] pointer-events-none"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setOpenIdx(0);
              }}
              placeholder="Search questions (e.g., pricing, WhatsApp, Meta Ads)..."
              className="w-full rounded-full bg-white/10 border border-white/25 focus:border-[#FFCC00] focus:bg-white/15 pl-11 pr-5 py-3.5 text-[16px] sm:text-[14.5px] text-white placeholder:text-white/55 outline-none transition-all"
            />
          </div>
        </div>
      </section>

      {/* 2. CATEGORY TABS */}
      <section className="bg-[#F9F8F5] border-b border-[#131313]/10 py-5">
        <div className="w-full max-w-[1160px] mx-auto px-4 sm:px-8">
          <div className="flex items-center sm:justify-center gap-2.5 overflow-x-auto pb-1 no-scrollbar">
            {CATEGORIES.map((cat) => {
              const active = activeCat === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setActiveCat(cat);
                    setOpenIdx(0);
                  }}
                  className={`shrink-0 rounded-full px-4 sm:px-5 py-2 text-[11px] sm:text-[12px] font-bold uppercase tracking-[0.12em] border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#131313] text-[#FFCC00] border-[#131313]'
                      : 'bg-white text-[#131313]/80 border-[#131313]/15 hover:border-[#FFCC00]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. ACCORDION + STICKY SUPPORT CARD */}
      <section className="py-12 sm:py-18 md:py-22 bg-white">
        <div className="w-full max-w-[1160px] mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left: Accordion List */}
          <div className="faqp-list lg:col-span-8 space-y-3">
            {filteredFaqs.length === 0 ? (
              <div className="rounded-[16px] border border-[#131313]/12 bg-[#F9F8F5] p-8 text-center">
                <p className="text-[15px] font-semibold text-[#131313]">
                  No questions matched &ldquo;{query}&rdquo;.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setQuery('');
                    setActiveCat('ALL');
                  }}
                  className="mt-4 rounded-full bg-[#131313] text-[#FFCC00] px-5 py-2 text-xs font-bold uppercase tracking-[0.1em] cursor-pointer"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              filteredFaqs.map((item, idx) => {
                const isOpen = openIdx === idx;
                return (
                  <div
                    key={item.q}
                    className={`faqp-item rounded-[14px] bg-white border overflow-hidden transition-all duration-200 ${
                      isOpen
                        ? 'border-[#FFCC00] shadow-[0_14px_34px_rgba(19,19,19,0.08)]'
                        : 'border-[#131313]/12 hover:border-[#131313]/30'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                      className="w-full px-4 sm:px-6 py-3.5 sm:py-4 flex items-center justify-between gap-3 sm:gap-4 text-left cursor-pointer"
                    >
                      <div className="min-w-0">
                        <span className="block text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#B88200] mb-1">
                          {item.cat}
                        </span>
                        <span className="block text-[14.5px] sm:text-[15.5px] font-bold text-[#131313] leading-snug">
                          {item.q}
                        </span>
                      </div>

                      <span
                        className={`w-7 h-7 rounded-full shrink-0 flex items-center justify-center transition-all duration-300 ${
                          isOpen
                            ? 'bg-[#FFCC00] text-[#131313] rotate-45'
                            : 'bg-[#F5F4EE] text-[#131313]'
                        }`}
                      >
                        <Plus size={15} strokeWidth={2.6} />
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                        >
                          <div className="px-5 sm:px-6 pb-5 pt-1 text-[14px] sm:text-[14.5px] font-light leading-[1.7] text-[#1F2124]/82 border-t border-[#131313]/8">
                            {item.a}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })
            )}
          </div>

          {/* Right: Sticky Support Card */}
          <aside className="lg:col-span-4 lg:sticky lg:top-[104px]">
            <div className="rounded-[20px] bg-[#0B0B0D] text-white border border-[#FFCC00]/35 p-6 sm:p-8 shadow-[0_20px_48px_rgba(19,19,19,0.16)]">
              <div className="w-12 h-12 rounded-full bg-[#FFCC00] text-[#131313] flex items-center justify-center mb-5">
                <MessageCircle size={22} strokeWidth={2.3} />
              </div>
              <h2 className="text-[1.4rem] font-extrabold leading-snug">
                Still have a <span className="text-[#FFCC00]">question?</span>
              </h2>
              <p className="mt-2.5 text-[14px] font-light leading-[1.65] text-white/78">
                Chat directly with our Bengaluru strategy team—average reply time is under 24
                hours.
              </p>

              <div className="mt-6 space-y-3">
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate?.('#contact');
                  }}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#FFCC00] hover:bg-white text-[#131313] py-3.5 text-[12.5px] font-extrabold uppercase tracking-[0.12em] transition-colors"
                >
                  <span>Ask Our Team</span>
                  <ArrowUpRight size={15} strokeWidth={2.5} />
                </a>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center rounded-full border border-white/25 hover:border-[#FFCC00] text-white hover:text-[#FFCC00] py-3 text-[12.5px] font-bold uppercase tracking-[0.1em] transition-colors"
                >
                  Chat on WhatsApp
                </a>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
