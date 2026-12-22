import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { MotionConfig } from 'framer-motion';
import { gsap, ScrollTrigger, prefersReducedMotion } from './animations/gsapConfig';
import { refreshScrollTriggers } from './animations/scrollAnimations';

import Preloader from './components/Preloader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ShowreelOverlap from './components/ShowreelOverlap';
import Milestones from './components/Milestones';
import PartnerBadges from './components/PartnerBadges';
import BrandShowcase from './components/BrandShowcase';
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

export default function App() {
  const lenisRef = useRef(null);
  const [heroReady, setHeroReady] = useState(false);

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
    const target = document.querySelector(selector);
    if (!target) return;

    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: -72, duration: 0.65 });
    } else {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handlePreloaderDone = useCallback(() => {
    setHeroReady(true);
    setTimeout(() => refreshScrollTriggers(), 200);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="app-shell">
        <Preloader onComplete={handlePreloaderDone} />
        <Navbar onNavigate={handleNavigate} />

        <main>
          <Hero ready={heroReady} onNavigate={handleNavigate} />
          <ShowreelOverlap />
          <Milestones />
          <PartnerBadges />
          <PortfolioGrid onNavigate={handleNavigate} />
          <Services onNavigate={handleNavigate} />
          <CaseStudies onNavigate={handleNavigate} />
          <BrandShowcase />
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
        </main>

        <Footer onNavigate={handleNavigate} />
      </div>
    </MotionConfig>
  );
}
