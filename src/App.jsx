import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { MotionConfig } from 'framer-motion';
import { gsap, ScrollTrigger, prefersReducedMotion } from './animations/gsapConfig';
import { refreshScrollTriggers } from './animations/scrollAnimations';

import Preloader from './components/Preloader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import BrandShowcase from './components/BrandShowcase';
import ViralFactor from './components/ViralFactor';
import Services from './components/Services';
import CaseStudies from './components/CaseStudies';
import Awards from './components/Awards';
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
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.95,
    });

    lenisRef.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    const raf = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    const handleLoad = () => refreshScrollTriggers();
    window.addEventListener('load', handleLoad);

    return () => {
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
      lenisRef.current.scrollTo(target, { offset: -72, duration: 1.1 });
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
          <BrandShowcase />
          <ViralFactor />
          <Services onNavigate={handleNavigate} />
          <CaseStudies onNavigate={handleNavigate} />
          <Awards />
          <Contact />
        </main>

        <Footer onNavigate={handleNavigate} />
      </div>
    </MotionConfig>
  );
}
