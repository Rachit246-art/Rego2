import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star } from 'lucide-react';
import { HERO_MEDIA } from '../assets/assetsConfig';

const GOOGLE_REVIEWS_URL =
  'https://search.google.com/local/reviews?placeid=ChIJnQ9PkkAXrjsRY6JiCMG5KVo';
const WHATSAPP_URL = 'https://wa.me/917411909493';

function ArrowIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M 14 5.3417969 C 13.744125 5.3417969 13.487969 5.4412187 13.292969 5.6367188 L 13.207031 5.7226562 C 12.816031 6.1136563 12.816031 6.7467188 13.207031 7.1367188 L 17.070312 11 L 4 11 C 3.448 11 3 11.448 3 12 C 3 12.552 3.448 13 4 13 L 17.070312 13 L 13.207031 16.863281 C 12.816031 17.254281 12.816031 17.887344 13.207031 18.277344 L 13.292969 18.363281 C 13.683969 18.754281 14.317031 18.754281 14.707031 18.363281 L 20.363281 12.707031 C 20.754281 12.316031 20.754281 11.682969 20.363281 11.292969 L 14.707031 5.6367188 C 14.511531 5.4412187 14.255875 5.3417969 14 5.3417969 z" />
    </svg>
  );
}

function GoogleMark() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" aria-hidden="true" className="shrink-0">
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      />
    </svg>
  );
}

function WhatsAppMark() {
  return (
    <svg width="30" height="30" viewBox="0 0 24 24" fill="#FFFFFF" aria-hidden="true">
      <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.46 0 .09 5.37.09 11.97c0 2.11.55 4.17 1.6 5.99L0 24l6.21-1.63a11.92 11.92 0 0 0 5.85 1.5h.01c6.59 0 11.96-5.37 11.96-11.97 0-3.2-1.25-6.2-3.51-8.42ZM12.06 21.85h-.01a9.9 9.9 0 0 1-5.05-1.38l-.36-.22-3.68.97.98-3.59-.24-.37a9.88 9.88 0 0 1-1.52-5.29c0-5.46 4.44-9.9 9.9-9.9 2.64 0 5.13 1.03 7 2.9a9.84 9.84 0 0 1 2.9 7c-.01 5.45-4.45 9.88-9.92 9.88Zm5.43-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.47-1.75-1.64-2.05-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.21 5.08 4.5.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35Z" />
    </svg>
  );
}

