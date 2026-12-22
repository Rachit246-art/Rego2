import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { BRAND } from '../assets/assetsConfig';
import { gsap, EASE_EDITORIAL, REVEAL_START, prefersReducedMotion } from '../animations/gsapConfig';

const WHATSAPP_URL = 'https://wa.me/917411909493';

const SERVICE_OPTIONS = [
  'REGO GROWTH',
  'REGO TECH',
  'REGO SOCIAL',
  'Full 360° Growth',
];

const BUDGET_OPTIONS = ['< ₹50K', '₹50K – ₹1.5L', '₹1.5L – ₹5L', '₹5L+'];

const INITIAL_FORM = {
  name: '',
  phone: '',
  email: '',
  company: '',
  message: '',
};

export default function Contact() {
  const sectionRef = useRef(null);
  const [form, setForm] = useState(INITIAL_FORM);
  const [selectedServices, setSelectedServices] = useState(['REGO GROWTH']);
  const [selectedBudget, setSelectedBudget] = useState('₹50K – ₹1.5L');
  const [copiedKey, setCopiedKey] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [submittedName, setSubmittedName] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (prefersReducedMotion()) return;

      gsap.fromTo(
        '.contact-header-item',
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
        '.contact-panel',
        { y: 18, opacity: 0.2 },
        {
          y: 0,
          opacity: 1,
          duration: 0.42,
          stagger: 0.04,
          ease: EASE_EDITORIAL,
          scrollTrigger: {
            trigger: '.contact-grid',
            start: REVEAL_START,
            once: true,
            fastScrollEnd: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const toggleService = (option) => {
    setSelectedServices((prev) =>
      prev.includes(option) ? prev.filter((item) => item !== option) : [...prev, option]
    );
  };

  const handleCopy = (key, value) => {
    navigator.clipboard?.writeText(value).catch(() => {});
    setCopiedKey(key);
    window.setTimeout(() => setCopiedKey(''), 1800);
  };

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    if (error) setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim() || !form.email.trim()) {
      setError('Please enter your name, phone number, and email address.');
      return;
    }
    setSubmittedName(form.name.trim());
    setSubmitted(true);
    setForm(INITIAL_FORM);
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      aria-label="Contact Us"
      className="relative bg-[#F9F8F5] py-14 sm:py-24 md:py-28 border-t border-[#131313]/10 overflow-hidden"
      style={{ fontFamily: "'Outfit', 'Satoshi', sans-serif" }}
    >
      <div className="w-full max-w-[1260px] mx-auto px-4 sm:px-8 lg:px-10">
        {/* Centered Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-16">
          <div className="contact-header-item inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-[#131313]/12 bg-white shadow-[0_2px_10px_rgba(19,19,19,0.04)] mb-4">
            <span className="w-2 h-2 rotate-45 bg-[#FFD200] border border-[#131313]/40 inline-block" />
            <span className="font-ui text-[11px] font-bold uppercase tracking-[0.22em] text-[#131313]">
              Get In Touch
            </span>
          </div>

          <h2 className="contact-header-item text-[clamp(1.9rem,4.2vw,3.45rem)] font-extrabold tracking-[-0.03em] leading-[1.08] text-[#131313]">
            Let&apos;s Work <span className="luxury-gold-text">Together</span>
          </h2>

          <p className="contact-header-item mt-3.5 text-[14.5px] sm:text-[16.5px] font-light leading-[1.65] text-[#1F2124]/75 max-w-xl mx-auto">
            Tell us about your brand goals, campaign timeline, or digital vision. Our Bengaluru
            strategy team responds within one business day.
          </p>
        </div>

        {/* 2-Column Luxury Interactive Grid */}
        <div className="contact-grid grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-9 items-stretch">
          {/* Left Column: Obsidian & Gold Studio + Interactive Map Card */}
          <div className="contact-panel lg:col-span-5 flex flex-col justify-between bg-[#0B0B0D] text-white rounded-[20px] sm:rounded-[24px] border border-[#FFD200]/30 shadow-[0_24px_56px_rgba(19,19,19,0.18)] overflow-hidden">
            {/* Map Embed */}
            <div className="relative h-[190px] sm:h-[250px] w-full bg-[#18181B] border-b border-white/10">
              <iframe
                title="Regortz Bengaluru Office Location"
                src={BRAND.mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full border-0 grayscale-[35%] contrast-[1.06] hover:grayscale-0 transition-all duration-500"
              />
            </div>

            {/* Direct Contact Info + Copy Buttons */}
            <div className="flex-1 p-5 sm:p-8 flex flex-col justify-between gap-6 sm:gap-7">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#FFD200] mb-4 sm:mb-5">
                  Bengaluru Studio HQ
                </p>

                <div className="space-y-4">
                  {/* Address */}
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#FFD200] text-[#131313] flex items-center justify-center shrink-0 mt-0.5">
                      <MapPin size={17} strokeWidth={2.3} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[11.5px] sm:text-[12px] font-semibold uppercase tracking-[0.08em] text-white/50">
                        Visit Us
                      </p>
                      <p className="mt-0.5 text-[14px] sm:text-[14.5px] font-medium text-white/95 leading-snug">
                        {BRAND.address}
                      </p>
                      <a
                        href={BRAND.mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1.5 inline-flex items-center gap-1 text-[12px] font-bold text-[#FFD200] hover:underline"
                      >
                        Open Directions
                        <ArrowUpRight size={13} strokeWidth={2.5} />
                      </a>
                    </div>
                  </div>

                  {/* Email with One-Click Copy */}
                  <div className="flex items-center gap-3 pt-3 border-t border-white/10">
                    <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/10 text-[#FFD200] border border-[#FFD200]/35 flex items-center justify-center shrink-0">
                      <Mail size={16} strokeWidth={2.2} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[11px] sm:text-[11.5px] font-semibold uppercase tracking-[0.08em] text-white/50">
                        Email
                      </p>
                      <a
                        href={`mailto:${BRAND.email}`}
                        className="text-[13.5px] sm:text-[15px] font-semibold text-white hover:text-[#FFD200] transition-colors break-all sm:truncate block"
                      >
                        {BRAND.email}
                      </a>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy('email', BRAND.email)}
                      aria-label="Copy email address"
                      className="inline-flex items-center justify-center gap-1 rounded-full border border-white/20 hover:border-[#FFD200] min-w-[34px] h-[34px] sm:h-auto px-2 sm:px-2.5 sm:py-1.5 text-[11px] font-semibold text-white/80 hover:text-[#FFD200] transition-colors cursor-pointer shrink-0"
                    >
                      {copiedKey === 'email' ? <Check size={13} /> : <Copy size={13} />}
                      <span className="hidden min-[400px]:inline">
                        {copiedKey === 'email' ? 'Copied' : 'Copy'}
                      </span>
                    </button>
                  </div>

                  {/* Phone with One-Click Copy */}
                  <div className="flex items-center gap-3 pt-3 border-t border-white/10">
                    <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/10 text-[#FFD200] border border-[#FFD200]/35 flex items-center justify-center shrink-0">
                      <Phone size={16} strokeWidth={2.2} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[11px] sm:text-[11.5px] font-semibold uppercase tracking-[0.08em] text-white/50">
                        Phone / WhatsApp
                      </p>
                      <a
                        href={BRAND.phoneHref}
                        className="text-[14px] sm:text-[15px] font-semibold text-white hover:text-[#FFD200] transition-colors truncate block"
                      >
                        {BRAND.phoneDisplay}
                      </a>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy('phone', BRAND.phoneDisplay)}
                      aria-label="Copy phone number"
                      className="inline-flex items-center justify-center gap-1 rounded-full border border-white/20 hover:border-[#FFD200] min-w-[34px] h-[34px] sm:h-auto px-2 sm:px-2.5 sm:py-1.5 text-[11px] font-semibold text-white/80 hover:text-[#FFD200] transition-colors cursor-pointer shrink-0"
                    >
                      {copiedKey === 'phone' ? <Check size={13} /> : <Copy size={13} />}
                      <span className="hidden min-[400px]:inline">
                        {copiedKey === 'phone' ? 'Copied' : 'Copy'}
                      </span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Availability Status Pill */}
              <div className="rounded-[12px] bg-white/[0.05] border border-white/10 px-3.5 sm:px-4 py-3 flex items-center gap-2.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#25D366] live-dot shrink-0" />
                <span className="text-[12px] sm:text-[12.5px] font-medium text-white/85">
                  Accepting new projects · Avg. reply under 24 hrs
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Luxury Brief Form */}
          <div className="contact-panel lg:col-span-7 bg-white rounded-[20px] sm:rounded-[24px] border border-[#131313]/12 shadow-[0_20px_54px_rgba(19,19,19,0.08)] p-5 sm:p-9 lg:p-10 flex flex-col justify-center">
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="form-success"
                  initial={{ opacity: 0, scale: 0.96, y: 16 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="text-center py-10 px-4"
                >
                  <div className="w-16 h-16 rounded-full bg-[#FFD200] text-[#131313] mx-auto flex items-center justify-center shadow-[0_14px_32px_rgba(255,210,0,0.38)] mb-5">
                    <CheckCircle2 size={32} strokeWidth={2.3} />
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-[#131313]">
                    Thank you, {submittedName}!
                  </h3>
                  <p className="mt-3 text-[15.5px] font-light text-[#1F2124]/80 max-w-md mx-auto leading-relaxed">
                    Your brief has been received. Our Bengaluru strategy team will review your
                    goals ({selectedServices.join(', ') || 'General Inquiry'}) and reach out within
                    one business day.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-8 inline-flex items-center justify-center rounded-full bg-[#131313] hover:bg-[#FFD200] text-[#FFD200] hover:text-[#131313] px-7 py-3.5 text-[12.5px] font-bold uppercase tracking-[0.14em] transition-colors cursor-pointer"
                  >
                    Send Another Inquiry
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="contact-form"
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="space-y-6"
                  noValidate
                >
                  {/* Service Selector Pills */}
                  <div>
                    <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#131313]/65 mb-2.5">
                      I&apos;m interested in
                    </p>
                    <div className="flex flex-wrap gap-2 sm:gap-2.5">
                      {SERVICE_OPTIONS.map((option) => {
                        const active = selectedServices.includes(option);
                        return (
                          <button
                            key={option}
                            type="button"
                            onClick={() => toggleService(option)}
                            aria-pressed={active}
                            className={`inline-flex items-center gap-1.5 rounded-full px-3 sm:px-4 py-1.5 sm:py-2 text-[11.5px] sm:text-[12.5px] font-bold transition-all duration-200 border cursor-pointer ${
                              active
                                ? 'bg-[#131313] text-[#FFD200] border-[#131313] shadow-sm'
                                : 'bg-[#F9F8F5] text-[#131313]/80 border-[#131313]/15 hover:border-[#FFD200] hover:bg-[#FFFDF4]'
                            }`}
                          >
                            {active && <Check size={13} strokeWidth={3} />}
                            <span>{option}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Name & Phone Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-[12px] font-bold uppercase tracking-[0.12em] text-[#131313]/70 mb-1.5"
                      >
                        Full Name *
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Your name"
                        className="w-full rounded-[12px] border border-[#131313]/18 bg-[#F9F8F5] focus:bg-white px-4 py-3 text-[16px] sm:text-[15px] text-[#131313] outline-none focus:border-[#D99B00] focus:ring-2 focus:ring-[#FFD200]/35 transition-all"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-[12px] font-bold uppercase tracking-[0.12em] text-[#131313]/70 mb-1.5"
                      >
                        Phone Number *
                      </label>
                      <input
                        id="contact-phone"
                        name="phone"
                        type="tel"
                        required
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="+91 98XXX XXXXX"
                        className="w-full rounded-[12px] border border-[#131313]/18 bg-[#F9F8F5] focus:bg-white px-4 py-3 text-[16px] sm:text-[15px] text-[#131313] outline-none focus:border-[#D99B00] focus:ring-2 focus:ring-[#FFD200]/35 transition-all"
                      />
                    </div>
                  </div>

                  {/* Email & Company Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-[12px] font-bold uppercase tracking-[0.12em] text-[#131313]/70 mb-1.5"
                      >
                        Work Email *
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        value={form.email}
                        onChange={handleChange}
                        placeholder="you@company.com"
                        className="w-full rounded-[12px] border border-[#131313]/18 bg-[#F9F8F5] focus:bg-white px-4 py-3 text-[16px] sm:text-[15px] text-[#131313] outline-none focus:border-[#D99B00] focus:ring-2 focus:ring-[#FFD200]/35 transition-all"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-company"
                        className="block text-[12px] font-bold uppercase tracking-[0.12em] text-[#131313]/70 mb-1.5"
                      >
                        Company / Website
                      </label>
                      <input
                        id="contact-company"
                        name="company"
                        type="text"
                        value={form.company}
                        onChange={handleChange}
                        placeholder="yourbrand.com"
                        className="w-full rounded-[12px] border border-[#131313]/18 bg-[#F9F8F5] focus:bg-white px-4 py-3 text-[16px] sm:text-[15px] text-[#131313] outline-none focus:border-[#D99B00] focus:ring-2 focus:ring-[#FFD200]/35 transition-all"
                      />
                    </div>
                  </div>

                  {/* Budget Selector Chips */}
                  <div>
                    <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#131313]/65 mb-2.5">
                      Estimated Monthly Budget
                    </p>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-2.5">
                      {BUDGET_OPTIONS.map((budget) => {
                        const active = selectedBudget === budget;
                        return (
                          <button
                            key={budget}
                            type="button"
                            onClick={() => setSelectedBudget(budget)}
                            aria-pressed={active}
                            className={`rounded-[10px] py-2.5 px-2 sm:px-3 text-[11.5px] sm:text-[12.5px] font-bold transition-all duration-200 border cursor-pointer ${
                              active
                                ? 'bg-[#FFD200] text-[#131313] border-[#D99B00] shadow-sm'
                                : 'bg-[#F9F8F5] text-[#131313]/75 border-[#131313]/15 hover:border-[#FFD200]'
                            }`}
                          >
                            {budget}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-[12px] font-bold uppercase tracking-[0.12em] text-[#131313]/70 mb-1.5"
                    >
                      Project Details
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={3}
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Share your goals, target audience, or timeline..."
                      className="w-full rounded-[12px] border border-[#131313]/18 bg-[#F9F8F5] focus:bg-white px-4 py-3 text-[16px] sm:text-[15px] text-[#131313] outline-none focus:border-[#D99B00] focus:ring-2 focus:ring-[#FFD200]/35 transition-all resize-y"
                    />
                  </div>

                  {error && (
                    <p className="text-sm font-semibold text-[#B91C1C]" role="alert">
                      {error}
                    </p>
                  )}

                  {/* Submit Actions */}
                  <div className="pt-1 flex flex-col sm:flex-row sm:items-center gap-3.5 sm:gap-4">
                    <button
                      type="submit"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-full bg-[#FFD200] hover:bg-[#131313] text-[#131313] hover:text-[#FFD200] px-7 sm:px-9 py-3.5 sm:py-4 text-[12.5px] sm:text-[13.5px] font-extrabold uppercase tracking-[0.12em] shadow-[0_12px_28px_rgba(255,210,0,0.34)] transition-all duration-300 hover:scale-[1.02] cursor-pointer whitespace-nowrap"
                    >
                      <span>Send Project Brief</span>
                      <Send size={16} strokeWidth={2.4} />
                    </button>

                    <a
                      href={WHATSAPP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center sm:justify-start gap-1.5 text-[13.5px] font-bold text-[#131313] hover:text-[#B88200] transition-colors whitespace-nowrap"
                    >
                      <span>Or chat on WhatsApp</span>
                      <ArrowUpRight size={15} strokeWidth={2.5} />
                    </a>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
