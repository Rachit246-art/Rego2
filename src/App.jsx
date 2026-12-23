import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { MotionConfig, motion } from 'framer-motion';
import { gsap, ScrollTrigger, prefersReducedMotion } from './animations/gsapConfig';
import { refreshScrollTriggers } from './animations/scrollAnimations';

import Preloader from './components/Preloader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ShowreelOverlap from './components/ShowreelOverlap';
import Milestones from './components/Milestones';
import PartnerBadges from './components/PartnerBadges';
import ClientsStrip from './components/ClientsStrip';
import QuoteBanner from './components/QuoteBanner';
import WhyChooseUs from './components/WhyChooseUs';
import PortfolioGrid from './components/PortfolioGrid';
import Services from './components/Services';
import SocialPlatforms from './components/SocialPlatforms';
import AuditBanner from './components/AuditBanner';
import CreativeCampaigns from './components/CreativeCampaigns';
import TeamSection from './components/TeamSection';
import FaqSection from './components/FaqSection';
import Testimonials from './components/Testimonials';
import CaseStudies from './components/CaseStudies';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AboutPage from './components/AboutPage';
import TeamPage from './components/TeamPage';
import ServicesPage from './components/ServicesPage';
import ServiceDetailPage from './components/ServiceDetailPage';
import PortfolioPage from './components/PortfolioPage';
import CareersPage from './components/CareersPage';
import CaseStudiesPage from './components/CaseStudiesPage';
import CaseStudyDetailPage from './components/CaseStudyDetailPage';
import FaqPage from './components/FaqPage';
import BlogPage from './components/BlogPage';
import BlogDetailPage from './components/BlogDetailPage';
import ContactPage from './components/ContactPage';
import LegalPage from './components/LegalPage';
import FloatingWidgets from './components/FloatingWidgets';

function getRouteFromHash() {
  if (typeof window === 'undefined') return { page: 'home', slug: null };
  const h = window.location.hash;
  if (h === '#/about-us') return { page: 'about', slug: null };
  if (h === '#/team') return { page: 'team', slug: null };
  if (h === '#/portfolio') return { page: 'portfolio', slug: null };
  if (h === '#/careers') return { page: 'careers', slug: null };
  if (h === '#/case-studies') return { page: 'case-studies', slug: null };
  if (h === '#/faqs') return { page: 'faqs', slug: null };
  if (h === '#/blogs') return { page: 'blogs', slug: null };
  if (h === '#/contact') return { page: 'contact', slug: null };
  if (h === '#/privacy-policy') return { page: 'privacy', slug: null };
  if (h === '#/terms-and-conditions') return { page: 'terms', slug: null };
  if (h === '#/services') return { page: 'services', slug: null };
  if (h.startsWith('#/blogs/')) {
    return { page: 'blog-detail', slug: h.replace('#/blogs/', '').trim() };
  }
  if (h.startsWith('#/case-studies/')) {
    return { page: 'case-study-detail', slug: h.replace('#/case-studies/', '').trim() };
  }
  if (h.startsWith('#/services/')) {
    return { page: 'service', slug: h.replace('#/services/', '').trim() };
  }
  return { page: 'home', slug: null };
}

