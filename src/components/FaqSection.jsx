import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, MessageCircle, Plus } from 'lucide-react';
import { gsap, EASE_EDITORIAL, REVEAL_START, prefersReducedMotion } from '../animations/gsapConfig';

const WHATSAPP_URL = 'https://wa.me/917411909493';

const FAQS = [
  {
    q: 'What does a digital marketing agency in Bengaluru do?',
    a: 'Regortz combines REGO GROWTH (Meta, Google, LinkedIn & AI ads, CRM integration, sales tracking, Bulk WhatsApp & SMS), REGO TECH (websites, landing pages, SaaS, apps & e-commerce), and REGO SOCIAL (social media, branding, original content, CGI ads & AI-assisted video) under one roof to drive qualified leads and measurable revenue.',
  },
  {
    q: 'How much does digital marketing cost in Bengaluru?',
    a: 'Pricing depends on scope, platforms, content volume, and ad spend. We offer transparent monthly retainers and project-based packages tailored for startups, growing D2C brands, clinics, and enterprises — starting with a free strategy audit so you only pay for what moves the needle.',
  },
  {
    q: 'What is included in social media management?',
    a: 'End-to-end monthly strategy, content calendars, static & carousel design, vertical Reels scripting and editing, captions and hashtag research, scheduling, community comment/DM coordination, and monthly performance reporting tied to enquiries and reach.',
  },
  {
    q: 'Which social media platforms should my business use?',
    a: 'It depends on your audience. Instagram and YouTube dominate visual discovery and video in India; WhatsApp powers direct broadcasts and instant lead nurturing; LinkedIn excels for B2B and SaaS; Facebook scales hyperlocal lead ads; and Snapchat reaches Gen Z.',
  },
  {
    q: 'How long does digital marketing take to deliver results?',
    a: 'Paid campaigns on Google, Meta, and WhatsApp typically start generating qualified enquiries within 1–3 weeks once tracking and landing pages go live. Organic SEO, authority building, and viral social momentum compound meaningfully over 3–6 months.',
  },
  {
    q: 'How do you measure digital marketing performance?',
    a: 'Because REGO TECH builds your landing pages and integrates CRM & sales tracking, we report beyond vanity likes — tracking cost per qualified lead, call & WhatsApp conversions, pipeline value, ROAS, and organic search revenue.',
  },
  {
    q: 'Do you manage Google Ads, Meta Ads and AI campaigns?',
    a: 'Yes. Our performance team plans, launches, and continuously optimizes Meta Ads, Google Search/Display/YouTube Ads, LinkedIn Ads, and emerging GPT / AI ad placements — backed by conversion tracking and split-tested ad creatives.',
  },
  {
    q: 'Do you create content in English and regional languages?',
    a: 'Yes! Our Bengaluru creative studio produces high-impact campaigns, scripts, reels, and ad copy in English as well as regional Indian languages including Kannada, Hindi, Tamil, and Telugu to help brands connect authentically across India.',
  },
  {
    q: 'How do I choose the right digital marketing agency in Bengaluru?',
    a: 'Look for an agency that connects creative, landing pages, and sales tracking instead of stopping at posts. Ask to see real campaign outcomes, verify client reviews (450+ 5-star Google Reviews for Regortz), and ensure clear KPIs are agreed before launch.',
  },
];

