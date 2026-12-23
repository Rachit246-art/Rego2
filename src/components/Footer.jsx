import { ArrowUpRight, ChevronUp, Clapperboard, Code2, Facebook, Instagram, Linkedin, Mail, Navigation, TrendingUp, Youtube } from 'lucide-react';
import { BRAND, LOGOS } from '../assets/assetsConfig';

const SERVICE_PILLARS = [
  {
    number: '01',
    title: 'REGO GROWTH',
    href: '#/services/rego-growth',
    Icon: TrendingUp,
    items: [
      { label: 'Meta Ads', href: '#/services/meta-ads' },
      { label: 'Google Ads', href: '#/services/google-ads' },
      { label: 'LinkedIn Ads', href: '#/services/linkedin-ads' },
      { label: 'GPT / AI Ads', href: '#/services/gpt-ai-ads' },
      { label: 'CRM Integration', href: '#/services/crm-integration' },
      { label: 'Sales Tracking', href: '#/services/sales-tracking' },
      { label: 'Bulk WhatsApp', href: '#/services/bulk-whatsapp' },
      { label: 'Bulk SMS', href: '#/services/bulk-sms' },
    ],
  },
  {
    number: '02',
    title: 'REGO TECH',
    href: '#/services/rego-tech',
    Icon: Code2,
    items: [
      { label: 'Single Page Site', href: '#/services/single-page-site' },
      { label: 'Landing Pages', href: '#/services/landing-pages' },
      { label: 'Websites', href: '#/services/websites' },
      { label: 'Apps', href: '#/services/apps' },
      { label: 'CRMs', href: '#/services/crms' },
      { label: 'SaaS / Micro SaaS', href: '#/services/saas-micro-saas' },
      { label: 'E-Commerce Sites', href: '#/services/e-commerce-sites' },
    ],
  },
  {
    number: '03',
    title: 'REGO SOCIAL',
    href: '#/services/rego-social',
    Icon: Clapperboard,
    items: [
      { label: 'Social Media', href: '#/services/social-media' },
      { label: 'Branding', href: '#/services/branding' },
      { label: 'Original Content Creation', href: '#/services/original-content-creation' },
      { label: 'Content Creation / Handling', href: '#/services/content-creation-handling' },
      { label: 'CGI Ads', href: '#/services/cgi-ads' },
      { label: 'AI-Assisted Video Production', href: '#/services/ai-assisted-video-production' },
    ],
  },
];

const SOCIAL_ICON_MAP = {
  Facebook,
  Instagram,
  LinkedIn: Linkedin,
  YouTube: Youtube,
};

const MAIN_MENU_LINKS = [
  { label: 'Home', href: '#hero' },
  { label: 'About Us', href: '#/about-us' },
  { label: 'Our Services', href: '#/services' },
  { label: 'Portfolio', href: '#/portfolio' },
  { label: 'Case Study', href: '#/case-studies' },
  { label: 'FAQs', href: '#/faqs' },
  { label: 'Careers', href: '#/careers' },
  { label: 'Blogs', href: '#/blogs' },
  { label: 'Contact Us', href: '#/contact' },
];

const FOOTER_STRIP_ITEMS = [
  { text: 'REGO GROWTH', outline: false },
  { text: 'EVERYTHING IS CONTENT', outline: true },
  { text: 'REGO TECH', outline: false },
  { text: 'AI-POWERED PERFORMANCE', outline: true },
  { text: 'REGO SOCIAL', outline: false },
  { text: 'BUILT IN BENGALURU', outline: true },
];

