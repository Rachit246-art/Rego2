import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, ChevronLeft, ChevronRight, Linkedin, X } from 'lucide-react';
import team1 from '../assets/images/team-1.webp';
import team2 from '../assets/images/team-2.webp';
import team3 from '../assets/images/team-3.webp';
import team4 from '../assets/images/team-4.webp';
import team5 from '../assets/images/team-5.webp';
import team6 from '../assets/images/team-6.webp';
import officeStrategist from '../assets/images/office-strategist.webp';
import officeFilmmaker from '../assets/images/office-filmmaker.webp';
import { CASE_STUDIES, SERVICES, SHOWREEL_MEDIA } from '../assets/assetsConfig';
import {
  gsap,
  EASE_EDITORIAL,
  REVEAL_START,
  prefersReducedMotion,
} from '../animations/gsapConfig';

const LEADERS = [
  {
    id: 'ld-1',
    name: 'Rohan Sharma',
    role: 'Founder & CEO',
    image: team1,
    linkedin: 'https://www.linkedin.com',
    bio: 'Leads Regortz’s strategic direction, client partnerships, and AI-driven growth frameworks across Bengaluru and India.',
    specialties: ['Growth Strategy', 'Brand Architecture', 'Executive Advisory'],
  },
  {
    id: 'ld-2',
    name: 'Ananya Nair',
    role: 'Creative Director · Branding & Social',
    image: team2,
    linkedin: 'https://www.linkedin.com',
    bio: 'Directs visual identity, original content systems, and high-impact campaign storytelling for ambitious D2C and enterprise brands.',
    specialties: ['Creative Direction', 'Brand Identity', 'Social Storytelling'],
  },
  {
    id: 'ld-3',
    name: 'Vikram Mehta',
    role: 'Head of Rego Tech · Web, Apps & CRM',
    image: team3,
    linkedin: 'https://www.linkedin.com',
    bio: 'Architects high-converting landing pages, SaaS products, mobile apps, and closed-loop CRM & sales attribution systems.',
    specialties: ['Web & SaaS', 'CRM Attribution', 'Conversion Engineering'],
  },
];

const CULTURE_GALLERY = [
  {
    id: 'cg-1',
    src: officeStrategist,
    alt: 'Regortz strategist working at the Bengaluru desk',
    label: 'Strategy Desk',
  },
  {
    id: 'cg-2',
    src: SERVICES[2].image,
    alt: 'Regortz studio film production floor',
    label: 'Production Floor',
  },
  {
    id: 'cg-3',
    src: officeFilmmaker,
    alt: 'Regortz filmmaker capturing commercial footage',
    label: 'Gimbal Shoot',
  },
  {
    id: 'cg-4',
    src: SERVICES[1].image,
    alt: 'Regortz web and technology studio desk',
    label: 'Rego Tech Lab',
  },
  {
    id: 'cg-5',
    src: SHOWREEL_MEDIA.posterSrc,
    alt: 'Regortz cinema camera setup',
    label: 'Camera Suite',
  },
  {
    id: 'cg-6',
    src: CASE_STUDIES[3].image,
    alt: 'Regortz creative culture in Bengaluru',
    label: 'Bengaluru Studio',
  },
];

const TEAM_MEMBERS = [
  { id: 'tm-1', name: 'Rohan Sharma', role: 'Founder & CEO', image: team1 },
  { id: 'tm-2', name: 'Ananya Nair', role: 'Creative Director', image: team2 },
  { id: 'tm-3', name: 'Vikram Mehta', role: 'Head of Rego Tech', image: team3 },
  { id: 'tm-4', name: 'Arjun Rao', role: 'Growth & Ads Director', image: team4 },
  { id: 'tm-6', name: 'Kabir Verma', role: 'Film & CGI Lead', image: team6 },
  { id: 'tm-5', name: 'Priya Menon', role: 'Head of Rego Social', image: team5 },
];

