import { useEffect, useRef } from 'react';
import { Sparkles } from 'lucide-react';
import { CLIENT_BRANDS } from '../assets/assetsConfig';
import { gsap, EASE_EDITORIAL, prefersReducedMotion } from '../animations/gsapConfig';

const ROW_ONE = CLIENT_BRANDS.slice(0, 6);
const ROW_TWO = CLIENT_BRANDS.slice(6);

const RIBBON_FRONT_TEXT = 'We create bold campaigns that move culture';
const RIBBON_BACK_TEXT = 'Everything is Content';

function BrandMark({ brand }) {
  const styleMap = {
    serif: 'font-editorial text-2xl sm:text-[1.7rem] font-bold tracking-tight',
    'bold-track': 'font-display text-xl sm:text-2xl font-black tracking-[0.22em]',
    'italic-bold': 'font-display text-2xl sm:text-[1.65rem] font-extrabold italic tracking-tight',
    'mono-caps': 'font-ui text-lg sm:text-xl font-bold tracking-[0.18em]',
    tech: 'font-ui text-lg sm:text-xl font-extrabold tracking-[0.14em]',
    clean: 'font-display text-xl sm:text-2xl font-semibold tracking-tight',
    heavy: 'font-editorial text-xl sm:text-2xl font-bold tracking-[0.12em]',
    editorial: 'font-editorial text-lg sm:text-xl font-medium tracking-[0.2em]',
    'bold-slant': 'font-display text-xl sm:text-2xl font-black tracking-[0.06em] -skew-x-6',
  };

  return (
    <div
      className="group shrink-0 px-7 sm:px-10 md:px-12 py-4 flex flex-col items-center justify-center transition-all duration-300 cursor-default"
      title={`${brand.name} — ${brand.industry}`}
    >
      <span
        className={`${styleMap[brand.style] || styleMap.clean} text-[#131313]/45 grayscale group-hover:grayscale-0 group-hover:text-[var(--hover-color)] group-hover:scale-105 transition-all duration-300 whitespace-nowrap`}
        style={{ '--hover-color': brand.color }}
      >
        {brand.name}
      </span>
      <span className="mt-1 font-ui text-[10px] font-semibold uppercase tracking-[0.16em] text-[#131313]/0 group-hover:text-[#131313]/60 transition-colors duration-300">
        {brand.industry}
      </span>
    </div>
  );
}

export default function BrandShowcase() {
  const sectionRef = useRef(null);
  const frontRibbonRef = useRef(null);
  const backRibbonRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (prefersReducedMotion()) return;

      gsap.fromTo(
        '.brand-heading',
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          ease: EASE_EDITORIAL,
          scrollTrigger: {
            trigger: '.brand-heading',
            start: 'top 88%',
            once: true,
          },
        }
      );

      gsap.to(frontRibbonRef.current, {
        xPercent: -4,
        ease: 'none',
        scrollTrigger: {
          trigger: '.ribbon-stage',
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.7,
        },
      });

      gsap.to(backRibbonRef.current, {
        xPercent: 4,
        ease: 'none',
        scrollTrigger: {
          trigger: '.ribbon-stage',
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.7,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="bg-white pt-20 sm:pt-24 md:pt-28 pb-6">
      <div className="site-container">
        <h3 className="brand-heading font-editorial text-[clamp(1.35rem,2.1vw,1.75rem)] font-bold text-center text-[#0F1825] tracking-tight mb-9 sm:mb-11">
          Over <span className="text-[#FC7942]">200+</span> brands have worked with us
        </h3>
      </div>

      {/* Dual-Direction Seamless Infinite Logo Marquee */}
      <div className="border-t-2 border-b-2 border-[#131313] bg-white">
        <div className="marquee-wrapper marquee-pause-hover border-b border-[#131313]/15 py-2">
          <div className="marquee-track" style={{ '--marquee-duration': '28s' }}>
            {[...ROW_ONE, ...ROW_ONE, ...ROW_ONE, ...ROW_ONE].map((brand, idx) => (
              <BrandMark key={`r1-${brand.name}-${idx}`} brand={brand} />
            ))}
          </div>
        </div>

        <div className="marquee-wrapper marquee-pause-hover py-2">
          <div className="marquee-track-reverse" style={{ '--marquee-duration': '32s' }}>
            {[...ROW_TWO, ...ROW_TWO, ...ROW_TWO, ...ROW_TWO].map((brand, idx) => (
              <BrandMark key={`r2-${brand.name}-${idx}`} brand={brand} />
            ))}
          </div>
        </div>
      </div>

      {/* Signature Criss-Crossing Diagonal Neo-Brutalist Ribbons */}
      <div className="ribbon-stage mt-8 sm:mt-12" aria-hidden="true">
        <div ref={frontRibbonRef} className="diagonal-ribbon diagonal-ribbon-front">
          <div className="marquee-wrapper">
            <div className="marquee-track" style={{ '--marquee-duration': '22s' }}>
              {Array.from({ length: 8 }).map((_, idx) => (
                <div
                  key={`rf-${idx}`}
                  className="flex items-center gap-6 sm:gap-8 pr-6 sm:pr-8 shrink-0"
                >
                  <Sparkles size={24} strokeWidth={2.4} className="text-[#131313] fill-[#131313]" />
                  <span className="font-display text-[clamp(1.35rem,2.6vw,2.2rem)] font-bold tracking-[-0.03em] text-[#131313] whitespace-nowrap">
                    {RIBBON_FRONT_TEXT}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div ref={backRibbonRef} className="diagonal-ribbon diagonal-ribbon-back">
          <div className="marquee-wrapper">
            <div className="marquee-track-reverse" style={{ '--marquee-duration': '20s' }}>
              {Array.from({ length: 12 }).map((_, idx) => (
                <div
                  key={`rb-${idx}`}
                  className="flex items-center gap-6 sm:gap-8 pr-6 sm:pr-8 shrink-0"
                >
                  <Sparkles size={22} strokeWidth={2.4} className="text-[#131313] fill-[#131313]" />
                  <span className="font-display text-[clamp(1.35rem,2.6vw,2.2rem)] font-bold tracking-[-0.03em] text-[#131313] whitespace-nowrap">
                    {RIBBON_BACK_TEXT}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
