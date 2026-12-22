import { useEffect, useRef, useState } from 'react';
import { BadgeCheck, CheckCircle2, ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { gsap, EASE_EDITORIAL, prefersReducedMotion } from '../animations/gsapConfig';

const GOOGLE_REVIEWS_URL =
  'https://search.google.com/local/reviews?placeid=ChIJnQ9PkkAXrjsRY6JiCMG5KVo';

/**
 * Showcase client review entries — replace with verbatim Google Reviews text
 * copied from your Google Business Profile whenever desired.
 */
const REVIEWS = [
  {
    id: 'rv-1',
    name: 'Siddharth Kulkarni',
    initial: 'S',
    avatarBg: '#131313',
    avatarColor: '#FFD200',
    time: '2 months ago',
    text: 'Regortz rebuilt our Google and Meta ads funnel and added proper CRM tracking. We finally know which campaigns bring real qualified enquiries every week.',
  },
  {
    id: 'rv-2',
    name: 'Meera Krishnan',
    initial: 'M',
    avatarBg: '#B88200',
    avatarColor: '#FFFFFF',
    time: '3 months ago',
    text: 'Their REGO SOCIAL team elevated our Instagram with crisp reels and smart brand storytelling. Reach, saves, and inbound DMs have grown consistently.',
  },
  {
    id: 'rv-3',
    name: 'Karthik Deshmukh',
    initial: 'K',
    avatarBg: '#2C3440',
    avatarColor: '#FFFFFF',
    time: '5 months ago',
    text: 'Clear strategy, fast landing pages from REGO TECH, and transparent reporting. Our cost per lead dropped significantly within the first few months.',
  },
  {
    id: 'rv-4',
    name: 'Neha Agarwal',
    initial: 'N',
    avatarBg: '#6B4F00',
    avatarColor: '#FFFFFF',
    time: '6 months ago',
    text: 'Professional, responsive, and genuinely focused on ROI. From branding and design to video shoots, they handle our entire digital presence seamlessly.',
  },
  {
    id: 'rv-5',
    name: 'Rahul Hegde',
    initial: 'R',
    avatarBg: '#1B1F26',
    avatarColor: '#FFD200',
    time: '8 months ago',
    text: 'From our new website to WhatsApp automation and local ads, Regortz gave our clinic a modern presence that brings steady patient enquiries.',
  },
  {
    id: 'rv-6',
    name: 'Divya Shetty',
    initial: 'D',
    avatarBg: '#9A6C00',
    avatarColor: '#FFFFFF',
    time: '1 year ago',
    text: 'Our go-to digital marketing agency in Bengaluru. Creative ad visuals, honest weekly insights, and reliable execution across every platform.',
  },
];

function GoogleMiniG() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" className="shrink-0">
      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
    </svg>
  );
}