export default function TeamPage({ onNavigate }) {
  const pageRef = useRef(null);
  const [selectedLeader, setSelectedLeader] = useState(null);
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const [startIdx, setStartIdx] = useState(0);

  const visibleCount = 5;
  const totalMembers = TEAM_MEMBERS.length;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (prefersReducedMotion()) return;

      gsap.fromTo(
        '.tp-hero-item',
        { y: 18, opacity: 0.2 },
        { y: 0, opacity: 1, duration: 0.48, stagger: 0.06, ease: EASE_EDITORIAL }
      );

      gsap.fromTo(
        '.tp-leader-card',
        { y: 20, opacity: 0.2 },
        {
          y: 0,
          opacity: 1,
          duration: 0.42,
          stagger: 0.05,
          ease: EASE_EDITORIAL,
          scrollTrigger: {
            trigger: '.tp-leader-grid',
            start: REVEAL_START,
            once: true,
            fastScrollEnd: true,
          },
        }
      );

      gsap.fromTo(
        '.tp-gallery-tile',
        { y: 16, opacity: 0.2, scale: 0.98 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.4,
          stagger: 0.035,
          ease: EASE_EDITORIAL,
          scrollTrigger: {
            trigger: '.tp-gallery-grid',
            start: REVEAL_START,
            once: true,
            fastScrollEnd: true,
          },
        }
      );

      gsap.fromTo(
        '.tp-carousel-card',
        { y: 16, opacity: 0.2 },
        {
          y: 0,
          opacity: 1,
          duration: 0.38,
          stagger: 0.03,
          ease: EASE_EDITORIAL,
          scrollTrigger: {
            trigger: '.tp-carousel-row',
            start: REVEAL_START,
            once: true,
            fastScrollEnd: true,
          },
        }
      );
    }, pageRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const locked = Boolean(selectedLeader || selectedPhoto);
    document.body.style.overflow = locked ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [selectedLeader, selectedPhoto]);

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

  return (
    <div
      ref={pageRef}
      className="bg-white text-[#131313]"
      style={{ fontFamily: "'Outfit', 'Satoshi', sans-serif" }}
    >
      {/* 1. HERO BANNER */}
      <section
        aria-label="Our Team Hero"
        className="relative overflow-hidden pt-[124px] pb-16 sm:pt-[148px] sm:pb-22 md:pt-[160px] md:pb-24 text-center"
        style={{
          background: 'linear-gradient(125deg, #050506 0%, #171206 52%, #291E03 100%)',
        }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              'linear-gradient(to right, #FFCC00 1px, transparent 1px), linear-gradient(to bottom, #FFCC00 1px, transparent 1px)',
            backgroundSize: '56px 56px',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 -top-24 -translate-x-1/2 w-[560px] h-[300px] rounded-full bg-[#FFCC00]/22 blur-[110px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#FFCC00]/0 via-[#FFCC00]/80 to-[#FFCC00]/0"
        />

        <div className="relative z-10 w-full max-w-[900px] mx-auto px-4 sm:px-8">
          <div className="tp-hero-item inline-flex items-center gap-2 text-[11px] sm:text-[12px] font-bold uppercase tracking-[0.22em] text-white/65 mb-4">
            <a
              href="#hero"
              onClick={(e) => {
                e.preventDefault();
                onNavigate?.('#hero');
              }}
              className="hover:text-[#FFCC00] transition-colors"
            >
              Home
            </a>
            <span className="text-[#FFCC00]">/</span>
            <span className="text-[#FFCC00]">Team</span>
          </div>

          <h1 className="tp-hero-item text-[clamp(2.4rem,5.4vw,4.25rem)] font-extrabold tracking-[-0.03em] leading-[1.06] text-white">
            Our <span className="text-[#FFCC00]">Team</span>
          </h1>

          <p className="tp-hero-item mt-4 sm:mt-5 text-[15px] sm:text-[17.5px] font-light leading-[1.68] text-white/78 max-w-2xl mx-auto">
            Strategists, creative directors, filmmakers, and engineers in Bengaluru—united to build
            and execute clear, ROI-driven growth roadmaps for ambitious brands.
          </p>
        </div>
      </section>

      {/* 2. FEATURED LEADERSHIP CARDS (3-Column Grid) */}
      <section className="py-14 sm:py-20 md:py-24 bg-white">
        <div className="w-full max-w-[1160px] mx-auto px-4 sm:px-8 lg:px-10">
          <div className="tp-leader-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8 items-stretch">
            {LEADERS.map((leader) => (
              <article
                key={leader.id}
                className="tp-leader-card group relative flex flex-col bg-white rounded-[20px] border border-[#131313]/12 shadow-[0_14px_38px_rgba(19,19,19,0.06)] hover:shadow-[0_26px_58px_rgba(19,19,19,0.13)] hover:border-[#FFCC00] hover:-translate-y-1.5 transition-all duration-300 overflow-hidden"
              >
                {/* Top-right LinkedIn Badge */}
                <a
                  href={leader.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${leader.name} on LinkedIn`}
                  className="absolute top-3.5 right-3.5 z-20 w-9 h-9 rounded-[9px] bg-[#0A66C2] text-white flex items-center justify-center shadow-md hover:scale-110 transition-transform"
                >
                  <Linkedin size={16} strokeWidth={2.2} />
                </a>

                {/* Vertical 3:4 Portrait */}
                <div className="aspect-[3/3.4] w-full bg-[#EFECE3] overflow-hidden">
                  <img
                    src={leader.image}
                    alt={`${leader.name} — ${leader.role}`}
                    decoding="async"
                    className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                </div>

                {/* Name, Role & View Profile Button */}
                <div className="flex-1 flex flex-col items-center text-center p-6">
                  <h2 className="text-[1.28rem] sm:text-[1.38rem] font-extrabold text-[#131313] leading-snug">
                    {leader.name}
                  </h2>
                  <p className="mt-1.5 text-[13.5px] font-medium text-[#69727D] leading-snug">
                    {leader.role}
                  </p>

                  <div className="mt-auto pt-5 w-full">
                    <button
                      type="button"
                      onClick={() => setSelectedLeader(leader)}
                      className="w-full inline-flex items-center justify-center gap-2 rounded-[10px] bg-[#131313] hover:bg-[#FFCC00] text-[#FFCC00] hover:text-[#131313] px-5 py-3 text-[13px] font-bold uppercase tracking-[0.08em] transition-all duration-200 cursor-pointer"
                    >
                      <span>View Profile</span>
                      <ArrowUpRight size={15} strokeWidth={2.4} />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. "LIFE AT REGORTZ" CULTURE GALLERY (3×2 Grid) */}
      <section className="py-14 sm:py-20 md:py-24 bg-[#F9F8F5] border-y border-[#131313]/8">
        <div className="w-full max-w-[1180px] mx-auto px-4 sm:px-8 lg:px-10">
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#131313]/12 bg-white shadow-sm mb-4">
              <span className="w-2 h-2 rotate-45 bg-[#FFCC00] border border-[#131313]/30" />
              <span className="font-ui text-[11px] font-bold uppercase tracking-[0.22em] text-[#131313]">
                Regortz
              </span>
            </div>

            <h2 className="text-[clamp(1.9rem,3.6vw,2.85rem)] font-extrabold tracking-[-0.025em] leading-[1.12] text-[#131313]">
              Life at <span className="luxury-gold-text">REGORTZ</span>
            </h2>

            <p className="mt-3.5 text-[14.5px] sm:text-[16px] font-light leading-[1.65] text-[#1F2124]/75">
              A collaborative, creative, and people-first culture where great ideas, bold campaigns,
              and real connections come to life.
            </p>
          </div>

          <div className="tp-gallery-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {CULTURE_GALLERY.map((photo) => (
              <figure
                key={photo.id}
                onClick={() => setSelectedPhoto(photo)}
                className="tp-gallery-tile group relative aspect-[4/3] rounded-[18px] overflow-hidden border border-[#131313]/10 bg-[#131313] shadow-[0_14px_34px_rgba(19,19,19,0.08)] hover:shadow-[0_22px_48px_rgba(19,19,19,0.16)] cursor-pointer transition-all duration-300"
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                />
                <figcaption className="absolute bottom-3.5 left-4 text-sm font-bold text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {photo.label}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 4. "MEET THE TEAM" CAROUSEL (5 Visible Desktop / Swipeable Mobile) */}
      <section className="py-14 sm:py-20 md:py-24 bg-white overflow-x-clip">
        <div className="w-full max-w-[1220px] mx-auto px-4 sm:px-8 lg:px-10">
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#131313]/12 bg-[#FFFDF4] mb-4">
              <span className="w-2 h-2 rounded-[2px] bg-[#FFCC00] border border-[#131313]/30" />
              <span className="font-ui text-[11px] font-bold uppercase tracking-[0.22em] text-[#131313]">
                Regortz Team
              </span>
            </div>

            <h2 className="text-[clamp(1.9rem,3.6vw,2.85rem)] font-extrabold tracking-[-0.025em] leading-[1.12] text-[#131313]">
              Meet <span className="luxury-gold-text">The Team</span>
            </h2>

            <p className="mt-3.5 text-[14.5px] sm:text-[16px] font-light leading-[1.65] text-[#1F2124]/75">
              A team of digital marketing specialists, creative thinkers, and growth experts committed
              to driving real business results in Bengaluru and across India.
            </p>
          </div>

          <div className="tp-carousel-row relative">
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

            <div className="flex overflow-x-auto snap-x snap-mandatory gap-3.5 pb-3 -mx-4 px-4 sm:-mx-8 sm:px-8 lg:mx-0 lg:px-0 lg:pb-0 lg:grid lg:grid-cols-5 lg:gap-5 lg:overflow-visible no-scrollbar">
              {orderedMembers.map((member, idx) => (
                <article
                  key={member.id}
                  className={`tp-carousel-card group shrink-0 w-[64vw] min-[420px]:w-[44vw] sm:w-[30vw] lg:w-auto snap-start rounded-[16px] overflow-hidden border border-[#131313]/10 shadow-[0_14px_34px_rgba(19,19,19,0.09)] hover:shadow-[0_24px_52px_rgba(19,19,19,0.18)] hover:-translate-y-1.5 transition-all duration-300 bg-white flex flex-col ${
                    idx >= visibleCount ? 'lg:hidden' : ''
                  }`}
                >
                  <div className="aspect-[3/3.6] w-full overflow-hidden bg-[#EFECE3]">
                    <img
                      src={member.image}
                      alt={`${member.name} — ${member.role}`}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  </div>
                  <div className="bg-[#0B0B0D] px-3.5 py-3 sm:px-4 sm:py-4 text-left mt-auto border-t-2 border-[#FFCC00]/80">
                    <h3 className="text-[14px] sm:text-[16px] font-bold text-white leading-tight truncate">
                      {member.name}
                    </h3>
                    <p className="mt-0.5 sm:mt-1 text-[11px] sm:text-[12px] font-medium text-[#FFCC00] truncate">
                      {member.role}
                    </p>
                  </div>
                </article>
              ))}
            </div>

            <p className="lg:hidden mt-2 text-center text-[11.5px] font-medium tracking-[0.08em] uppercase text-[#69727D]">
              Swipe to meet all {totalMembers} specialists →
            </p>
          </div>
        </div>
      </section>

      {/* Leader Profile Quick-View Modal */}
      <AnimatePresence>
        {selectedLeader && (
          <motion.div
            key="leader-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedLeader(null)}
            className="fixed inset-0 z-[90] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.96 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg max-h-[90svh] overflow-y-auto bg-white rounded-[22px] border border-[#131313]/15 shadow-2xl p-6 sm:p-8 relative"
            >
              <button
                type="button"
                onClick={() => setSelectedLeader(null)}
                aria-label="Close profile"
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#F5F4EE] hover:bg-[#FFCC00] text-[#131313] flex items-center justify-center transition-colors cursor-pointer"
              >
                <X size={18} strokeWidth={2.4} />
              </button>

              <div className="flex items-center gap-4">
                <img
                  src={selectedLeader.image}
                  alt={selectedLeader.name}
                  className="w-20 h-20 rounded-[14px] object-cover object-top border border-[#131313]/12 shrink-0"
                />
                <div>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-[#131313]">
                    {selectedLeader.name}
                  </h3>
                  <p className="text-sm font-semibold text-[#B88200]">{selectedLeader.role}</p>
                </div>
              </div>

              <p className="mt-5 text-[15px] font-light leading-[1.7] text-[#1F2124]/85">
                {selectedLeader.bio}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {selectedLeader.specialties.map((s) => (
                  <span
                    key={s}
                    className="rounded-full bg-[#FFFDF4] border border-[#FFCC00]/70 px-3.5 py-1 text-xs font-bold text-[#131313]"
                  >
                    {s}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    setSelectedLeader(null);
                    onNavigate?.('#contact');
                  }}
                  className="inline-flex items-center gap-2 rounded-full bg-[#FFCC00] hover:bg-[#131313] text-[#131313] hover:text-[#FFCC00] px-6 py-2.5 text-xs font-bold uppercase tracking-[0.1em] transition-colors"
                >
                  Work With Us
                  <ArrowUpRight size={14} strokeWidth={2.4} />
                </a>
                <a
                  href={selectedLeader.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#0A66C2] text-white px-5 py-2.5 text-xs font-bold uppercase tracking-[0.08em] hover:opacity-90 transition-opacity"
                >
                  <Linkedin size={14} strokeWidth={2.2} />
                  LinkedIn
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Gallery Lightbox */}
      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            key="photo-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedPhoto(null)}
            className="fixed inset-0 z-[90] bg-black/88 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl rounded-[18px] overflow-hidden bg-black border border-white/15 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedPhoto(null)}
                aria-label="Close image preview"
                className="absolute top-3.5 right-3.5 z-10 w-10 h-10 rounded-full bg-black/80 border border-white/30 text-white hover:bg-[#FFCC00] hover:text-black flex items-center justify-center transition-colors cursor-pointer"
              >
                <X size={19} strokeWidth={2.4} />
              </button>
              <img
                src={selectedPhoto.src}
                alt={selectedPhoto.alt}
                className="w-full max-h-[82svh] object-contain"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