function FaqSculpture({ onNavigate }) {
  return (
    <div className="relative flex flex-col items-center justify-center min-h-[260px] sm:min-h-[380px] md:min-h-[420px] pt-10 sm:pt-14 lg:pt-0 select-none">
      {/* Ambient soft gold halo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute w-[220px] h-[220px] sm:w-[360px] sm:h-[360px] rounded-full bg-[#FFD200]/22 blur-[64px] sm:blur-[72px]"
      />

      {/* Sculptural 3D Gold & Obsidian FAQ ? Monolith */}
      <div className="relative z-10 flex items-end justify-center">
        {/* Background Giant Question Mark */}
        <motion.span
          aria-hidden="true"
          animate={prefersReducedMotion() ? {} : { y: [0, -10, 0] }}
          transition={{ duration: 5.4, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-14 min-[400px]:-top-16 sm:-top-28 -right-2 sm:-right-8 font-extrabold leading-none text-[8.5rem] min-[400px]:text-[10.5rem] sm:text-[15rem] md:text-[17rem] pointer-events-none"
          style={{
            color: '#FFFFFF',
            WebkitTextStroke: '3px #131313',
            textShadow: '8px 8px 0px #FFD200, 14px 14px 28px rgba(19,19,19,0.16)',
          }}
        >
          ?
        </motion.span>

        {/* Floating Obsidian Chat Bubble Badge */}
        <motion.div
          animate={prefersReducedMotion() ? {} : { y: [0, -7, 0], rotate: [-4, 0, -4] }}
          transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-7 min-[400px]:-top-9 sm:-top-16 right-1 sm:right-2 z-20 bg-[#131313] text-[#FFD200] px-3 py-2 sm:px-4 sm:py-2.5 rounded-[14px] sm:rounded-[16px] rounded-bl-[4px] border-2 border-[#FFD200] shadow-[0_14px_30px_rgba(0,0,0,0.22)] flex items-center gap-1.5"
        >
          <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#FFD200]" />
          <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#FFD200]/70" />
          <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#FFD200]/45" />
        </motion.div>

        {/* Main 3D Extruded "FAQ" Word */}
        <div
          className="relative z-10 font-black tracking-[-0.05em] leading-[0.86] text-[clamp(3.8rem,17vw,8.2rem)]"
          style={{
            color: '#FFD200',
            WebkitTextStroke: '2.5px #131313',
            textShadow:
              '1px 1px 0 #131313, 2px 2px 0 #131313, 3px 3px 0 #131313, 4px 4px 0 #131313, 5px 5px 0 #131313, 6px 6px 0 #131313, 7px 7px 0 #131313, 14px 18px 28px rgba(19,19,19,0.2)',
          }}
        >
          FAQ
        </div>
      </div>

      {/* Subtle Ground Reflection */}
      <div
        aria-hidden="true"
        className="w-44 sm:w-64 h-3.5 sm:h-4 rounded-full bg-[#131313]/12 blur-md mt-3 sm:mt-4"
      />

      {/* Quick Support Card */}
      <div className="relative z-20 mt-6 sm:mt-8 w-full max-w-xs bg-white rounded-[18px] border border-[#131313]/12 shadow-[0_16px_40px_rgba(19,19,19,0.08)] p-4 sm:p-5 text-left">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-[#FFD200] text-[#131313] flex items-center justify-center shrink-0">
            <MessageCircle size={19} strokeWidth={2.3} />
          </div>
          <div>
            <p className="text-[14px] font-bold text-[#131313] leading-snug">
              Still have a question?
            </p>
            <p className="text-[12px] text-[#69727D]">Avg. response time under 24 hrs</p>
          </div>
        </div>

        <div className="mt-4 flex items-center gap-2.5">
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              onNavigate?.('#contact');
            }}
            className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-[10px] bg-[#131313] hover:bg-[#FFD200] text-[#FFD200] hover:text-[#131313] py-2.5 text-[12px] font-bold transition-colors"
          >
            Ask Team
            <ArrowUpRight size={14} strokeWidth={2.4} />
          </a>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 inline-flex items-center justify-center rounded-[10px] border border-[#131313]/20 hover:border-[#FFD200] hover:bg-[#FFFDF4] text-[#131313] py-2.5 text-[12px] font-bold transition-colors"
          >
            WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}

export default function FaqSection({ onNavigate }) {
  const sectionRef = useRef(null);
  const [openIdx, setOpenIdx] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (prefersReducedMotion()) return;

      gsap.fromTo(
        '.faq-header-item',
        { y: 14, opacity: 0.2 },
        {
          y: 0,
          opacity: 1,
          duration: 0.38,
          stagger: 0.03,
          ease: EASE_EDITORIAL,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: REVEAL_START,
            once: true,
            fastScrollEnd: true,
          },
        }
      );

      gsap.fromTo(
        '.faq-row-item',
        { x: 14, opacity: 0.2 },
        {
          x: 0,
          opacity: 1,
          duration: 0.34,
          stagger: 0.025,
          ease: EASE_EDITORIAL,
          scrollTrigger: {
            trigger: '.faq-list',
            start: REVEAL_START,
            once: true,
            fastScrollEnd: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const toggle = (idx) => {
    setOpenIdx((prev) => (prev === idx ? -1 : idx));
  };

  return (
    <section
      id="faq"
      ref={sectionRef}
      aria-label="Frequently Asked Questions"
      className="relative bg-[#F9F8F5] py-14 sm:py-24 md:py-28 border-y border-[#131313]/8 overflow-hidden"
      style={{ fontFamily: "'Outfit', 'Satoshi', sans-serif" }}
    >
      <div className="w-full max-w-[1220px] mx-auto px-4 sm:px-8 lg:px-10">
        {/* Centered Header matching reference */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-16">
          <div className="faq-header-item inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-[#131313]/12 bg-white shadow-[0_2px_10px_rgba(19,19,19,0.04)] mb-4">
            <span className="w-2 h-2 rounded-[2px] bg-[#FFD200] border border-[#131313]/40 inline-block" />
            <span className="font-ui text-[11px] font-bold uppercase tracking-[0.22em] text-[#131313]">
              Clear Your Doubts
            </span>
          </div>

          <h2 className="faq-header-item text-[clamp(1.7rem,3.4vw,2.75rem)] font-extrabold tracking-[-0.025em] leading-[1.15] text-[#131313]">
            Digital Marketing &amp; Social Media{' '}
            <span className="luxury-gold-text">FAQs</span>
          </h2>

          <p className="faq-header-item mt-3.5 text-[14px] sm:text-[16px] font-light leading-[1.65] text-[#1F2124]/75 max-w-xl mx-auto">
            Get answers to common questions about working with a digital marketing agency and
            choosing the right growth services for your business.
          </p>
        </div>

        {/* 2-Column Split matching reference */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center">
          {/* Left: 3D Gold & Obsidian FAQ Sculpture */}
          <div className="lg:col-span-5">
            <FaqSculpture onNavigate={onNavigate} />
          </div>

          {/* Right: Interactive Pill Accordion Stack */}
          <div className="faq-list lg:col-span-7 space-y-2.5 sm:space-y-3">
            {FAQS.map((item, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div
                  key={item.q}
                  className={`faq-row-item rounded-[14px] bg-white border transition-all duration-250 overflow-hidden ${
                    isOpen
                      ? 'border-[#FFD200] shadow-[0_14px_34px_rgba(19,19,19,0.08)]'
                      : 'border-[#131313]/10 shadow-[0_4px_14px_rgba(19,19,19,0.03)] hover:border-[#131313]/25'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggle(idx)}
                    aria-expanded={isOpen}
                    className="w-full px-4 sm:px-6 py-3.5 sm:py-4 flex items-center justify-between gap-3 sm:gap-4 text-left cursor-pointer"
                  >
                    <span className="text-[13.5px] sm:text-[15.5px] font-semibold text-[#131313] leading-snug">
                      {item.q}
                    </span>

                    <span
                      className={`w-7 h-7 rounded-full shrink-0 flex items-center justify-center transition-all duration-300 ${
                        isOpen
                          ? 'bg-[#FFD200] text-[#131313] rotate-45'
                          : 'bg-[#F5F4EE] text-[#131313]'
                      }`}
                    >
                      <Plus size={15} strokeWidth={2.6} />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="answer"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <div className="px-4 sm:px-6 pb-4 sm:pb-5 pt-0.5 text-[13px] sm:text-[14.5px] font-light leading-[1.68] text-[#1F2124]/80 border-t border-[#131313]/6">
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
      </div>
    </section>
  );
}
