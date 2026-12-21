import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { HERO_MEDIA } from '../assets/assetsConfig';
import { gsap, EASE_EDITORIAL, EASE_SMOOTH, prefersReducedMotion } from '../animations/gsapConfig';

const HEADLINE_LINES = [
  'Where brands get popular,',
  'campaigns get viral,',
  'and growth gets real.',
];

export default function Hero({ ready, onNavigate }) {
  const sectionRef = useRef(null);
  const videoRef = useRef(null);
  const videoWrapRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);

  useEffect(() => {
    if (!ready) return;

    const ctx = gsap.context(() => {
      const lines = sectionRef.current.querySelectorAll('.hero-split-line');
      const sub = sectionRef.current.querySelector('.hero-subcopy');
      const ctas = sectionRef.current.querySelectorAll('.hero-cta');
      const videoFrame = videoWrapRef.current;
      const videoEl = videoRef.current;

      if (prefersReducedMotion()) {
        gsap.set([lines, sub, ctas], { y: 0, yPercent: 0, opacity: 1 });
        if (videoFrame) gsap.set(videoFrame, { clipPath: 'inset(0% 0% 0% 0%)' });
        return;
      }

      const tl = gsap.timeline({ defaults: { ease: EASE_EDITORIAL } });

      tl.fromTo(
        lines,
        { yPercent: 112, opacity: 0.01 },
        { yPercent: 0, opacity: 1, duration: 0.92, stagger: 0.09 },
        0.05
      )
        .fromTo(
          sub,
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.72, ease: EASE_SMOOTH },
          0.36
        )
        .fromTo(
          ctas,
          { x: -24, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.65, stagger: 0.1, ease: EASE_SMOOTH },
          0.48
        )
        .fromTo(
          videoFrame,
          { clipPath: 'inset(100% 0% 0% 0%)' },
          { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.05, ease: EASE_EDITORIAL },
          0.25
        );

      if (videoEl) {
        tl.fromTo(
          videoEl,
          { scale: 1.12 },
          { scale: 1, duration: 1.25, ease: EASE_SMOOTH },
          0.25
        );

        gsap.to(videoEl, {
          scale: 1.07,
          yPercent: 4,
          ease: 'none',
          scrollTrigger: {
            trigger: videoFrame,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.8,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [ready]);

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play().catch(() => {});
      setIsPlaying(true);
    } else {
      v.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setIsMuted(v.muted);
  };

  return (
    <section id="hero" ref={sectionRef} className="relative bg-white">
      {/* Full-bleed Yellow Neo-Brutalist Hero Band */}
      <div className="bg-[#FFD200] relative pt-32 sm:pt-36 md:pt-44 pb-36 sm:pb-48 md:pb-56">
        <div className="site-container">
          <div className="max-w-[1160px]">
            <h1 className="font-display font-bold text-[#131313] text-[clamp(2.55rem,7.8vw,7.25rem)] leading-[1.01] tracking-[-0.028em]">
              {HEADLINE_LINES.map((line) => (
                <span key={line} className="split-line-outer">
                  <span className="split-line-inner hero-split-line">{line}</span>
                </span>
              ))}
            </h1>

            <p className="hero-subcopy mt-7 sm:mt-9 max-w-[760px] font-display text-[clamp(1.0625rem,1.65vw,1.375rem)] leading-[1.68] text-[#131313] font-normal">
              We&apos;re a fully integrated, AI-powered digital and creative agency that empowers
              every brand to be relatable with sharp strategy, bold storytelling, and a fresh touch.
            </p>

            <div className="mt-9 sm:mt-11 flex flex-wrap items-center gap-4 sm:gap-5">
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate?.('#contact');
                }}
                className="hero-cta btn-brutal-white"
              >
                Get Started
                <ArrowUpRight size={18} strokeWidth={2.5} className="btn-arrow" />
              </a>

              <a
                href="#services"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate?.('#services');
                }}
                className="hero-cta btn-brutal-orange"
              >
                About Us
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Overlapping Cinematic Showreel Video */}
      <div className="site-container relative z-10 -mt-24 sm:-mt-32 md:-mt-40">
        <div
          ref={videoWrapRef}
          className="relative w-full aspect-video bg-[#131313] border-2 border-[#131313] shadow-[8px_8px_0px_#131313] md:shadow-[10px_10px_0px_#131313] overflow-hidden clip-reveal-media group"
        >
          <video
            ref={videoRef}
            src={HERO_MEDIA.videoSrc}
            poster={HERO_MEDIA.posterSrc}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-label="Regortz Creative Agency Showreel"
            className="w-full h-full object-cover"
          />

          {/* Subtle legibility gradient along bottom edge */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#131313]/55 via-transparent to-[#131313]/15" />

          {/* Showreel badge top-left */}
          <div className="absolute top-4 left-4 sm:top-6 sm:left-6 inline-flex items-center gap-2 bg-[#FFD200] border-2 border-[#131313] shadow-[3px_3px_0px_#131313] px-3 py-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#FC7942] border border-[#131313] live-dot" />
            <span className="font-ui text-[11px] sm:text-xs font-bold uppercase tracking-[0.14em] text-[#131313]">
              Showreel 2026
            </span>
          </div>

          {/* Interactive playback controls bottom-right */}
          <div className="absolute bottom-4 right-4 sm:bottom-6 sm:right-6 flex items-center gap-2.5">
            <button
              type="button"
              onClick={togglePlay}
              aria-label={isPlaying ? 'Pause showreel' : 'Play showreel'}
              className="w-10 h-10 sm:w-11 sm:h-11 bg-white border-2 border-[#131313] shadow-[3px_3px_0px_#131313] flex items-center justify-center text-[#131313] hover:bg-[#FFD200] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all cursor-pointer"
            >
              {isPlaying ? <Pause size={17} strokeWidth={2.5} /> : <Play size={17} strokeWidth={2.5} />}
            </button>
            <button
              type="button"
              onClick={toggleMute}
              aria-label={isMuted ? 'Unmute showreel' : 'Mute showreel'}
              className="w-10 h-10 sm:w-11 sm:h-11 bg-white border-2 border-[#131313] shadow-[3px_3px_0px_#131313] flex items-center justify-center text-[#131313] hover:bg-[#FFD200] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all cursor-pointer"
            >
              {isMuted ? (
                <VolumeX size={17} strokeWidth={2.5} />
              ) : (
                <Volume2 size={17} strokeWidth={2.5} />
              )}
            </button>
          </div>

          {/* Bottom-left caption */}
          <div className="hidden sm:block absolute bottom-6 left-6 text-white">
            <p className="font-editorial text-lg md:text-xl font-semibold tracking-tight drop-shadow-[0_2px_6px_rgba(0,0,0,0.65)]">
              Integrated Campaigns · Films · CGI · Performance
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
