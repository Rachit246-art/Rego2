import { useState } from 'react';
import { Facebook, Instagram, Linkedin, Sparkles, Youtube, Check } from 'lucide-react';
import { BRAND, LOGOS } from '../assets/assetsConfig';

const MARQUEE_PHRASES = [
  'Everything is Content',
  'Make Real Impact with Bold Strategy',
  'AI-Powered Creative Performance',
];

const FOOTER_LINKS = [
  { label: 'HOME', href: '#hero' },
  { label: 'ABOUT', href: '#viral-factor' },
  { label: 'SERVICES', href: '#services' },
  { label: 'OUR WORK', href: '#case-studies' },
  { label: 'CONTACT', href: '#contact' },
];

const SOCIAL_ICON_MAP = {
  Facebook,
  Instagram,
  YouTube: Youtube,
  LinkedIn: Linkedin,
};

export default function Footer({ onNavigate }) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="bg-white">
      {/* Top Horizontal Yellow Marquee Ribbon */}
      <div className="bg-[#FFD200] border-y-2 border-[#131313] py-4 sm:py-5 overflow-hidden">
        <div className="marquee-wrapper">
          <div className="marquee-track" style={{ '--marquee-duration': '26s' }}>
            {[...MARQUEE_PHRASES, ...MARQUEE_PHRASES, ...MARQUEE_PHRASES].map((phrase, idx) => (
              <div
                key={`fm-${idx}`}
                className="flex items-center gap-6 sm:gap-8 pr-6 sm:pr-8 shrink-0"
              >
                <Sparkles size={22} strokeWidth={2.4} className="text-[#131313] fill-[#131313]" />
                <span className="font-display text-[clamp(1.25rem,2.4vw,2rem)] font-bold tracking-[-0.03em] text-[#131313] whitespace-nowrap">
                  {phrase}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main 3-Column Footer Grid */}
      <div className="site-container pt-20 sm:pt-24 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_1.15fr_1fr] gap-12 lg:gap-14 items-start">
          {/* Column 1: Logo + Tagline + Social Circles */}
          <div>
            <a
              href="#hero"
              onClick={(e) => {
                e.preventDefault();
                onNavigate?.('#hero');
              }}
              className="inline-block"
              aria-label="Regortz Homepage"
            >
              <img src={LOGOS.dark} alt="Regortz" className="h-12 sm:h-14 w-auto" />
            </a>

            <p className="mt-6 font-display text-[17px] leading-[1.75] text-[#131313]/90 max-w-sm">
              {BRAND.tagline}
            </p>

            <div className="mt-7 flex items-center gap-3.5">
              {BRAND.socials.map((social) => {
                const Icon = SOCIAL_ICON_MAP[social.name] || Instagram;
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    className="social-circle"
                    style={{ backgroundColor: social.bg }}
                  >
                    <Icon size={20} strokeWidth={2.1} className="text-white" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Column 2: Contact Info */}
          <div className="lg:pl-8">
            <h3 className="font-display text-2xl font-bold tracking-[-0.02em] text-[#131313]">
              Contact info
            </h3>

            <p className="mt-5 font-display text-[17px] leading-[1.75] text-[#131313]/90 max-w-sm">
              {BRAND.address}
            </p>

            <div className="mt-5 space-y-2">
              <a
                href={`mailto:${BRAND.email}`}
                className="block font-display text-[17px] font-semibold text-[#131313] hover:text-[#FC7942] transition-colors"
              >
                {BRAND.email}
              </a>
              <a
                href={BRAND.phoneHref}
                className="block font-display text-[17px] font-semibold text-[#131313] hover:text-[#FC7942] transition-colors"
              >
                {BRAND.phoneDisplay}
              </a>
            </div>
          </div>

          {/* Column 3: Newsletter Subscribe */}
          <div>
            <h3 className="font-display text-2xl font-bold tracking-[-0.02em] text-[#131313]">
              Subscribe newsletter
            </h3>
            <p className="mt-3 font-display text-[15px] text-[#1F2124]/75">
              Monthly creative teardowns, ad playbooks, and campaign drops.
            </p>

            {subscribed ? (
              <div className="mt-5 inline-flex items-center gap-2.5 bg-[#FFD200] border-2 border-[#131313] shadow-[4px_4px_0px_#131313] px-5 py-3.5 font-ui text-sm font-bold text-[#131313]">
                <Check size={18} strokeWidth={2.8} />
                Subscribed — welcome aboard!
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="mt-5 space-y-4">
                <label htmlFor="newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="w-full h-[60px] bg-white text-[#212529] font-ui text-[16px] px-5 border-2 border-[#131313] rounded-[4px] shadow-[4px_4px_0px_#131313] outline-none focus:bg-[#FFFDF4] transition-colors"
                />
                <button type="submit" className="btn-brutal-orange">
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Navigation & Legal Divider */}
        <div className="mt-16 sm:mt-20 pt-7 border-b-2 border-[#131313] pb-6 flex flex-col md:flex-row md:items-center justify-between gap-5">
          <nav aria-label="Footer Navigation" className="flex flex-wrap items-center gap-x-7 gap-y-2.5">
            {FOOTER_LINKS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate?.(item.href);
                }}
                className="font-ui text-[14px] font-semibold uppercase tracking-[0.04em] text-[#131313] hover:text-[#FC7942] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-ui text-[13px] font-semibold uppercase tracking-[0.04em] text-[#131313]/75">
            <a href="#contact" onClick={(e) => { e.preventDefault(); onNavigate?.('#contact'); }} className="hover:text-[#FC7942] transition-colors">
              Terms &amp; Conditions
            </a>
            <a href="#contact" onClick={(e) => { e.preventDefault(); onNavigate?.('#contact'); }} className="hover:text-[#FC7942] transition-colors">
              Privacy Policy
            </a>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-6 pb-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">
          <p className="font-display text-[15px] text-[#131313]">
            &copy; {new Date().getFullYear()} {BRAND.fullName}. All Rights Reserved.
          </p>
          <p className="font-ui text-xs uppercase tracking-[0.14em] text-[#69727D]">
            Crafted in Bengaluru
          </p>
        </div>
      </div>
    </footer>
  );
}
