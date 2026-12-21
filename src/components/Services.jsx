import { useEffect, useRef } from 'react';
import { ArrowUpRight, Clapperboard, Code2, Palette, Share2 } from 'lucide-react';
import { SERVICES } from '../assets/assetsConfig';
import { gsap, EASE_EDITORIAL, prefersReducedMotion } from '../animations/gsapConfig';
import { animateClipReveal, animateSplitLines } from '../animations/scrollAnimations';

const ICON_MAP = {
  social: Share2,
  studio: Clapperboard,
  tech: Code2,
  design: Palette,
};

export default function Services({ onNavigate }) {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const headingLines = sectionRef.current.querySelectorAll('.services-heading-line');
      animateSplitLines(headingLines, {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 82%',
          once: true,
        },
      });

      const cards = sectionRef.current.querySelectorAll('.service-card');
      cards.forEach((card) => {
        const media = card.querySelector('.service-media-reveal');
        const listItems = card.querySelectorAll('.service-list-item');

        if (media) {
          animateClipReveal(media, {
            trigger: card,
            start: 'top 84%',
            duration: 0.95,
            direction: 'up',
            scaleFrom: 1.1,
          });
        }

        if (!prefersReducedMotion()) {
          gsap.fromTo(
            card,
            { y: 42, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.78,
              ease: EASE_EDITORIAL,
              scrollTrigger: {
                trigger: card,
                start: 'top 86%',
                once: true,
              },
            }
          );

          if (listItems.length) {
            gsap.fromTo(
              listItems,
              { x: -16, opacity: 0 },
              {
                x: 0,
                opacity: 1,
                duration: 0.5,
                stagger: 0.06,
                ease: 'power3.out',
                scrollTrigger: {
                  trigger: card,
                  start: 'top 76%',
                  once: true,
                },
              }
            );
          }
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="services"
      ref={sectionRef}
      className="bg-white py-20 sm:py-28 md:py-32"
    >
      <div className="site-container-narrow">
        <div className="text-center mb-14 sm:mb-20">
          <p className="font-ui text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-[#FC7942] mb-4">
            What We Do Best
          </p>
          <h2 className="section-heading">
            <span className="split-line-outer">
              <span className="split-line-inner services-heading-line">OUR AMAZING SERVICES</span>
            </span>
          </h2>
        </div>

        {/* Unico-faithful 2x2 Neo-Brutalist Grid with natural card heights */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10 items-start">
          {SERVICES.map((service, idx) => {
            const Icon = ICON_MAP[service.id] || Share2;
            return (
              <article
                id={`service-${service.id}`}
                key={service.id}
                className={`service-card group overflow-hidden flex flex-col ${
                  idx % 2 === 1 ? 'md:mt-10' : ''
                }`}
              >
                {/* Clip-path Revealed Service Visual */}
                <div className="service-media-reveal clip-reveal-media relative aspect-[16/10] w-full border-b-2 border-[#131313] bg-[#131313]">
                  <img
                    src={service.image}
                    alt={service.imageAlt}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <span className="absolute top-4 right-4 bg-[#FFD200] border-2 border-[#131313] shadow-[3px_3px_0px_#131313] px-2.5 py-1 font-ui text-xs font-bold tracking-[0.14em] text-[#131313]">
                    {service.number}
                  </span>
                </div>

                {/* Card Body */}
                <div className="p-7 sm:p-9">
                  {/* Top-left 72px/80px yellow circular icon badge */}
                  <div className="w-[72px] h-[72px] sm:w-20 sm:h-20 rounded-full bg-[#FFD200] border-2 border-[#131313] shadow-[3px_3px_0px_#131313] flex items-center justify-center mb-6 transition-transform duration-300 group-hover:-rotate-6">
                    <Icon size={30} strokeWidth={2.2} className="text-[#131313]" />
                  </div>

                  <h3 className="font-editorial text-[clamp(1.55rem,2.3vw,1.9rem)] font-semibold leading-[1.26] text-[#131313]">
                    {service.title}
                  </h3>

                  <p className="mt-4 font-display text-[17px] leading-[1.7] text-[#131313]/85">
                    {service.description}
                  </p>

                  <ul className="mt-6 space-y-2.5 border-t border-[#131313]/15 pt-5">
                    {service.items.map((item) => (
                      <li
                        key={item}
                        className="service-list-item flex items-center gap-3 font-display text-[16px] font-medium text-[#131313]"
                      >
                        <span className="w-2 h-2 bg-[#FC7942] border border-[#131313] shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8">
                    <a
                      href={service.href}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate?.(service.href);
                      }}
                      className="text-link-cta"
                    >
                      See Our Work
                      <ArrowUpRight size={17} strokeWidth={2.6} className="btn-arrow" />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
