import { useEffect, useRef, useState } from 'react';
import { Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { SHOWREEL_MEDIA } from '../assets/assetsConfig';
import {
  gsap,
  EASE_EDITORIAL,
  EASE_SMOOTH,
  REVEAL_START,
  prefersReducedMotion,
} from '../animations/gsapConfig';

export default function ShowreelOverlap() {
  const sectionRef = useRef(null);
  const frameRef = useRef(null);
  const videoRef = useRef(null);
  const [isMuted, setIsMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (prefersReducedMotion()) {
        if (frameRef.current) gsap.set(frameRef.current, { clipPath: 'inset(0% 0% 0% 0%)' });
        return;
      }

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: frameRef.current,
          start: REVEAL_START,
          once: true,
          fastScrollEnd: true,
        },
      });

      tl.fromTo(
        frameRef.current,
        { clipPath: 'inset(12% 0% 0% 0%)' },
        { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.48, ease: EASE_EDITORIAL },
        0
      );

      if (videoRef.current) {
        tl.fromTo(
          videoRef.current,
          { scale: 1.04 },
          { scale: 1, duration: 0.55, ease: EASE_SMOOTH },
          0
        );

        gsap.to(videoRef.current, {
          scale: 1.05,
          yPercent: 2.5,
          ease: 'none',
          scrollTrigger: {
            trigger: frameRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.8,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const toggleMute = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setIsMuted(v.muted);
  };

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

  return (
    <section
      id="showreel"
      ref={sectionRef}
      aria-label="Regortz Company Showreel"
      className="relative pt-6 sm:pt-14 md:pt-16 pb-4 sm:pb-6"
      style={{
        background: 'linear-gradient(to bottom, #000000 0%, #000000 38%, #FFFFFF 38%, #FFFFFF 100%)',
      }}
    >
      {/* Centered 16:9 Showreel Video Overlapping Black Hero → White Section */}
      <div className="relative z-10 w-full max-w-[1180px] mx-auto px-3 sm:px-6">
        <div
          ref={frameRef}
          className="relative w-full aspect-video bg-[#131313] overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,0.22)] group clip-reveal-media"
        >
          <video
            ref={videoRef}
            src={SHOWREEL_MEDIA.videoSrc}
            poster={SHOWREEL_MEDIA.posterSrc}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            onClick={togglePlay}
            aria-label="Regortz Creative Agency Showreel"
            className="w-full h-full object-cover cursor-pointer"
          />

          {/* Top-center Unmute / Mute Pill */}
          <button
            type="button"
            onClick={toggleMute}
            aria-label={isMuted ? 'Unmute showreel video' : 'Mute showreel video'}
            className="absolute top-2.5 sm:top-3.5 left-1/2 -translate-x-1/2 z-20 inline-flex items-center gap-1.5 bg-black/90 hover:bg-black text-white font-ui text-[11px] sm:text-[12px] font-semibold px-3.5 sm:px-4 py-1.5 min-h-[34px] rounded-[5px] shadow-md transition-all cursor-pointer"
          >
            {isMuted ? <VolumeX size={13} strokeWidth={2.4} /> : <Volume2 size={13} strokeWidth={2.4} />}
            <span>{isMuted ? 'Unmute' : 'Mute'}</span>
          </button>

          {/* Subtle Pause / Play button bottom-right (always visible on touch screens) */}
          <button
            type="button"
            onClick={togglePlay}
            aria-label={isPlaying ? 'Pause showreel video' : 'Play showreel video'}
            className="absolute bottom-2.5 right-2.5 sm:bottom-3.5 sm:right-3.5 z-20 w-9 h-9 bg-black/80 hover:bg-black text-white rounded-full flex items-center justify-center opacity-85 sm:opacity-0 sm:group-hover:opacity-100 focus:opacity-100 transition-opacity cursor-pointer"
          >
            {isPlaying ? <Pause size={15} strokeWidth={2.4} /> : <Play size={15} strokeWidth={2.4} className="ml-0.5" />}
          </button>
        </div>
      </div>
    </section>
  );
}
