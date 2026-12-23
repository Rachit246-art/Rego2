import { useEffect, useRef } from 'react';
import { ArrowUpRight, Award } from 'lucide-react';
import { AWARDS } from '../assets/assetsConfig';
import { gsap, EASE_EDITORIAL, prefersReducedMotion } from '../animations/gsapConfig';
import { animateSplitLines } from '../animations/scrollAnimations';

export default function Awards() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const headingLines = sectionRef.current.querySelectorAll('.awards-heading-line');
      animateSplitLines(headingLines, {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 82%',
          once: true,
        },
      });

      if (!prefersReducedMotion()) {
        gsap.fromTo(
          '.award-row',
          { y: 26, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            stagger: 0.08,
            ease: EASE_EDITORIAL,
            scrollTrigger: {
              trigger: '.awards-list',
              start: 'top 84%',
              once: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="awards"
      ref={sectionRef}
      className="bg-white py-20 sm:py-28 md:py-32"
    >
      <div className="site-container-narrow">
        <div className="text-center mb-12 sm:mb-16">
          <p className="font-ui text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-[#B88200] mb-4">
            Recognition &amp; Milestones
          </p>
          <h2 className="section-heading">
            <span className="split-line-outer">
              <span className="split-line-inner awards-heading-line">AWARDS</span>
            </span>
          </h2>
        </div>

        <div className="awards-list">
          {AWARDS.map((award) => (
            <div
              key={award.id}
              className="award-row group grid grid-cols-1 md:grid-cols-[76px_minmax(240px,1.05fr)_1.4fr_48px] items-start md:items-center gap-4 md:gap-6 py-7 sm:py-8 px-3 sm:px-5 cursor-default"
            >
              {/* Laurel / Award Emblem */}
              <div className="flex items-center gap-4 md:block">
                <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#F5F5F5] group-hover:bg-white border-2 border-[#131313] shadow-[2px_2px_0px_#131313] flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:rotate-6">
                  <Award size={28} strokeWidth={2} className="text-[#131313]" />
                </div>

                {/* Mobile inline title */}
                <div className="md:hidden">
                  <span className="inline-block font-ui text-xs font-bold tracking-[0.14em] text-[#131313]/65 mb-0.5">
                    {award.year}
                  </span>
                  <h3 className="font-display text-lg font-bold leading-snug text-[#131313]">
                    {award.title}
                  </h3>
                  <p className="award-category font-display text-sm font-semibold text-[#B88200] transition-colors">
                    {award.category}
                  </p>
                </div>
              </div>

              {/* Desktop Title + Year + Category */}
              <div className="hidden md:block">
                <div className="flex items-center gap-2.5 mb-1">
                  <span className="font-ui text-xs font-bold tracking-[0.14em] bg-[#131313] text-[#FFCC00] px-2 py-0.5">
                    {award.year}
                  </span>
                  <span className="award-category font-display text-[17px] font-semibold text-[#B88200] transition-colors">
                    {award.category}
                  </span>
                </div>
                <h3 className="font-display text-xl lg:text-[1.45rem] font-bold tracking-[-0.02em] leading-snug text-[#131313]">
                  {award.title}
                </h3>
              </div>

              {/* Achievement Description */}
              <p className="font-display text-[15px] sm:text-[17px] leading-[1.6] text-[#131313] uppercase md:pr-6">
                {award.description}
              </p>

              {/* Right Orange Diagonal Arrow */}
              <div className="hidden md:flex justify-end">
                <ArrowUpRight
                  size={28}
                  strokeWidth={2.3}
                  className="award-arrow text-[#C99200] group-hover:text-[#131313] transition-all duration-300"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