export default function App() {
  const lenisRef = useRef(null);
  const [heroReady, setHeroReady] = useState(false);
  const [route, setRoute] = useState(getRouteFromHash);
  const currentPage = route.page;

  useEffect(() => {
    const syncRoute = () => setRoute(getRouteFromHash());
    window.addEventListener('hashchange', syncRoute);
    return () => window.removeEventListener('hashchange', syncRoute);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion()) {
      return undefined;
    }

    const lenis = new Lenis({
      duration: 0.85,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1.05,
    });

    lenisRef.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    const raf = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    // Keep ScrollTrigger trigger offsets accurate as fonts, images, and layout settle
    let refreshTimer = null;
    const scheduleRefresh = () => {
      window.clearTimeout(refreshTimer);
      refreshTimer = window.setTimeout(() => refreshScrollTriggers(), 120);
    };

    const handleLoad = () => scheduleRefresh();
    window.addEventListener('load', handleLoad);
    document.fonts?.ready.then(scheduleRefresh);

    const mainEl = document.querySelector('main');
    const resizeObserver =
      typeof ResizeObserver !== 'undefined' && mainEl
        ? new ResizeObserver(scheduleRefresh)
        : null;
    if (resizeObserver && mainEl) {
      resizeObserver.observe(mainEl);
    }

    scheduleRefresh();

    return () => {
      window.clearTimeout(refreshTimer);
      resizeObserver?.disconnect();
      window.removeEventListener('load', handleLoad);
      gsap.ticker.remove(raf);
      lenis.destroy();
      lenisRef.current = null;
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  const handleNavigate = useCallback((selector) => {
    if (selector === '#/about-us' || selector === 'about') {
      window.location.hash = '#/about-us';
      setRoute({ page: 'about', slug: null });
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { immediate: true });
      } else {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
      return;
    }

    if (selector === '#/team' || selector === 'team') {
      window.location.hash = '#/team';
      setRoute({ page: 'team', slug: null });
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { immediate: true });
      } else {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
      return;
    }

    if (selector === '#/portfolio' || selector === 'portfolio') {
      window.location.hash = '#/portfolio';
      setRoute({ page: 'portfolio', slug: null });
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { immediate: true });
      } else {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
      return;
    }

    if (selector === '#/careers' || selector === 'careers') {
      window.location.hash = '#/careers';
      setRoute({ page: 'careers', slug: null });
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { immediate: true });
      } else {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
      return;
    }

    if (selector === '#/case-studies' || selector === 'case-studies') {
      window.location.hash = '#/case-studies';
      setRoute({ page: 'case-studies', slug: null });
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { immediate: true });
      } else {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
      return;
    }

    if (selector === '#/faqs' || selector === 'faqs') {
      window.location.hash = '#/faqs';
      setRoute({ page: 'faqs', slug: null });
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { immediate: true });
      } else {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
      return;
    }

    if (selector === '#/blogs' || selector === 'blogs') {
      window.location.hash = '#/blogs';
      setRoute({ page: 'blogs', slug: null });
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { immediate: true });
      } else {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
      return;
    }

    if (selector === '#/contact' || selector === 'contact') {
      window.location.hash = '#/contact';
      setRoute({ page: 'contact', slug: null });
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { immediate: true });
      } else {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
      return;
    }

    if (selector.startsWith('#/blogs/')) {
      const slug = selector.replace('#/blogs/', '').trim();
      window.location.hash = selector;
      setRoute({ page: 'blog-detail', slug });
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { immediate: true });
      } else {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
      return;
    }

    if (selector.startsWith('#/case-studies/')) {
      const slug = selector.replace('#/case-studies/', '').trim();
      window.location.hash = selector;
      setRoute({ page: 'case-study-detail', slug });
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { immediate: true });
      } else {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
      return;
    }

    if (selector === '#/privacy-policy' || selector === 'privacy') {
      window.location.hash = '#/privacy-policy';
      setRoute({ page: 'privacy', slug: null });
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { immediate: true });
      } else {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
      return;
    }

    if (selector === '#/terms-and-conditions' || selector === 'terms') {
      window.location.hash = '#/terms-and-conditions';
      setRoute({ page: 'terms', slug: null });
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { immediate: true });
      } else {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
      return;
    }

    if (selector === '#/services' || selector === 'services') {
      window.location.hash = '#/services';
      setRoute({ page: 'services', slug: null });
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { immediate: true });
      } else {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
      return;
    }

    if (selector.startsWith('#/services/')) {
      const slug = selector.replace('#/services/', '').trim();
      window.location.hash = selector;
      setRoute({ page: 'service', slug });
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { immediate: true });
      } else {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
      return;
    }

    const scrollToTarget = (attempts = 0) => {
      const target = document.querySelector(selector);
      if (!target) {
        if (attempts < 20) {
          window.setTimeout(() => scrollToTarget(attempts + 1), 50);
        }
        return;
      }
      refreshScrollTriggers();
      if (lenisRef.current) {
        lenisRef.current.scrollTo(target, { offset: -72, duration: 0.65 });
      } else {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    };

    if (currentPage !== 'home') {
      window.history.pushState(null, '', window.location.pathname + window.location.search);
      setRoute({ page: 'home', slug: null });
      window.setTimeout(() => scrollToTarget(0), 60);
      return;
    }

    scrollToTarget(0);
  }, [currentPage]);

  const handlePreloaderDone = useCallback(() => {
    setHeroReady(true);
    setTimeout(() => refreshScrollTriggers(), 200);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="app-shell">
        <Preloader onComplete={handlePreloaderDone} />
        <Navbar onNavigate={handleNavigate} currentPage={currentPage} />

        <main>
          {currentPage === 'about' && (
            <motion.div
              key="page-about"
              initial={{ opacity: 0.92, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            >
              <AboutPage onNavigate={handleNavigate} />
            </motion.div>
          )}
          {currentPage === 'team' && (
            <motion.div
              key="page-team"
              initial={{ opacity: 0.92, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            >
              <TeamPage onNavigate={handleNavigate} />
            </motion.div>
          )}
          {currentPage === 'portfolio' && (
            <motion.div
              key="page-portfolio"
              initial={{ opacity: 0.92, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            >
              <PortfolioPage onNavigate={handleNavigate} />
            </motion.div>
          )}
          {currentPage === 'careers' && (
            <motion.div
              key="page-careers"
              initial={{ opacity: 0.92, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            >
              <CareersPage onNavigate={handleNavigate} />
            </motion.div>
          )}
          {currentPage === 'case-studies' && (
            <motion.div
              key="page-case-studies"
              initial={{ opacity: 0.92, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            >
              <CaseStudiesPage onNavigate={handleNavigate} />
            </motion.div>
          )}
          {currentPage === 'case-study-detail' && (
            <motion.div
              key={`page-cs-${route.slug}`}
              initial={{ opacity: 0.92, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            >
              <CaseStudyDetailPage slug={route.slug} onNavigate={handleNavigate} />
            </motion.div>
          )}
          {currentPage === 'faqs' && (
            <motion.div
              key="page-faqs"
              initial={{ opacity: 0.92, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            >
              <FaqPage onNavigate={handleNavigate} />
            </motion.div>
          )}
          {currentPage === 'blogs' && (
            <motion.div
              key="page-blogs"
              initial={{ opacity: 0.92, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            >
              <BlogPage onNavigate={handleNavigate} />
            </motion.div>
          )}
          {currentPage === 'blog-detail' && (
            <motion.div
              key={`page-blog-${route.slug}`}
              initial={{ opacity: 0.92, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            >
              <BlogDetailPage slug={route.slug} onNavigate={handleNavigate} />
            </motion.div>
          )}
          {currentPage === 'contact' && (
            <motion.div
              key="page-contact"
              initial={{ opacity: 0.92, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            >
              <ContactPage onNavigate={handleNavigate} />
            </motion.div>
          )}
          {currentPage === 'privacy' && (
            <motion.div
              key="page-privacy"
              initial={{ opacity: 0.92, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            >
              <LegalPage type="privacy" onNavigate={handleNavigate} />
            </motion.div>
          )}
          {currentPage === 'terms' && (
            <motion.div
              key="page-terms"
              initial={{ opacity: 0.92, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            >
              <LegalPage type="terms" onNavigate={handleNavigate} />
            </motion.div>
          )}
          {currentPage === 'services' && (
            <motion.div
              key="page-services"
              initial={{ opacity: 0.92, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            >
              <ServicesPage onNavigate={handleNavigate} />
            </motion.div>
          )}
          {currentPage === 'service' && (
            <motion.div
              key={`page-service-${route.slug}`}
              initial={{ opacity: 0.92, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            >
              <ServiceDetailPage slug={route.slug} onNavigate={handleNavigate} />
            </motion.div>
          )}

          {/* Keep Home mounted so the Hero background video never unmounts or reloads */}
          <div className={currentPage === 'home' ? 'block' : 'hidden'} aria-hidden={currentPage !== 'home'}>
            <Hero ready={heroReady} onNavigate={handleNavigate} />
            <ShowreelOverlap />
            <Milestones />
            <PartnerBadges />
            <PortfolioGrid onNavigate={handleNavigate} />
            <Services onNavigate={handleNavigate} />
            <CaseStudies onNavigate={handleNavigate} />
            <ClientsStrip />
            <QuoteBanner onNavigate={handleNavigate} />
            <WhyChooseUs onNavigate={handleNavigate} />
            <SocialPlatforms />
            <AuditBanner onNavigate={handleNavigate} />
            <CreativeCampaigns onNavigate={handleNavigate} />
            <TeamSection onNavigate={handleNavigate} />
            <FaqSection onNavigate={handleNavigate} />
            <QuoteBanner id="quote-cta-bottom" onNavigate={handleNavigate} />
            <Testimonials />
            <Contact />
          </div>
        </main>

        <Footer onNavigate={handleNavigate} />
        <FloatingWidgets />
      </div>
    </MotionConfig>
  );
}
