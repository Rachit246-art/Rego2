import { useEffect, useRef } from 'react';
import { ArrowUpRight, Clapperboard, Code2, TrendingUp } from 'lucide-react';
import { SERVICES } from '../assets/assetsConfig';
import { slugifyService } from '../data/servicesPagesData';
import { gsap, EASE_EDITORIAL, REVEAL_START, prefersReducedMotion } from '../animations/gsapConfig';
import { animateClipReveal } from '../animations/scrollAnimations';

const ICON_MAP = {
  growth: TrendingUp,
  tech: Code2,
  social: Clapperboard,
};

export default function Services({ onNavigate }) {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (!prefersReducedMotion()) {
        gsap.fromTo(
          '.services-header-item',
          { y: 14, opacity: 0.2 },
          {
            y: 0,
            opacity: 1,
            duration: 0.38,
            stagger: 0.03,
            ease: EASE_EDITORIAL,
            scrollTrigger: {
              trigger: sectionRef.current,
              start: REVEAL_START,
              once: true,
              fastScrollEnd: true,
            },
          }
        );
      }

      const cards = sectionRef.current.querySelectorAll('.luxury-service-card');
      cards.forEach((card, idx) => {
        const media = card.querySelector('.service-media-reveal');
        if (media) {
          animateClipReveal(media, {
            trigger: card,
            start: REVEAL_START,
            duration: 0.44,
            direction: 'up',
            scaleFrom: 1.04,
          });
        }

        if (!prefersReducedMotion()) {
          gsap.fromTo(
            card,
            { y: 18, opacity: 0.2 },
            {
              y: 0,
              opacity: 1,
              duration: 0.4,
              delay: (idx % 3) * 0.035,
              ease: EASE_EDITORIAL,
              scrollTrigger: {
                trigger: card,
                start: REVEAL_START,
                once: true,
                fastScrollEnd: true,
              },
            }
          );
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="services"
      ref={sectionRef}
      aria-label="Our Amazing Services"
      className="relative bg-white py-14 sm:py-24 md:py-28 overflow-x-clip"
      style={{ fontFamily: "'Outfit', 'Satoshi', sans-serif" }}
    >
      <div className="w-full max-w-[1280px] mx-auto px-4 sm:px-8 lg:px-10">
        {/* Perfectly Centered Luxury Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-16">
          <div className="services-header-item inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-[#131313]/15 bg-[#FFFDF4] shadow-[0_2px_10px_rgba(19,19,19,0.04)] mb-4">
            <span className="w-2 h-2 rotate-45 bg-[#FFCC00] border border-[#131313]/40 inline-block" />
            <span className="font-ui text-[11px] font-bold uppercase tracking-[0.24em] text-[#131313]">
              What We Do Best
            </span>
          </div>

          <h2 className="services-header-item text-[clamp(1.85rem,4vw,3.35rem)] font-bold tracking-[-0.025em] leading-[1.1] text-[#131313]">
            <span className="font-light text-[#131313]">Our Amazing </span>
            <span className="luxury-gold-text font-extrabold">Services</span>
          </h2>

          <p className="services-header-item mt-3.5 sm:mt-4 text-[14.5px] sm:text-[17px] font-light leading-[1.65] text-[#1F2124]/70 max-w-xl mx-auto">
            Full-spectrum creative, production, technology, and AI-driven marketing built to turn
            ambitious brands into market leaders.
          </p>
        </div>

        {/* Equal-Height Perfectly Aligned 3-Column Luxury Grid */}
        <div className="grid grid-cols-1 max-w-xl mx-auto lg:max-w-none lg:grid-cols-3 gap-6 sm:gap-7 xl:gap-8 items-stretch">
          {SERVICES.map((service, idx) => {
            const Icon = ICON_MAP[service.id] || TrendingUp;
            const isGold = idx % 2 === 0;

            return (
              <article
                id={`service-${service.id}`}
                key={service.id}
                className="luxury-service-card group h-full flex flex-col bg-white rounded-[22px] border border-[#131313]/12 shadow-[0_14px_38px_rgba(19,19,19,0.06)] hover:shadow-[0_26px_58px_rgba(19,19,19,0.12)] hover:border-[#FFCC00]/90 hover:-translate-y-1.5 transition-all duration-300 overflow-hidden"
              >
                {/* Top Full-Bleed Compact Visual */}
                <div className="service-media-reveal clip-reveal-media relative aspect-[16/8.5] w-full bg-[#111111] overflow-hidden shrink-0">
                  <img
                    src={service.image}
                    alt={service.imageAlt}
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/10"
                  />

                  {/* Minimal Number Pill */}
                  <span className="absolute top-4 left-4 rounded-full bg-black/75 backdrop-blur-md border border-white/25 px-3.5 py-1 font-ui text-[11px] font-bold tracking-[0.16em] text-[#FFCC00]">
                    {service.number}
                  </span>
                </div>

                {/* Equal-Height Compact Card Body */}
                <div className="flex-1 flex flex-col p-5 sm:p-6">
                  {/* Inline Flat 2D Icon + Highlighted Title Row */}
                  <div className="flex items-center gap-3 min-h-[44px]">
                    <div
                      className={`w-10 h-10 rounded-full shrink-0 flex items-center justify-center transition-transform duration-300 group-hover:scale-105 ${
                        isGold
                          ? 'bg-[#FFCC00] text-[#131313] border border-[#131313]/15'
                          : 'bg-[#131313] text-[#FFCC00] border border-[#FFCC00]/70'
                      }`}
                    >
                      <Icon size={18} strokeWidth={2.2} />
                    </div>

                    <h3 className="text-[1.12rem] sm:text-[1.24rem] font-extrabold tracking-[0.01em] leading-[1.15] text-[#131313] uppercase">
                      {service.title.split(' ').slice(0, -1).join(' ')}{' '}
                      <span className="inline-block bg-[#FFCC00] text-[#131313] px-2 py-0.5 rounded-[5px]">
                        {service.title.split(' ').slice(-1)[0]}
                      </span>
                    </h3>
                  </div>

                  {/* Description */}
                  <p className="mt-3 text-[13.5px] font-light leading-[1.58] text-[#1F2124]/75">
                    {service.description}
                  </p>

                  {/* Highlighted Clickable 2-Column Main Services Grid */}
                  <ul className="mt-4 pt-4 border-t border-[#131313]/10 grid grid-cols-1 sm:grid-cols-2 gap-2 flex-1 content-start">
                    {service.items.map((item) => {
                      const itemHref = `#/services/${slugifyService(item)}`;
                      return (
                        <li key={item}>
                          <a
                            href={itemHref}
                            onClick={(e) => {
                              e.preventDefault();
                              onNavigate?.(itemHref);
                            }}
                            className={`group/item flex items-center justify-between gap-1.5 rounded-[9px] px-2.5 py-2 text-[12px] sm:text-[12.5px] font-semibold leading-snug border transition-all duration-200 ${
                              isGold
                                ? 'bg-[#FFFDF2] border-[#FFCC00]/45 text-[#131313] hover:bg-[#FFCC00] hover:border-[#FFCC00] hover:shadow-[0_4px_12px_rgba(255,204,0,0.28)]'
                                : 'bg-[#F7F6F2] border-[#131313]/14 text-[#131313] hover:bg-[#131313] hover:border-[#131313] hover:text-[#FFCC00] hover:shadow-[0_4px_12px_rgba(19,19,19,0.18)]'
                            }`}
                          >
                            <span className="flex items-center gap-1.5 min-w-0">
                              <span
                                className={`w-1.5 h-1.5 rounded-full shrink-0 transition-colors ${
                                  isGold
                                    ? 'bg-[#D99B00] group-hover/item:bg-[#131313]'
                                    : 'bg-[#131313] group-hover/item:bg-[#FFCC00]'
                                }`}
                              />
                              <span className="truncate">{item}</span>
                            </span>
                            <ArrowUpRight
                              size={12}
                              strokeWidth={2.5}
                              className="shrink-0 opacity-45 group-hover/item:opacity-100 transition-transform duration-200 group-hover/item:translate-x-0.5 group-hover/item:-translate-y-0.5"
                            />
                          </a>
                        </li>
                      );
                    })}
                  </ul>

                  {/* Aligned Bottom Action Footer */}
                  <div className="mt-5 pt-4 border-t border-[#131313]/10 flex items-center justify-between gap-4">
                    <a
                      href={service.href}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate?.(service.href);
                      }}
                      className="inline-flex items-center gap-2 text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#131313] group-hover:text-[#C87D00] transition-colors"
                    >
                      See Our Work
                    </a>

                    <a
                      href={service.href}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate?.(service.href);
                      }}
                      aria-label={`Explore ${service.title}`}
                      className="w-9 h-9 rounded-full bg-[#131313] text-[#FFCC00] flex items-center justify-center group-hover:bg-[#FFCC00] group-hover:text-[#131313] transition-all duration-300 group-hover:scale-105"
                    >
                      <ArrowUpRight
                        size={16}
                        strokeWidth={2.5}
                        className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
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
