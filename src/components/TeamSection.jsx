import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Linkedin } from 'lucide-react';
import team1 from '../assets/images/team-1.webp';
import team2 from '../assets/images/team-2.webp';
import team3 from '../assets/images/team-3.webp';
import team4 from '../assets/images/team-4.webp';
import team5 from '../assets/images/team-5.webp';
import team6 from '../assets/images/team-6.webp';
import officeStrategist from '../assets/images/office-strategist.webp';
import officeFilmmaker from '../assets/images/office-filmmaker.webp';
import { CASE_STUDIES, SERVICES, SHOWREEL_MEDIA } from '../assets/assetsConfig';
import { gsap, EASE_EDITORIAL, REVEAL_START, prefersReducedMotion } from '../animations/gsapConfig';

const TEAM_MEMBERS = [
  { id: 'tm-1', name: 'Rohan Sharma', role: 'Founder & CEO', image: team1, linkedin: 'https://www.linkedin.com' },
  { id: 'tm-2', name: 'Ananya Nair', role: 'Creative Director', image: team2, linkedin: 'https://www.linkedin.com' },
  { id: 'tm-3', name: 'Vikram Mehta', role: 'Head of Rego Tech', image: team3, linkedin: 'https://www.linkedin.com' },
  { id: 'tm-4', name: 'Arjun Rao', role: 'Growth & Ads Director', image: team4, linkedin: 'https://www.linkedin.com' },
  { id: 'tm-6', name: 'Kabir Verma', role: 'Film & CGI Lead', image: team6, linkedin: 'https://www.linkedin.com' },
  { id: 'tm-5', name: 'Priya Menon', role: 'Head of Rego Social', image: team5, linkedin: 'https://www.linkedin.com' },
];

const OFFICE_SHOTS_TOP = [
  {
    src: officeStrategist,
    alt: 'Regortz strategist at the Bengaluru desk',
    span: 'col-span-1 md:col-span-3',
    rotate: 'md:-rotate-[1.6deg]',
    label: 'Strategy Desk',
  },
  {
    src: SERVICES[2].image,
    alt: 'Regortz film production set in studio',
    span: 'col-span-2 md:col-span-6 order-first md:order-none',
    rotate: 'md:rotate-[0.6deg]',
    label: 'Production Floor',
  },
  {
    src: officeFilmmaker,
    alt: 'Regortz filmmaker operating camera gimbal',
    span: 'col-span-1 md:col-span-3',
    rotate: 'md:rotate-[1.8deg]',
    label: 'Gimbal Shoot',
  },
];

const OFFICE_SHOTS_BOTTOM = [
  {
    src: SERVICES[1].image,
    alt: 'Regortz technology and web studio desk',
    span: 'col-span-1 md:col-span-4',
    rotate: 'md:rotate-[1.4deg]',
    label: 'Rego Tech Lab',
  },
  {
    src: SHOWREEL_MEDIA.posterSrc,
    alt: 'Regortz cinema camera production setup',
    span: 'col-span-1 md:col-span-3',
    rotate: 'md:-rotate-[1.8deg]',
    label: 'Camera Suite',
  },
  {
    src: CASE_STUDIES[3].image,
    alt: 'Regortz creative culture in Bengaluru',
    span: 'col-span-2 md:col-span-5',
    rotate: 'md:-rotate-[0.9deg]',
    label: 'Bengaluru Studio',
  },
];

