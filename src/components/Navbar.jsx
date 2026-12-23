import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  ChevronDown,
  Clapperboard,
  Code2,
  Menu,
  TrendingUp,
  X,
} from 'lucide-react';
import { BRAND, LOGOS, SERVICES } from '../assets/assetsConfig';
import { getPillarSlug, slugifyService } from '../data/servicesPagesData';

const SERVICE_ICONS = {
  growth: TrendingUp,
  tech: Code2,
  social: Clapperboard,
};

const NAV_ITEMS = [
  { label: 'Home', href: '#hero' },
  {
    label: 'About Us',
    href: '#/about-us',
    dropdownType: 'simple',
    children: [
      { label: 'About Regortz', subtitle: 'Our story, mission & timeline', href: '#/about-us' },
      { label: 'Our Team', subtitle: 'Meet the people behind Regortz', href: '#/team' },
    ],
  },
  {
    label: 'Our Services',
    href: '#/services',
    dropdownType: 'mega',
  },
  { label: 'Portfolio', href: '#/portfolio' },
  { label: 'Case Study', href: '#/case-studies' },
  { label: 'FAQs', href: '#/faqs' },
  { label: 'Careers', href: '#/careers' },
  { label: 'Blogs', href: '#/blogs' },
  { label: 'Contact Us', href: '#/contact' },
];

