import { useEffect, useRef } from 'react';
import { ArrowUpRight, Play } from 'lucide-react';
import { VIRAL_REELS } from '../assets/assetsConfig';
import { gsap, EASE_EDITORIAL, prefersReducedMotion } from '../animations/gsapConfig';
import { animateSplitLines } from '../animations/scrollAnimations';

export default function ViralFactor() {
  const sectionRef = useRef(null);
  const stripRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const headingLines = sectionRef.current.querySelectorAll('.viral-heading-line');
      animateSplitLines(headingLines, {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 82%',
          once: true,
        },
      });

      if (!prefersReducedMotion()) {
        gsap.fromTo(
          '.viral-card',
          { y: 48, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.78,
            stagger: 0.08,
            ease: EASE_EDITORIAL,
            scrollTrigger: {
              trigger: stripRef.current,
              start: 'top 85%',
              once: true,
            },
          }
        );

        gsap.to('.viral-parallax-track', {
          xPercent: -6,
          ease: 'none',
          scrollTrigger: {
            trigger: stripRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.9,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="viral-factor"
      ref={sectionRef}
      className="bg-white pt-16 sm:pt-24 md:pt-28 pb-14 sm:pb-20 overflow-x-clip"
    >
      <div className="site-container">
        <div className="text-center max-w-4xl mx-auto mb-12 sm:mb-16">
          <p className="font-ui text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-[#B88200] mb-4">
            Creative Content &amp; Storytelling
          </p>
          <h2 className="section-heading">
            <span className="split-line-outer">
              <span className="split-line-inner viral-heading-line">THE VIRAL FACTOR</span>
            </span>
          </h2>
          <p className="mt-5 font-display text-base sm:text-lg text-[#1F2124]/80 max-w-2xl mx-auto">
            Scroll-stopping vertical reels, thumb-stopping motion edits, and culture-first stories
            engineered for maximum watch time, saves, and shares.
          </p>
        </div>
      </div>

      {/* Layered Vertical Portrait Media Carousel */}
      <div ref={stripRef} className="relative">
        <div className="viral-parallax-track flex gap-4 sm:gap-5 px-4 sm:px-8 w-max lg:w-[114%] lg:-ml-[3%]">
          {VIRAL_REELS.map((reel, idx) => (
            <article
              key={reel.id}
              className={`viral-card group relative shrink-0 w-[68vw] sm:w-[38vw] md:w-[27vw] lg:w-[18.2%] aspect-[9/15] bg-[#131313] border-2 border-[#131313] shadow-[5px_5px_0px_#131313] hover:shadow-[9px_9px_0px_#131313] hover:-translate-y-2 transition-all duration-300 overflow-hidden cursor-pointer ${
                idx % 2 === 1 ? 'md:mt-8' : ''
              }`}
            >
              <img
                src={reel.image}
                alt={reel.title}
                loading="lazy"
                className="viral-card-img w-full h-full object-cover"
              />

              {/* Subtle gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#131313]/85 via-[#131313]/10 to-transparent" />

              {/* Top tag */}
              <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between">
                <span className="inline-block bg-[#FFD200] border border-[#131313] px-2.5 py-1 font-ui text-[10px] font-bold uppercase tracking-[0.12em] text-[#131313]">
                  {reel.tag}
                </span>
                <span className="w-8 h-8 rounded-full bg-white/95 border border-[#131313] flex items-center justify-center text-[#131313] group-hover:bg-[#FFD200] transition-colors">
                  <Play size={13} className="fill-current ml-0.5" />
                </span>
              </div>

              {/* Bottom caption */}
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <p className="font-ui text-[11px] font-semibold uppercase tracking-[0.14em] text-[#FFD200]">
                  {reel.views}
                </p>
                <h3 className="mt-1 font-editorial text-lg sm:text-xl font-semibold leading-tight">
                  {reel.title}
                </h3>
                <a
                  href="#case-studies"
                  className="mt-2.5 inline-flex items-center gap-1 font-ui text-[11px] font-bold uppercase tracking-[0.12em] text-white/90 group-hover:text-[#FFD200] transition-colors"
                >
                  Explore Work
                  <ArrowUpRight size={13} strokeWidth={2.5} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Subtle repeating kinetic statement bar */}
      <div className="mt-14 sm:mt-16 border-y border-[#131313]/20 py-4 overflow-hidden bg-[#FFFDF4]">
        <div className="marquee-wrapper">
          <div className="marquee-track" style={{ '--marquee-duration': '30s' }}>
            {Array.from({ length: 6 }).map((_, idx) => (
              <span
                key={`vf-line-${idx}`}
                className="font-editorial text-lg sm:text-xl md:text-2xl font-semibold uppercase tracking-[0.06em] text-[#131313]/80 pr-12 whitespace-nowrap"
              >
                <span className="text-[#D9A000] mr-3">●</span>
                240M+ Organic Impressions
                <span className="text-[#D9A000] mx-3">●</span>
                1,200+ Short-Form Reels Shipped
                <span className="text-[#D9A000] mx-3">●</span>
                Built For Thumb-Stopping Retention
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