export default function TeamSection({ onNavigate }) {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const pausedRef = useRef(false);
  const [startIdx, setStartIdx] = useState(0);

  const visibleCount = 5;
  const totalMembers = TEAM_MEMBERS.length;

  const handlePrev = () => {
    setStartIdx((prev) => (prev - 1 + totalMembers) % totalMembers);
  };

  const handleNext = () => {
    setStartIdx((prev) => (prev + 1) % totalMembers);
  };

  const orderedMembers = [
    ...TEAM_MEMBERS.slice(startIdx),
    ...TEAM_MEMBERS.slice(0, startIdx),
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (prefersReducedMotion()) return;

      gsap.fromTo(
        '.team-header-item',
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

      gsap.fromTo(
        '.team-card',
        { y: 16, opacity: 0.2 },
        {
          y: 0,
          opacity: 1,
          duration: 0.36,
          stagger: 0.03,
          ease: EASE_EDITORIAL,
          scrollTrigger: {
            trigger: '.team-carousel-row',
            start: REVEAL_START,
            once: true,
            fastScrollEnd: true,
          },
        }
      );

      gsap.fromTo(
        '.inside-tile',
        { y: 16, opacity: 0.2, scale: 0.98 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.38,
          stagger: 0.03,
          ease: EASE_EDITORIAL,
          scrollTrigger: {
            trigger: '.inside-collage',
            start: REVEAL_START,
            once: true,
            fastScrollEnd: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Auto-slide every 3s on both mobile/tablet and desktop
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 1023px)');
    const track = trackRef.current;

    const timer = window.setInterval(() => {
      if (pausedRef.current) return;
      if (mq.matches && track) {
        const card = track.querySelector('.team-card');
        const step = card ? card.offsetWidth + 16 : track.clientWidth;
        const maxScroll = track.scrollWidth - track.clientWidth;
        if (track.scrollLeft >= maxScroll - 8) {
          track.scrollTo({ left: 0, behavior: 'smooth' });
        } else {
          track.scrollBy({ left: step, behavior: 'smooth' });
        }
      } else {
        setStartIdx((prev) => (prev + 1) % totalMembers);
      }
    }, 3000);

    return () => window.clearInterval(timer);
  }, [totalMembers]);

  return (
    <section
      id="team"
      ref={sectionRef}
      aria-label="Meet the Team and Inside Regortz"
      className="relative bg-[#F7F5F0] py-14 sm:py-24 md:py-28 overflow-x-clip"
      style={{ fontFamily: "'Outfit', 'Satoshi', sans-serif" }}
    >
      <div className="w-full max-w-[1220px] mx-auto px-4 sm:px-8 lg:px-10">
        {/* Part 1: Meet the Team */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14">
          <div className="team-header-item inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-[#131313]/12 bg-[#FFFDF4] shadow-[0_2px_10px_rgba(19,19,19,0.04)] mb-4">
            <span className="w-2 h-2 rounded-[2px] bg-[#FFCC00] border border-[#131313]/40 inline-block" />
            <span className="font-ui text-[11px] font-bold uppercase tracking-[0.22em] text-[#131313]">
              Regortz Team
            </span>
          </div>

          <h2 className="team-header-item text-[clamp(1.85rem,3.6vw,2.9rem)] font-extrabold tracking-[-0.025em] leading-[1.12] text-[#131313]">
            Meet <span className="luxury-gold-text">the Team</span>
          </h2>

          <p className="team-header-item mt-3 sm:mt-3.5 text-[14px] sm:text-[16px] font-light leading-[1.65] text-[#1F2124]/75 max-w-xl mx-auto">
            A team of digital marketing specialists, creative thinkers, and growth experts committed
            to driving real business results in Bengaluru and across India.
          </p>
        </div>

        {/* 5-Card Desktop Arrow Carousel / All-6 Swipeable Scroll-Snap Strip on Mobile & Tablet */}
        <div className="team-carousel-row relative">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous team members"
            className="hidden lg:flex absolute -left-5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-[#131313] hover:bg-[#FFCC00] text-[#FFCC00] hover:text-[#131313] border-2 border-white shadow-[0_8px_20px_rgba(0,0,0,0.22)] items-center justify-center transition-all duration-200 hover:scale-110 cursor-pointer"
          >
            <ChevronLeft size={20} strokeWidth={2.4} />
          </button>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next team members"
            className="hidden lg:flex absolute -right-5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-[#131313] hover:bg-[#FFCC00] text-[#FFCC00] hover:text-[#131313] border-2 border-white shadow-[0_8px_20px_rgba(0,0,0,0.22)] items-center justify-center transition-all duration-200 hover:scale-110 cursor-pointer"
          >
            <ChevronRight size={20} strokeWidth={2.4} />
          </button>

          <div
            ref={trackRef}
            onMouseEnter={() => { pausedRef.current = true; }}
            onMouseLeave={() => { pausedRef.current = false; }}
            onTouchStart={() => { pausedRef.current = true; }}
            onTouchEnd={() => { window.setTimeout(() => { pausedRef.current = false; }, 4000); }}
            className="flex overflow-x-auto snap-x snap-mandatory gap-4 pb-3 px-4 sm:px-8 lg:mx-0 lg:px-0 lg:pb-0 lg:grid lg:grid-cols-5 lg:gap-5 lg:overflow-visible no-scrollbar"
          >
            {orderedMembers.map((member, idx) => (
              <article
                key={member.id}
                className={`team-card group shrink-0 w-full max-w-[300px] sm:max-w-[320px] mx-auto lg:max-w-none lg:mx-0 snap-center rounded-[16px] overflow-hidden border border-[#131313]/10 shadow-[0_14px_34px_rgba(19,19,19,0.09)] hover:shadow-[0_24px_52px_rgba(19,19,19,0.18)] hover:-translate-y-1.5 transition-all duration-300 bg-white flex flex-col ${
                  idx >= visibleCount ? 'lg:hidden' : ''
                }`}
              >
                <div className="aspect-[3/3.6] w-full overflow-hidden bg-[#EFECE3]">
                  <img
                    src={member.image}
                    alt={`${member.name} — ${member.role}`}
                    decoding="async"
                    className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                </div>

                {/* Sleek Pure-Black Name, Gold Role & LinkedIn Bar */}
                <div className="bg-[#0B0B0D] px-3.5 py-3 sm:px-4 sm:py-4 flex items-center justify-between gap-2.5 mt-auto border-t-2 border-[#FFCC00]/80">
                  <div className="min-w-0 text-left">
                    <h3 className="text-[14px] sm:text-[16px] font-bold text-white leading-tight truncate">
                      {member.name}
                    </h3>
                    <p className="mt-0.5 sm:mt-1 text-[11px] sm:text-[12px] font-medium text-[#FFCC00] truncate">
                      {member.role}
                    </p>
                  </div>
                  <a
                    href={member.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${member.name} on LinkedIn`}
                    className="w-8 h-8 rounded-[8px] bg-[#0A66C2] hover:bg-[#FFCC00] text-white hover:text-[#131313] flex items-center justify-center shrink-0 transition-colors duration-200"
                  >
                    <Linkedin size={15} strokeWidth={2.2} />
                  </a>
                </div>
              </article>
            ))}
          </div>

          <p className="lg:hidden mt-3 text-center text-[13px] font-extrabold tracking-[0.08em] uppercase text-[#131313]">
            Swipe to see other team members &rarr;
          </p>
        </div>

        {/* Part 2: Inside Regortz — Exact Equal-Height Tilted Collage Rows */}
        <div className="mt-14 sm:mt-24">
          <div className="text-center max-w-2xl mx-auto mb-9 sm:mb-14">
            <h2 className="text-[clamp(1.75rem,3.4vw,2.75rem)] font-extrabold tracking-[-0.025em] leading-[1.12] text-[#131313]">
              Inside <span className="luxury-gold-text">Regortz</span>
            </h2>

            <p className="mt-3 text-[14px] sm:text-[15.5px] font-light text-[#1F2124]/75">
              A look inside our Bengaluru office and the people behind our client campaigns.{' '}
              <a
                href="#/team"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate?.('#/team');
                }}
                className="font-semibold text-[#B88200] hover:text-[#131313] underline underline-offset-4 transition-colors"
              >
                Meet our full team.
              </a>
            </p>
          </div>

          <div className="inside-collage space-y-3 sm:space-y-6 max-w-[1060px] mx-auto">
            {/* Top Tilted Row — identical height across all 3 cards */}
            <div className="grid grid-cols-2 md:grid-cols-12 gap-3 sm:gap-6 items-stretch">
              {OFFICE_SHOTS_TOP.map((shot) => (
                <figure
                  key={shot.label}
                  className={`inside-tile ${shot.span} ${shot.rotate} hover:rotate-0 hover:scale-[1.03] hover:z-10 relative transition-all duration-300 rounded-[14px] sm:rounded-[20px] bg-white p-1 sm:p-1.5 border border-[#131313]/10 shadow-[0_12px_30px_rgba(19,19,19,0.1)] sm:shadow-[0_16px_40px_rgba(19,19,19,0.12)] overflow-hidden group`}
                >
                  <div className="h-[150px] min-[420px]:h-[175px] sm:h-[225px] lg:h-[240px] w-full rounded-[10px] sm:rounded-[15px] overflow-hidden bg-[#131313]">
                    <img
                      src={shot.src}
                      alt={shot.alt}
                      decoding="async"
                      className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                </figure>
              ))}
            </div>

            {/* Bottom Tilted Row — identical height across all 3 cards */}
            <div className="grid grid-cols-2 md:grid-cols-12 gap-3 sm:gap-6 items-stretch">
              {OFFICE_SHOTS_BOTTOM.map((shot) => (
                <figure
                  key={shot.label}
                  className={`inside-tile ${shot.span} ${shot.rotate} hover:rotate-0 hover:scale-[1.03] hover:z-10 relative transition-all duration-300 rounded-[14px] sm:rounded-[20px] bg-white p-1 sm:p-1.5 border border-[#131313]/10 shadow-[0_12px_30px_rgba(19,19,19,0.1)] sm:shadow-[0_16px_40px_rgba(19,19,19,0.12)] overflow-hidden group`}
                >
                  <div className="h-[145px] min-[420px]:h-[170px] sm:h-[215px] lg:h-[228px] w-full rounded-[10px] sm:rounded-[15px] overflow-hidden bg-[#131313]">
                    <img
                      src={shot.src}
                      alt={shot.alt}
                      decoding="async"
                      className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