export default function Navbar({ onNavigate, currentPage = 'home' }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [mobileExpanded, setMobileExpanded] = useState(null);
  const [mobileServiceOpen, setMobileServiceOpen] = useState('growth');
  const [activeLabel, setActiveLabel] = useState(currentPage === 'about' ? 'About Us' : 'Home');

  useEffect(() => {
    if (currentPage === 'about' || currentPage === 'team') {
      setActiveLabel('About Us');
    } else if (currentPage === 'services' || currentPage === 'service') {
      setActiveLabel('Our Services');
    } else if (currentPage === 'portfolio') {
      setActiveLabel('Portfolio');
    } else if (currentPage === 'careers') {
      setActiveLabel('Careers');
    } else if (currentPage === 'case-studies' || currentPage === 'case-study-detail') {
      setActiveLabel('Case Study');
    } else if (currentPage === 'faqs') {
      setActiveLabel('FAQs');
    } else if (currentPage === 'blogs' || currentPage === 'blog-detail') {
      setActiveLabel('Blogs');
    } else if (currentPage === 'contact') {
      setActiveLabel('Contact Us');
    }
  }, [currentPage]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);

      const map = [
        { id: '#contact', label: 'Contact Us' },
        { id: '#faq', label: 'FAQs' },
        { id: '#team', label: 'About Us' },
        { id: '#creative-campaigns', label: 'Blogs' },
        { id: '#why-choose-us', label: 'About Us' },
        { id: '#case-studies', label: 'Case Study' },
        { id: '#services', label: 'Our Services' },
        { id: '#portfolio', label: 'Portfolio' },
        { id: '#hero', label: 'Home' },
      ];
      for (const entry of map) {
        const el = document.querySelector(entry.id);
        if (el && el.getBoundingClientRect().top <= 160) {
          setActiveLabel(entry.label);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && mobileOpen) setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  const handleLinkClick = (e, label, href) => {
    if (href.startsWith('#')) {
      e.preventDefault();
      setMobileOpen(false);
      setOpenDropdown(null);
      setMobileExpanded(null);
      if (label) setActiveLabel(label);
      onNavigate?.(href);
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 bg-black transition-shadow duration-300 ${
          scrolled
            ? 'border-b border-white/15 shadow-[0_6px_24px_rgba(0,0,0,0.45)]'
            : 'border-b border-white/10'
        }`}
        style={{ fontFamily: "'Outfit', sans-serif" }}
        onMouseLeave={() => setOpenDropdown(null)}
      >
        <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 xl:px-8 h-[68px] flex items-center justify-between gap-3 sm:gap-4">
          {/* Left: Brand Logo */}
          <a
            href="#hero"
            onClick={(e) => handleLinkClick(e, 'Home', '#hero')}
            aria-label="Regortz Homepage"
            className="flex items-center shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFCC00]"
          >
            <img
              src={LOGOS.light}
              alt="Regortz"
              className="h-6 sm:h-7 xl:h-8 w-auto transition-transform duration-200 hover:scale-[1.03]"
            />
          </a>

          {/* Center: Clean 9-Link Desktop Menu Strip */}
          <nav
            aria-label="Primary Navigation"
            className="hidden xl:flex items-center justify-center gap-5 2xl:gap-7 flex-1"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeLabel === item.label;
              const isOpen = openDropdown === item.label;

              if (item.dropdownType === 'simple') {
                return (
                  <div
                    key={item.label}
                    className="relative"
                    onMouseEnter={() => setOpenDropdown(item.label)}
                    onMouseLeave={() => setOpenDropdown(null)}
                  >
                    <a
                      href={item.href}
                      onClick={(e) => handleLinkClick(e, item.label, item.href)}
                      aria-expanded={isOpen}
                      className={`inline-flex items-center gap-1 text-[14px] 2xl:text-[15px] font-medium tracking-[0.01em] whitespace-nowrap py-2 transition-colors duration-200 ${
                        (scrolled && isActive) || isOpen
                          ? 'text-[#FFCC00]'
                          : 'text-white hover:text-[#FFCC00]'
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        size={14}
                        strokeWidth={2.4}
                        className={`transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#FFCC00]' : 'opacity-75'
                        }`}
                      />
                    </a>

                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 8 }}
                          transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                          className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[250px] z-50"
                        >
                          <div className="bg-[#0B0B0D] rounded-[14px] border border-[#FFCC00]/40 shadow-[0_22px_50px_rgba(0,0,0,0.6)] p-2">
                            {item.children.map((child) => (
                              <a
                                key={child.label}
                                href={child.href}
                                onClick={(e) => handleLinkClick(e, item.label, child.href)}
                                className="group flex items-start justify-between gap-2.5 rounded-[10px] px-3.5 py-2.5 hover:bg-[#FFCC00] transition-colors"
                              >
                                <div>
                                  <span className="block text-[14px] font-bold text-white group-hover:text-[#131313] leading-snug">
                                    {child.label}
                                  </span>
                                  <span className="block text-[11.5px] text-white/55 group-hover:text-[#131313]/75 mt-0.5">
                                    {child.subtitle}
                                  </span>
                                </div>
                                <ArrowUpRight
                                  size={14}
                                  strokeWidth={2.4}
                                  className="shrink-0 mt-1 text-[#FFCC00] group-hover:text-[#131313]"
                                />
                              </a>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }

              if (item.dropdownType === 'mega') {
                return (
                  <div
                    key={item.label}
                    onMouseEnter={() => setOpenDropdown('Our Services')}
                  >
                    <a
                      href={item.href}
                      onClick={(e) => handleLinkClick(e, item.label, item.href)}
                      aria-expanded={isOpen}
                      className={`inline-flex items-center gap-1 text-[14px] 2xl:text-[15px] font-medium tracking-[0.01em] whitespace-nowrap py-2 transition-colors duration-200 ${
                        (scrolled && isActive) || isOpen
                          ? 'text-[#FFCC00]'
                          : 'text-white hover:text-[#FFCC00]'
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        size={14}
                        strokeWidth={2.4}
                        className={`transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#FFCC00]' : 'opacity-75'
                        }`}
                      />
                    </a>
                  </div>
                );
              }

              return (
                <a
                  key={item.label}
                  href={item.href}
                  onMouseEnter={() => setOpenDropdown(null)}
                  onClick={(e) => handleLinkClick(e, item.label, item.href)}
                  className={`text-[14px] 2xl:text-[15px] font-medium tracking-[0.01em] whitespace-nowrap py-2 transition-colors duration-200 ${
                    scrolled && isActive ? 'text-[#FFCC00]' : 'text-white hover:text-[#FFCC00]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Right: 10th Item — Yellow Pill Button */}
          <div className="hidden xl:flex items-center shrink-0">
            <a
              href="#contact"
              onClick={(e) => handleLinkClick(e, 'Contact Us', '#contact')}
              className="inline-flex items-center justify-center bg-[#FFCC00] hover:bg-[#FFD93B] text-black text-[12px] font-semibold uppercase tracking-[0.06em] px-6 py-2.5 rounded-full transition-all duration-200 hover:scale-[1.03] whitespace-nowrap"
            >
              REGORTZ CREATIVE LAB
            </a>
          </div>

          {/* Mobile / Tablet Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="xl:hidden shrink-0 inline-flex items-center justify-center w-10 h-10 rounded-full border border-white/25 text-white hover:border-[#FFCC00] hover:text-[#FFCC00] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X size={20} strokeWidth={2.2} /> : <Menu size={20} strokeWidth={2.2} />}
          </button>
        </div>

        {/* Full-Width Centered Luxury 3-Column Services Mega-Menu (Desktop) */}
        <AnimatePresence>
          {openDropdown === 'Our Services' && (
            <motion.div
              key="services-mega"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 6 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              onMouseEnter={() => setOpenDropdown('Our Services')}
              onMouseLeave={() => setOpenDropdown(null)}
              className="hidden xl:block absolute top-full left-0 right-0 pt-2.5 px-6 z-50"
            >
              <div className="w-full max-w-[1060px] mx-auto bg-[#0A0A0C]/98 backdrop-blur-xl rounded-[20px] border border-[#FFCC00]/35 shadow-[0_30px_70px_rgba(0,0,0,0.68)] overflow-hidden">
                {/* 3 Pillar Columns */}
                <div className="grid grid-cols-3 divide-x divide-white/10 p-6 gap-2">
                  {SERVICES.map((service) => {
                    const Icon = SERVICE_ICONS[service.id] || TrendingUp;
                    return (
                      <div key={service.id} className="px-5 py-1 flex flex-col">
                        {/* Pillar Header Link */}
                        <a
                          href={`#/services/${getPillarSlug(service.id)}`}
                          onClick={(e) =>
                            handleLinkClick(
                              e,
                              'Our Services',
                              `#/services/${getPillarSlug(service.id)}`
                            )
                          }
                          className="group flex items-center gap-3 pb-4 mb-3 border-b border-white/10"
                        >
                          <div className="w-10 h-10 rounded-full bg-[#FFCC00] text-[#131313] flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105">
                            <Icon size={18} strokeWidth={2.3} />
                          </div>
                          <div className="min-w-0 flex-1">
                            <span className="block text-[10px] font-bold tracking-[0.18em] text-[#FFCC00]">
                              {service.number}
                            </span>
                            <span className="block text-[15px] font-extrabold uppercase tracking-[0.03em] text-white group-hover:text-[#FFCC00] transition-colors">
                              {service.title}
                            </span>
                          </div>
                          <ArrowUpRight
                            size={16}
                            strokeWidth={2.4}
                            className="text-white/40 group-hover:text-[#FFCC00] shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          />
                        </a>

                        {/* Every Sub-Service Option */}
                        <ul className="space-y-1">
                          {service.items.map((subItem) => (
                            <li key={subItem}>
                              <a
                                href={`#/services/${slugifyService(subItem)}`}
                                onClick={(e) =>
                                  handleLinkClick(
                                    e,
                                    'Our Services',
                                    `#/services/${slugifyService(subItem)}`
                                  )
                                }
                                className="group flex items-center justify-between gap-2 rounded-[8px] px-2.5 py-2 text-[13.5px] font-medium text-white/78 hover:text-[#131313] hover:bg-[#FFCC00] transition-all duration-150"
                              >
                                <span className="flex items-center gap-2.5">
                                  <span className="w-1.5 h-1.5 rounded-full bg-[#FFCC00] group-hover:bg-[#131313] shrink-0" />
                                  <span>{subItem}</span>
                                </span>
                                <ArrowUpRight
                                  size={13}
                                  className="opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all shrink-0"
                                />
                              </a>
                            </li>
                          ))}
                        </ul>
                      </div>
                    );
                  })}
                </div>

                {/* Bottom Luxury Action Bar */}
                <div className="bg-white/[0.04] border-t border-white/10 px-8 py-3.5 flex items-center justify-between gap-4">
                  <p className="text-[13px] text-white/70">
                    Not sure which mix fits your goals?{' '}
                    <span className="text-white font-semibold">
                      Get a tailored Growth, Tech &amp; Social roadmap.
                    </span>
                  </p>
                  <a
                    href="#contact"
                    onClick={(e) => handleLinkClick(e, 'Contact Us', '#contact')}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#FFCC00] hover:bg-white text-[#131313] px-5 py-2 text-[11.5px] font-extrabold uppercase tracking-[0.1em] transition-colors whitespace-nowrap"
                  >
                    <span>Book Free Audit</span>
                    <ArrowUpRight size={14} strokeWidth={2.5} />
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Mobile / Tablet Navigation Drawer with Nested Service Sub-Options */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-drawer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[60] xl:hidden bg-black/70 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          >
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="ml-auto h-[100dvh] w-[min(88vw,390px)] bg-black border-l border-white/15 flex flex-col justify-between px-5 sm:px-6 pt-[calc(1.25rem+env(safe-area-inset-top,0px))] pb-[calc(1.5rem+env(safe-area-inset-bottom,0px))] overflow-y-auto overscroll-contain"
              style={{ fontFamily: "'Outfit', sans-serif" }}
            >
              <div>
                <div className="flex items-center justify-between pb-5 border-b border-white/15">
                  <img src={LOGOS.light} alt="Regortz" className="h-8 w-auto" />
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close navigation menu"
                    className="w-9 h-9 rounded-full border border-white/25 flex items-center justify-center text-white hover:border-[#FFCC00] hover:text-[#FFCC00] cursor-pointer"
                  >
                    <X size={18} strokeWidth={2.2} />
                  </button>
                </div>

                <nav aria-label="Mobile Navigation" className="mt-5 flex flex-col">
                  {NAV_ITEMS.map((item) => {
                    const hasDropdown = Boolean(item.dropdownType);
                    const expanded = mobileExpanded === item.label;

                    if (hasDropdown) {
                      return (
                        <div key={item.label} className="border-b border-white/10">
                          <div className="flex items-center justify-between">
                            <a
                              href={item.href}
                              onClick={(e) => handleLinkClick(e, item.label, item.href)}
                              className={`flex-1 py-3.5 text-[17px] font-medium transition-colors ${
                                activeLabel === item.label
                                  ? 'text-[#FFCC00]'
                                  : 'text-white hover:text-[#FFCC00]'
                              }`}
                            >
                              {item.label}
                            </a>
                            <button
                              type="button"
                              onClick={() =>
                                setMobileExpanded((prev) =>
                                  prev === item.label ? null : item.label
                                )
                              }
                              aria-label={`Toggle ${item.label} submenu`}
                              aria-expanded={expanded}
                              className="p-2.5 text-white/75 hover:text-[#FFCC00] cursor-pointer"
                            >
                              <ChevronDown
                                size={18}
                                className={`transition-transform duration-200 ${
                                  expanded ? 'rotate-180 text-[#FFCC00]' : ''
                                }`}
                              />
                            </button>
                          </div>

                          <AnimatePresence initial={false}>
                            {expanded && item.dropdownType === 'simple' && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.22 }}
                                className="overflow-hidden"
                              >
                                <div className="pl-3 pb-3 space-y-1.5">
                                  {item.children.map((child) => (
                                    <a
                                      key={child.label}
                                      href={child.href}
                                      onClick={(e) =>
                                        handleLinkClick(e, item.label, child.href)
                                      }
                                      className="flex items-center justify-between py-2 px-3 rounded-[8px] bg-white/[0.06] text-[14px] font-semibold text-white/90 hover:bg-[#FFCC00] hover:text-black transition-colors"
                                    >
                                      <span>{child.label}</span>
                                      <ArrowUpRight size={14} strokeWidth={2.4} />
                                    </a>
                                  ))}
                                </div>
                              </motion.div>
                            )}

                            {expanded && item.dropdownType === 'mega' && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.24 }}
                                className="overflow-hidden"
                              >
                                <div className="pl-2 pb-4 space-y-2">
                                  {SERVICES.map((service) => {
                                    const subOpen = mobileServiceOpen === service.id;
                                    return (
                                      <div
                                        key={service.id}
                                        className="rounded-[10px] border border-white/10 bg-white/[0.03] overflow-hidden"
                                      >
                                        <button
                                          type="button"
                                          onClick={() =>
                                            setMobileServiceOpen((prev) =>
                                              prev === service.id ? null : service.id
                                            )
                                          }
                                          className="w-full px-3.5 py-2.5 flex items-center justify-between text-left cursor-pointer"
                                        >
                                          <span className="flex items-center gap-2">
                                            <span className="text-[10px] font-bold text-[#FFCC00]">
                                              {service.number}
                                            </span>
                                            <span className="text-[13.5px] font-bold uppercase tracking-[0.04em] text-white">
                                              {service.title}
                                            </span>
                                          </span>
                                          <ChevronDown
                                            size={15}
                                            className={`text-[#FFCC00] transition-transform duration-200 ${
                                              subOpen ? 'rotate-180' : ''
                                            }`}
                                          />
                                        </button>

                                        <AnimatePresence initial={false}>
                                          {subOpen && (
                                            <motion.ul
                                              initial={{ height: 0, opacity: 0 }}
                                              animate={{ height: 'auto', opacity: 1 }}
                                              exit={{ height: 0, opacity: 0 }}
                                              transition={{ duration: 0.2 }}
                                              className="px-3.5 pb-3 space-y-1.5 border-t border-white/10 pt-2.5"
                                            >
                                              {service.items.map((subItem) => (
                                                <li key={subItem}>
                                                  <a
                                                    href={`#/services/${slugifyService(subItem)}`}
                                                    onClick={(e) =>
                                                      handleLinkClick(
                                                        e,
                                                        'Our Services',
                                                        `#/services/${slugifyService(subItem)}`
                                                      )
                                                    }
                                                    className="flex items-center gap-2 text-[13px] text-white/75 hover:text-[#FFCC00] py-1 transition-colors"
                                                  >
                                                    <span className="w-1.5 h-1.5 rounded-full bg-[#FFCC00] shrink-0" />
                                                    <span>{subItem}</span>
                                                  </a>
                                                </li>
                                              ))}
                                            </motion.ul>
                                          )}
                                        </AnimatePresence>
                                      </div>
                                    );
                                  })}
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      );
                    }

                    return (
                      <a
                        key={item.label}
                        href={item.href}
                        onClick={(e) => handleLinkClick(e, item.label, item.href)}
                        className={`py-3.5 border-b border-white/10 text-[17px] font-medium transition-colors ${
                          activeLabel === item.label
                            ? 'text-[#FFCC00]'
                            : 'text-white hover:text-[#FFCC00]'
                        }`}
                      >
                        {item.label}
                      </a>
                    );
                  })}
                </nav>

                <div className="mt-7">
                  <a
                    href="#contact"
                    onClick={(e) => handleLinkClick(e, 'Contact Us', '#contact')}
                    className="flex items-center justify-center w-full bg-[#FFCC00] hover:bg-[#FFD93B] text-black text-[13px] font-semibold uppercase tracking-[0.08em] py-3.5 rounded-full transition-colors"
                  >
                    REGORTZ CREATIVE LAB
                  </a>
                </div>
              </div>

              <div className="pt-7 mt-7 border-t border-white/15 text-sm text-white/75">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#FFCC00] mb-2">
                  Bengaluru Studio
                </p>
                <a href={`mailto:${BRAND.email}`} className="block hover:text-white">
                  {BRAND.email}
                </a>
                <a href={BRAND.phoneHref} className="block mt-1 hover:text-white">
                  {BRAND.phoneDisplay}
                </a>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
