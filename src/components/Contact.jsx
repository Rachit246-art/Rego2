import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, MapPin, Send } from 'lucide-react';
import { BRAND } from '../assets/assetsConfig';
import { gsap, EASE_EDITORIAL, prefersReducedMotion } from '../animations/gsapConfig';
import { animateSplitLines } from '../animations/scrollAnimations';

const INITIAL_FORM = {
  name: '',
  phone: '',
  email: '',
  message: '',
};

export default function Contact() {
  const sectionRef = useRef(null);
  const [form, setForm] = useState(INITIAL_FORM);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const ctx = gsap.context(() => {
      const headingLines = sectionRef.current.querySelectorAll('.contact-heading-line');
      animateSplitLines(headingLines, {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 84%',
          once: true,
        },
      });

      if (!prefersReducedMotion()) {
        gsap.fromTo(
          '.contact-map-card',
          { y: 36, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            ease: EASE_EDITORIAL,
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 82%',
              once: true,
            },
          }
        );

        gsap.fromTo(
          '.contact-form-item',
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.08,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: '.contact-form-wrap',
              start: 'top 84%',
              once: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    if (error) setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim() || !form.email.trim()) {
      setError('Please fill in your name, phone number, and email address.');
      return;
    }
    setSubmitted(true);
    setForm(INITIAL_FORM);
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="bg-white py-20 sm:py-24 md:py-28 border-t border-[#131313]/15"
    >
      <div className="site-container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-stretch">
          {/* Left Column: Studio Location Map Card */}
          <div className="contact-map-card flex flex-col justify-between bg-[#FFFDF4] border-2 border-[#131313] shadow-[7px_7px_0px_#131313] overflow-hidden min-h-[380px] sm:min-h-[460px]">
            <div className="relative flex-1 min-h-[300px] bg-[#ECEAE2]">
              <iframe
                title="Regortz Bengaluru Office Location"
                src={BRAND.mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full border-0 min-h-[300px] grayscale-[20%] contrast-[1.05]"
              />
            </div>

            <div className="bg-[#FFD200] border-t-2 border-[#131313] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-white border-2 border-[#131313] shadow-[2px_2px_0px_#131313] flex items-center justify-center shrink-0">
                  <MapPin size={18} strokeWidth={2.5} className="text-[#131313]" />
                </div>
                <div>
                  <p className="font-ui text-[11px] font-bold uppercase tracking-[0.14em] text-[#131313]">
                    Bengaluru HQ
                  </p>
                  <p className="font-display text-sm font-semibold text-[#131313] leading-snug max-w-sm">
                    Gold Towers, 50, Residency Road, Ashok Nagar, Bengaluru 560025
                  </p>
                </div>
              </div>

              <a
                href={BRAND.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-ui text-xs font-bold uppercase tracking-[0.1em] bg-white border-2 border-[#131313] shadow-[3px_3px_0px_#131313] px-3.5 py-2.5 text-[#131313] hover:bg-[#FC7942] transition-colors shrink-0 self-start sm:self-center"
              >
                Directions
                <ArrowUpRight size={14} strokeWidth={2.5} />
              </a>
            </div>
          </div>

          {/* Right Column: Minimal Neo-Brutalist Contact Form */}
          <div className="contact-form-wrap flex flex-col justify-center">
            <p className="font-ui text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-[#FC7942] mb-3">
              Start Your Project
            </p>
            <h2 className="section-heading-editorial">
              <span className="split-line-outer">
                <span className="split-line-inner contact-heading-line">
                  Let&apos;s work together
                </span>
              </span>
            </h2>
            <p className="mt-4 font-display text-base sm:text-lg text-[#1F2124]/80 max-w-lg">
              Tell us about your brand goals, campaign timeline, or digital vision. Our strategy
              team responds within one business day.
            </p>

            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="form-success"
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35 }}
                  className="mt-8 bg-[#FFD200] border-2 border-[#131313] shadow-[6px_6px_0px_#131313] p-7 sm:p-8"
                >
                  <div className="flex items-start gap-3.5">
                    <CheckCircle2 size={28} strokeWidth={2.3} className="text-[#131313] shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-editorial text-2xl font-bold text-[#131313]">
                        Brief received!
                      </h3>
                      <p className="mt-2 font-display text-base text-[#131313]/90">
                        Thanks for reaching out to Regortz. Our Bengaluru team will connect with you
                        shortly to schedule your discovery call.
                      </p>
                      <button
                        type="button"
                        onClick={() => setSubmitted(false)}
                        className="mt-5 btn-brutal-white py-3 px-5 text-xs"
                      >
                        Send Another Message
                      </button>
                    </div>
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  key="contact-form"
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="mt-8 space-y-6"
                  noValidate
                >
                  <div className="contact-form-item input-field-wrap">
                    <label htmlFor="contact-name" className="sr-only">
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Name *"
                      className="brutal-input"
                    />
                    <span className="input-focus-bar" />
                  </div>

                  <div className="contact-form-item input-field-wrap">
                    <label htmlFor="contact-phone" className="sr-only">
                      Phone
                    </label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      required
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="Phone *"
                      className="brutal-input"
                    />
                    <span className="input-focus-bar" />
                    <p className="mt-1.5 font-ui text-[11px] text-[#69727D]">
                      Only numbers and phone characters (#, -, +, etc.) are accepted.
                    </p>
                  </div>

                  <div className="contact-form-item input-field-wrap">
                    <label htmlFor="contact-email" className="sr-only">
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      placeholder="Email *"
                      className="brutal-input"
                    />
                    <span className="input-focus-bar" />
                  </div>

                  <div className="contact-form-item input-field-wrap">
                    <label htmlFor="contact-message" className="sr-only">
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Tell us about your project..."
                      className="brutal-input resize-y"
                    />
                    <span className="input-focus-bar" />
                  </div>

                  {error && (
                    <p className="font-ui text-sm font-semibold text-[#C83E1D]" role="alert">
                      {error}
                    </p>
                  )}

                  <div className="contact-form-item pt-2">
                    <button type="submit" className="btn-brutal-yellow w-full">
                      <span>Send</span>
                      <Send size={17} strokeWidth={2.4} />
                    </button>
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