export default function Testimonials() {
  const sectionRef = useRef(null);
  const [startIdx, setStartIdx] = useState(0);

  const visibleCount = 4;
  const maxStart = Math.max(0, REVIEWS.length - visibleCount);

  const handlePrev = () => {
    setStartIdx((prev) => (prev <= 0 ? maxStart : prev - 1));
  };

  const handleNext = () => {
    setStartIdx((prev) => (prev >= maxStart ? 0 : prev + 1));
  };

  const visibleReviews = REVIEWS.slice(startIdx, startIdx + visibleCount);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (prefersReducedMotion()) return;

      gsap.fromTo(
        '.rev-header-item',
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.72,
          stagger: 0.08,
          ease: EASE_EDITORIAL,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 84%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.rev-card',
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.07,
          ease: EASE_EDITORIAL,
          scrollTrigger: {
            trigger: '.rev-carousel-row',
            start: 'top 86%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="testimonials"
      ref={sectionRef}
      aria-label="Client Testimonials and Google Reviews"
      className="relative bg-white py-20 sm:py-24 md:py-28 overflow-x-clip"
      style={{ fontFamily: "'Outfit', 'Satoshi', sans-serif" }}
    >
      <div className="w-full max-w-[1220px] mx-auto px-5 sm:px-8 lg:px-10">
        {/* Centered Header matching reference */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
          <div className="rev-header-item inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-[#131313]/12 bg-[#FFFDF4] shadow-[0_2px_10px_rgba(19,19,19,0.04)] mb-4">
            <span className="w-2 h-2 rounded-[2px] bg-[#FFD200] border border-[#131313]/40 inline-block" />
            <span className="font-ui text-[11px] font-bold uppercase tracking-[0.22em] text-[#131313]">
              Testimonials
            </span>
          </div>

          <h2 className="rev-header-item text-[clamp(1.95rem,3.4vw,2.75rem)] font-extrabold tracking-[-0.025em] leading-[1.15] text-[#131313]">
            What Our <span className="luxury-gold-text">Clients Say</span> About Regortz
          </h2>

          <p className="rev-header-item mt-3.5 text-[14.5px] sm:text-[16px] font-light leading-[1.65] text-[#1F2124]/75 max-w-xl mx-auto">
            Hear from businesses that chose Regortz for digital marketing, websites, and social
            media services in Bengaluru.
          </p>
        </div>

        {/* Google Rating Summary Bar matching reference */}
        <div className="rev-header-item bg-white rounded-[14px] border border-[#131313]/10 shadow-[0_8px_28px_rgba(19,19,19,0.05)] px-5 sm:px-7 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-ui text-[22px] font-semibold tracking-[-0.03em] leading-none">
              <span className="text-[#4285F4]">G</span>
              <span className="text-[#EA4335]">o</span>
              <span className="text-[#FBBC05]">o</span>
              <span className="text-[#4285F4]">g</span>
              <span className="text-[#34A853]">l</span>
              <span className="text-[#EA4335]">e</span>
            </span>

            <span className="text-[15px] font-bold text-[#131313]">Excellent</span>

            <div className="flex items-center gap-0.5" aria-label="5 out of 5 stars">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={17} fill="#FFD200" color="#C99200" strokeWidth={1.3} />
              ))}
            </div>

            <span className="text-[14px] font-semibold text-[#131313]">
              5.0 <span className="text-[#131313]/30 mx-1">|</span> 450+ reviews
            </span>
          </div>

          <a
            href={GOOGLE_REVIEWS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-[8px] border border-[#131313]/25 bg-white hover:bg-[#131313] text-[#131313] hover:text-[#FFD200] px-5 py-2 text-[13px] font-bold transition-all duration-200 self-start sm:self-center whitespace-nowrap"
          >
            Write a review
          </a>
        </div>

        {/* 4-Card Reviews Carousel with Edge Prev/Next Arrows */}
        <div className="rev-carousel-row relative">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous reviews"
            className="hidden md:flex absolute -left-5 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-white hover:bg-[#131313] text-[#131313] hover:text-[#FFD200] border border-[#131313]/15 shadow-[0_6px_18px_rgba(0,0,0,0.12)] items-center justify-center transition-all duration-200 cursor-pointer"
          >
            <ChevronLeft size={18} strokeWidth={2.4} />
          </button>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next reviews"
            className="hidden md:flex absolute -right-5 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-white hover:bg-[#131313] text-[#131313] hover:text-[#FFD200] border border-[#131313]/15 shadow-[0_6px_18px_rgba(0,0,0,0.12)] items-center justify-center transition-all duration-200 cursor-pointer"
          >
            <ChevronRight size={18} strokeWidth={2.4} />
          </button>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
            {visibleReviews.map((review) => (
              <article
                key={review.id}
                className="rev-card h-full flex flex-col bg-white rounded-[16px] border border-[#131313]/10 p-5 sm:p-6 shadow-[0_10px_28px_rgba(19,19,19,0.05)] hover:shadow-[0_18px_42px_rgba(19,19,19,0.1)] hover:border-[#FFD200] hover:-translate-y-1 transition-all duration-300"
              >
                {/* Header: Avatar + Name + Timestamp + Google G */}
                <div className="flex items-start justify-between gap-2.5">
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className="w-10 h-10 rounded-full shrink-0 flex items-center justify-center font-bold text-[15px]"
                      style={{
                        backgroundColor: review.avatarBg,
                        color: review.avatarColor,
                      }}
                    >
                      {review.initial}
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-[14px] font-bold text-[#131313] truncate">
                        {review.name}
                      </h3>
                      <p className="text-[11.5px] text-[#69727D]">{review.time}</p>
                    </div>
                  </div>
                  <GoogleMiniG />
                </div>

                {/* Star Row + Verified Badge */}
                <div className="mt-3.5 flex items-center gap-1">
                  <div className="flex items-center gap-0.5" aria-label="5 out of 5 stars">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} size={14} fill="#FFD200" color="#C99200" strokeWidth={1.3} />
                    ))}
                  </div>
                  <BadgeCheck size={15} className="text-[#4285F4] ml-0.5" aria-hidden="true" />
                </div>

                {/* Review Body */}
                <p className="mt-3 text-[13.5px] sm:text-[14px] font-light leading-[1.62] text-[#1F2124]/85 flex-1">
                  {review.text}
                </p>
              </article>
            ))}
          </div>
        </div>

        {/* Bottom-Right Verified Pill matching reference */}
        <div className="mt-5 flex justify-end">
          <a
            href={GOOGLE_REVIEWS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-[6px] bg-[#FFF8DC] border border-[#FFD200]/65 px-3 py-1.5 text-[11.5px] font-bold text-[#131313] hover:bg-[#FFD200] transition-colors"
          >
            <span>Verified on Google</span>
            <CheckCircle2 size={13} strokeWidth={2.5} className="text-[#131313]" />
          </a>
        </div>
      </div>
    </section>
  );
}