function Dodecahedron({ positionClass }) {
  return (
    <div className={`mil-animation ${positionClass}`} aria-hidden="true">
      <div className="mil-dodecahedron">
        {Array.from({ length: 12 }).map((_, i) => (
          <div key={i} className="mil-pentagon">
            {Array.from({ length: 5 }).map((__, j) => (
              <div key={j} />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

const SLIDE_INTERVAL_MS = 3000;

// Client will provide separate desktop & mobile videos for slides 2 and 3 later.
const HERO_SLIDES = [
  {
    id: 'slide-growth',
    line1Thin: "Bengaluru's Best ",
    line1Bold: 'AI-Driven',
    line2Bold: 'Digital Marketing',
    line2Thin: ' Company.',
    desc: "At Regortz, we don't just market brands, we create success stories. Our AI-powered digital marketing solutions help businesses scale rapidly by delivering high-quality leads, brand recognition, and online dominance.",
    primaryLabel: 'What we do',
    primaryHref: '#services',
    secondaryLabel: 'View works',
    secondaryHref: '#case-studies',
    desktopVideoSrc: HERO_MEDIA.slides[0].desktopVideoSrc,
    mobileVideoSrc: HERO_MEDIA.slides[0].mobileVideoSrc,
  },
  {
    id: 'slide-tech',
    theme: 'light',
    line1Thin: 'High-Converting ',
    line1Bold: 'Websites',
    line2Bold: '& Scalable',
    line2Thin: ' Tech Systems.',
    desc: 'From lightning-fast landing pages and e-commerce storefronts to custom CRMs and SaaS products, REGO TECH engineers digital platforms built for speed, conversion, and measurable growth.',
    primaryLabel: 'Explore Rego Tech',
    primaryHref: '#/services/rego-tech',
    secondaryLabel: 'See portfolio',
    secondaryHref: '#/portfolio',
    desktopVideoSrc: HERO_MEDIA.slides[1].desktopVideoSrc,
    mobileVideoSrc: HERO_MEDIA.slides[1].mobileVideoSrc,
  },
  {
    id: 'slide-social',
    line1Thin: 'Scroll-Stopping ',
    line1Bold: 'CGI Ads',
    line2Bold: '& Creative',
    line2Thin: ' Storytelling.',
    desc: 'REGO SOCIAL pairs bold brand identity with original content creation, CGI product films, and AI-assisted video production designed to command attention across every feed.',
    primaryLabel: 'Explore Rego Social',
    primaryHref: '#/services/rego-social',
    secondaryLabel: 'Case studies',
    secondaryHref: '#/case-studies',
    desktopVideoSrc: HERO_MEDIA.slides[2].desktopVideoSrc,
    mobileVideoSrc: HERO_MEDIA.slides[2].mobileVideoSrc,
  },
];

export default function Hero({ ready, onNavigate }) {
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(max-width: 768px)').matches : false
  );
  const [activeSlide, setActiveSlide] = useState(0);
  const videoRefs = useRef([]);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 768px)');
    const handleChange = (e) => setIsMobile(e.matches);
    mq.addEventListener('change', handleChange);
    return () => mq.removeEventListener('change', handleChange);
  }, []);

  useEffect(() => {
    if (!ready) return undefined;
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, SLIDE_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [activeSlide, ready]);

  const handleLink = (e, href) => {
    e.preventDefault();
    onNavigate?.(href);
  };

  const slide = HERO_SLIDES[activeSlide];
  const isLightSlide = slide.theme === 'light';

  // Ensure silent inline autoplay works reliably on iOS Safari for all stacked hero videos
  useEffect(() => {
    const videos = videoRefs.current.filter(Boolean);
    if (!videos.length) return undefined;

    videos.forEach((video) => {
      video.muted = true;
      video.defaultMuted = true;
      video.playsInline = true;
      video.setAttribute('muted', '');
      video.setAttribute('playsinline', '');
      video.setAttribute('webkit-playsinline', 'true');
    });

    const tryPlayAll = () => {
      videos.forEach((video) => {
        if (video.paused) {
          const p = video.play();
          if (p && typeof p.catch === 'function') p.catch(() => {});
        }
      });
    };

    tryPlayAll();
    videos.forEach((video) => {
      video.addEventListener('loadeddata', tryPlayAll);
      video.addEventListener('canplay', tryPlayAll);
    });
    window.addEventListener('touchstart', tryPlayAll, { once: true, passive: true });
    document.addEventListener('visibilitychange', tryPlayAll);

    return () => {
      videos.forEach((video) => {
        video.removeEventListener('loadeddata', tryPlayAll);
        video.removeEventListener('canplay', tryPlayAll);
      });
      window.removeEventListener('touchstart', tryPlayAll);
      document.removeEventListener('visibilitychange', tryPlayAll);
    };
  }, [activeSlide, isMobile]);

  return (
    <>
      <section id="hero" className={`mil-banner ${isLightSlide ? 'is-light-slide' : ''}`}>
        {/* Stacked Background Videos — crossfade smoothly with zero black flash */}
        {HERO_SLIDES.map((s, idx) => {
          const isCurrent = idx === activeSlide;
          const src = isMobile ? s.mobileVideoSrc : s.desktopVideoSrc;
          return (
            <video
              key={`${s.id}-${isMobile ? 'mobile' : 'desktop'}`}
              ref={(el) => {
                videoRefs.current[idx] = el;
              }}
              className={`mil-banner-video pointer-events-none ${isCurrent ? 'is-active' : ''}`}
              src={src}
              autoPlay
              muted
              loop
              playsInline
              webkit-playsinline="true"
              controls={false}
              disableRemotePlayback
              disablePictureInPicture
              tabIndex={-1}
              preload="auto"
              aria-hidden={!isCurrent}
              aria-label={`Regortz hero background video - slide ${idx + 1}`}
            />
          );
        })}

        {/* Readability Scrim */}
        <div className="mil-banner-scrim" aria-hidden="true" />

        {/* 3D Rotating Wireframe Dodecahedrons (> 1400px) */}
        <div className="mil-animation-frame" aria-hidden="true">
          <Dodecahedron positionClass="mil-position-2" />
          <Dodecahedron positionClass="mil-position-3" />
        </div>

        {/* Center-Left Foreground Content */}
        <div className="mil-banner-inner">
          <div className={`mil-banner-content ${ready ? '' : 'is-waiting'}`}>
            <AnimatePresence mode="wait">
              <motion.div
                key={slide.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                <a
                  href="#contact"
                  onClick={(e) => handleLink(e, '#contact')}
                  style={{ textDecoration: 'none', color: 'inherit' }}
                >
                  <h1 className="mil-banner-heading">
                    <span className="mil-heading-line">
                      <span className="mil-thin">{slide.line1Thin}</span>
                      <strong>{slide.line1Bold}</strong>
                    </span>{' '}
                    <span className="mil-heading-line">
                      <strong>{slide.line2Bold}</strong>
                      <span className="mil-thin">{slide.line2Thin}</span>
                    </span>
                  </h1>
                </a>

                <p className="mil-banner-desc">{slide.desc}</p>

                <div className="mil-banner-actions">
                  <a
                    href={slide.primaryHref}
                    onClick={(e) => handleLink(e, slide.primaryHref)}
                    className="mil-button"
                  >
                    <span>{slide.primaryLabel}</span>
                    <ArrowIcon />
                  </a>

                  <a
                    href={slide.secondaryHref}
                    onClick={(e) => handleLink(e, slide.secondaryHref)}
                    className="mil-link"
                  >
                    <span>{slide.secondaryLabel}</span>
                    <ArrowIcon />
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Auto-Slide Indicators */}
            <div
              className="mt-5 md:mt-8 flex items-center justify-center md:justify-start gap-2.5"
              role="tablist"
              aria-label="Hero slides"
            >
              {HERO_SLIDES.map((s, idx) => {
                const isActive = idx === activeSlide;
                return (
                  <button
                    key={s.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Go to slide ${idx + 1}`}
                    onClick={() => setActiveSlide(idx)}
                    className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                      isActive
                        ? 'w-10 bg-[#FFCC00]'
                        : isLightSlide
                          ? 'w-2.5 bg-[#131313]/20 hover:bg-[#131313]/50'
                          : 'w-2.5 bg-white/40 hover:bg-white/75'
                    }`}
                  />
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