export default function Footer({ onNavigate }) {
  const handleLink = (e, href) => {
    if (href.startsWith('#')) {
      e.preventDefault();
      onNavigate?.(href);
    }
  };

  const scrollToTop = () => {
    if (onNavigate) {
      onNavigate('#hero');
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer
      className="relative bg-white pb-[calc(1.75rem+env(safe-area-inset-bottom,0px))]"
      style={{ fontFamily: "'Outfit', 'Satoshi', sans-serif" }}
    >
      {/* Luxury Liquid-Gold Floating Marquee Strip Before Footer */}
      <div
        className="marquee-pause-hover relative w-full overflow-hidden py-3.5 sm:py-5 border-y-2 border-[#131313] shadow-[0_12px_30px_rgba(19,19,19,0.08)] bg-[#FFCC00]"
        aria-hidden="true"
      >
        <div className="marquee-wrapper">
          <div className="marquee-track" style={{ '--marquee-duration': '26s' }}>
            {[...FOOTER_STRIP_ITEMS, ...FOOTER_STRIP_ITEMS, ...FOOTER_STRIP_ITEMS].map(
              (item, idx) => (
                <div
                  key={`fst-${idx}`}
                  className="flex items-center gap-4 sm:gap-8 pr-4 sm:pr-8 shrink-0"
                >
                  <span className="inline-flex items-center justify-center rounded-full bg-[#131313] px-3 py-1.5 shadow-sm shrink-0">
                    <img
                      src={LOGOS.light}
                      alt="Regortz"
                      className="h-4 sm:h-5 w-auto object-contain select-none"
                    />
                  </span>
                  <span className="inline-block w-2 h-2 rotate-45 bg-[#131313] shrink-0" />
                  <span className="text-[clamp(0.95rem,3.4vw,1.45rem)] font-extrabold uppercase tracking-[0.06em] leading-none whitespace-nowrap text-[#131313]">
                    {item.text}
                  </span>
                  <span className="inline-block w-2 h-2 rotate-45 bg-[#131313] shrink-0" />
                </div>
              )
            )}
          </div>
        </div>
      </div>

      <div className="w-full max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-10 pt-14 sm:pt-18 pb-2">
        {/* Clean 5-Column Native Footer Layout (2-col on mobile to stay compact) */}
        <div className="grid grid-cols-2 lg:grid-cols-[1.25fr_0.95fr_0.95fr_1.05fr_1.2fr] gap-x-5 gap-y-8 lg:gap-8 items-start">
          {/* Column 1: ABOUT REGORTZ */}
          <div className="col-span-2 lg:col-span-1">
            <h3 className="text-[13px] font-extrabold uppercase tracking-[0.12em] text-[#B88200] mb-4">
              About Regortz
            </h3>

            <a
              href="#hero"
              onClick={(e) => handleLink(e, '#hero')}
              className="inline-block mb-3"
              aria-label="Regortz Homepage"
            >
              <img src={LOGOS.dark} alt="Regortz" className="h-7 w-auto" />
            </a>

            <p className="text-[13.5px] leading-[1.7] text-[#3A3F47] max-w-[270px]">
              Allow us to be the driving force behind your brand&apos;s rise to success. When it
              comes to AI-driven growth, innovative web solutions, and bold creative campaigns, go
              no further than Regortz.
            </p>

            <div className="mt-5 flex items-center gap-2.5">
              {BRAND.socials.map((social) => {
                const Icon = SOCIAL_ICON_MAP[social.name] || Instagram;
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    className="w-9 h-9 rounded-full border border-[#131313]/15 bg-white text-[#131313] hover:bg-[#131313] hover:text-[#FFCC00] hover:border-[#131313] flex items-center justify-center transition-all duration-200"
                  >
                    <Icon size={15} strokeWidth={2.1} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Columns 2–4: REGO GROWTH, REGO TECH, REGO SOCIAL */}
          {SERVICE_PILLARS.map((pillar) => (
            <div key={pillar.title}>
              <h3 className="mb-4">
                <a
                  href={pillar.href}
                  onClick={(e) => handleLink(e, pillar.href)}
                  className="group inline-flex items-center gap-1.5 text-[13px] font-extrabold uppercase tracking-[0.12em] text-[#B88200] hover:text-[#131313] transition-colors"
                >
                  <span>{pillar.title}</span>
                  <ArrowUpRight
                    size={13}
                    strokeWidth={2.4}
                    className="opacity-70 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                  />
                </a>
              </h3>

              <ul className="space-y-2.5">
                {pillar.items.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      onClick={(e) => handleLink(e, item.href)}
                      className="group inline-flex items-center gap-2 text-[13.5px] text-[#3A3F47] hover:text-[#131313] transition-colors"
                    >
                      <span
                        aria-hidden="true"
                        className="text-[10px] text-[#131313]/65 group-hover:text-[#C99200] group-hover:translate-x-0.5 transition-all"
                      >
                        &#9656;
                      </span>
                      <span>{item.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Column 5: CONTACT + Map Embed */}
          <div className="col-span-2 lg:col-span-1">
            <h3 className="text-[13px] font-extrabold uppercase tracking-[0.12em] text-[#B88200] mb-4">
              Contact
            </h3>

            <div className="pb-3 border-b border-[#131313]/12">
              <a
                href={`mailto:${BRAND.email}`}
                className="inline-flex items-center gap-2.5 text-[13.5px] font-medium text-[#131313] hover:text-[#B88200] transition-colors break-all"
              >
                <Mail size={15} strokeWidth={2.2} className="text-[#C99200] shrink-0" />
                <span>{BRAND.email}</span>
              </a>
            </div>

            <div className="mt-3.5 flex items-start gap-2.5">
              <Navigation
                size={14}
                strokeWidth={2.2}
                className="text-[#C99200] shrink-0 mt-1"
                aria-hidden="true"
              />
              <div className="w-full min-w-0 rounded-[10px] overflow-hidden border border-[#131313]/12 shadow-sm bg-[#F4F3EE]">
                <iframe
                  title="Regortz Bengaluru Office Map"
                  src={BRAND.mapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-[160px] sm:h-[144px] border-0 grayscale-[20%] hover:grayscale-0 transition-all duration-300"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Main Menu Quick Links Strip */}
        <div className="mt-10 pt-6 border-t border-[#131313]/10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5">
          {MAIN_MENU_LINKS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={(e) => handleLink(e, item.href)}
              className="text-[12.5px] sm:text-[13px] font-semibold uppercase tracking-[0.06em] text-[#131313]/80 hover:text-[#B88200] transition-colors whitespace-nowrap"
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* Bottom Divider & Centered Copyright Bar */}
        <div className="mt-5 pt-5 border-t border-[#131313]/10 flex flex-col sm:flex-row items-center justify-center gap-3 relative">
          <p className="text-[12px] sm:text-[13px] leading-relaxed text-[#4A4F57] text-center">
            Copyright &copy; {new Date().getFullYear()} {BRAND.fullName} | All Rights Reserved |{' '}
            <a
              href="#/privacy-policy"
              onClick={(e) => handleLink(e, '#/privacy-policy')}
              className="text-[#B88200] font-semibold underline underline-offset-4 hover:text-[#131313] transition-colors"
            >
              Privacy Policy
            </a>{' '}
            |{' '}
            <a
              href="#/terms-and-conditions"
              onClick={(e) => handleLink(e, '#/terms-and-conditions')}
              className="text-[#B88200] font-semibold underline underline-offset-4 hover:text-[#131313] transition-colors"
            >
              Terms &amp; Conditions
            </a>
          </p>

          {/* Subtle Back-to-Top button aligned cleanly inside footer bar */}
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="sm:absolute sm:right-0 w-9 h-9 rounded-full border border-[#131313]/15 bg-white hover:bg-[#FFCC00] text-[#131313] shadow-sm flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronUp size={16} strokeWidth={2.4} />
          </button>
        </div>
      </div>
    </footer>
  );
}
