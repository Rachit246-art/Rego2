import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Menu, X, ArrowUpRight } from 'lucide-react';
import { BRAND, LOGOS, SERVICES } from '../assets/assetsConfig';

const NAV_LINKS = [
  { label: 'HOME', href: '#hero' },
  { label: 'ABOUT', href: '#viral-factor' },
  { label: 'SERVICES', href: '#services', hasDropdown: true },
  { label: 'OUR WORK', href: '#case-studies' },
  { label: 'CONTACT', href: '#contact' },
];

export default function Navbar({ onNavigate }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [activeId, setActiveId] = useState('#hero');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);

      const sections = ['#contact', '#awards', '#case-studies', '#services', '#viral-factor', '#hero'];
      for (const id of sections) {
        const el = document.querySelector(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 160) {
            if (id === '#awards') {
              setActiveId('#case-studies');
            } else {
              setActiveId(id);
            }
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleLinkClick = (e, href) => {
    if (href.startsWith('#')) {
      e.preventDefault();
      setMobileOpen(false);
      setServicesOpen(false);
      onNavigate?.(href);
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-white border-b-2 border-[#131313] shadow-[0_4px_0_rgba(19,19,19,0.06)] py-3'
            : 'bg-transparent py-4 md:py-5'
        }`}
      >
        <div className="site-container">
          <div
            className={`flex items-center justify-between transition-all duration-300 ${
              scrolled ? '' : 'pb-4 border-b border-[#131313]/30'
            }`}
          >
            {/* Brand Logo */}
            <a
              href="#hero"
              onClick={(e) => handleLinkClick(e, '#hero')}
              aria-label="Regortz Homepage"
              className="flex items-center shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#131313]"
            >
              <img
                src={scrolled ? LOGOS.dark : LOGOS.hero}
                alt="Regortz"
                className="h-9 sm:h-10 md:h-11 w-auto transition-transform duration-300 hover:scale-[1.03]"
              />
            </a>

            {/* Desktop Nav */}
            <nav
              aria-label="Primary Navigation"
              className="hidden lg:flex items-center gap-7 xl:gap-9"
            >
              {NAV_LINKS.map((item) =>
                item.hasDropdown ? (
                  <div
                    key={item.label}
                    className="relative"
                    onMouseEnter={() => setServicesOpen(true)}
                    onMouseLeave={() => setServicesOpen(false)}
                  >
                    <a
                      href={item.href}
                      onClick={(e) => handleLinkClick(e, item.href)}
                      className={`nav-link-item font-ui text-[15px] font-semibold uppercase tracking-[0.03em] inline-flex items-center gap-1 transition-colors ${
                        activeId === item.href
                          ? scrolled
                            ? 'text-[#FC7942] is-active'
                            : 'text-[#131313] is-active'
                          : 'text-[#131313] hover:text-[#FC7942]'
                      }`}
                      aria-expanded={servicesOpen}
                    >
                      {item.label}
                      <ChevronDown
                        size={15}
                        strokeWidth={2.5}
                        className={`transition-transform duration-200 ${
                          servicesOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </a>

                    <AnimatePresence>
                      {servicesOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 8 }}
                          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                          className="absolute left-1/2 -translate-x-1/2 top-full pt-4 w-72"
                        >
                          <div className="bg-white border-2 border-[#131313] shadow-[5px_5px_0px_#131313] p-2">
                            {SERVICES.map((service) => (
                              <a
                                key={service.id}
                                href={`#service-${service.id}`}
                                onClick={(e) => handleLinkClick(e, `#service-${service.id}`)}
                                className="flex items-start justify-between gap-2 px-3.5 py-2.5 text-[#131313] hover:bg-[#FFD200] transition-colors group"
                              >
                                <div>
                                  <span className="block font-ui text-[11px] font-bold tracking-[0.12em] text-[#FC7942] group-hover:text-[#131313]">
                                    {service.number}
                                  </span>
                                  <span className="block font-display text-sm font-semibold leading-snug">
                                    {service.title}
                                  </span>
                                </div>
                                <ArrowUpRight
                                  size={15}
                                  className="shrink-0 mt-1 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                />
                              </a>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ) : (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={(e) => handleLinkClick(e, item.href)}
                    className={`nav-link-item font-ui text-[15px] font-semibold uppercase tracking-[0.03em] transition-colors ${
                      activeId === item.href
                        ? scrolled
                          ? 'text-[#FC7942] is-active'
                          : 'text-[#131313] is-active'
                        : 'text-[#131313] hover:text-[#FC7942]'
                    }`}
                  >
                    {item.label}
                  </a>
                )
              )}

              <a
                href="#contact"
                onClick={(e) => handleLinkClick(e, '#contact')}
                className="btn-brutal-nav ml-2"
              >
                Get Started
                <ArrowUpRight size={15} strokeWidth={2.5} />
              </a>
            </nav>

            {/* Mobile Hamburger */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 bg-white border-2 border-[#131313] shadow-[3px_3px_0px_#131313] text-[#131313] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all cursor-pointer"
            >
              {mobileOpen ? <X size={22} strokeWidth={2.5} /> : <Menu size={22} strokeWidth={2.5} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-drawer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[60] lg:hidden bg-[#131313]/55 backdrop-blur-[2px]"
            onClick={() => setMobileOpen(false)}
          >
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="ml-auto h-full w-[min(88vw,380px)] bg-[#FFD200] border-l-[3px] border-[#131313] flex flex-col justify-between p-6 overflow-y-auto"
            >
              <div>
                <div className="flex items-center justify-between pb-5 border-b-2 border-[#131313]">
                  <img src={LOGOS.hero} alt="Regortz" className="h-9 w-auto" />
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close navigation menu"
                    className="w-10 h-10 bg-white border-2 border-[#131313] shadow-[3px_3px_0px_#131313] flex items-center justify-center text-[#131313] cursor-pointer"
                  >
                    <X size={20} strokeWidth={2.5} />
                  </button>
                </div>

                <nav aria-label="Mobile Navigation" className="mt-7 flex flex-col gap-1">
                  {NAV_LINKS.map((item, idx) => (
                    <motion.a
                      key={item.label}
                      href={item.href}
                      initial={{ x: 24, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: 0.08 + idx * 0.055, duration: 0.35 }}
                      onClick={(e) => handleLinkClick(e, item.href)}
                      className="flex items-center justify-between py-3.5 border-b border-[#131313]/25 font-display text-2xl font-bold uppercase tracking-tight text-[#131313] hover:text-white transition-colors"
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight size={20} strokeWidth={2.5} />
                    </motion.a>
                  ))}
                </nav>

                <motion.div
                  initial={{ y: 18, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.36, duration: 0.35 }}
                  className="mt-7"
                >
                  <a
                    href="#contact"
                    onClick={(e) => handleLinkClick(e, '#contact')}
                    className="btn-brutal-white w-full justify-between"
                  >
                    Get Started
                    <ArrowUpRight size={18} strokeWidth={2.5} />
                  </a>
                </motion.div>
              </div>

              <div className="pt-8 mt-8 border-t-2 border-[#131313]/25 font-ui text-sm text-[#131313]">
                <p className="font-bold uppercase tracking-wider text-xs mb-2">Bengaluru Studio</p>
                <a href={`mailto:${BRAND.email}`} className="block font-semibold hover:underline">
                  {BRAND.email}
                </a>
                <a href={BRAND.phoneHref} className="block mt-1 font-semibold hover:underline">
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
