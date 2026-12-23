import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import HeroDodecahedrons from './HeroDodecahedrons';
import { BLOG_POSTS } from '../data/blogsData';
import {
  gsap,
  EASE_EDITORIAL,
  REVEAL_START,
  prefersReducedMotion,
} from '../animations/gsapConfig';

const CATEGORIES = ['ALL', 'GROWTH', 'TECH', 'SOCIAL', 'AI & CGI', 'SEO'];

export default function BlogPage({ onNavigate }) {
  const pageRef = useRef(null);
  const [activeCat, setActiveCat] = useState('ALL');

  const visiblePosts =
    activeCat === 'ALL'
      ? BLOG_POSTS
      : BLOG_POSTS.filter((post) => post.category === activeCat);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (prefersReducedMotion()) return;

      gsap.fromTo(
        '.bp-hero-item',
        { y: 16, opacity: 0.2 },
        { y: 0, opacity: 1, duration: 0.44, stagger: 0.05, ease: EASE_EDITORIAL }
      );

      gsap.fromTo(
        '.bp-card',
        { y: 18, opacity: 0.2 },
        {
          y: 0,
          opacity: 1,
          duration: 0.4,
          stagger: 0.035,
          ease: EASE_EDITORIAL,
          scrollTrigger: {
            trigger: '.bp-grid',
            start: REVEAL_START,
            once: true,
            fastScrollEnd: true,
          },
        }
      );
    }, pageRef);

    return () => ctx.revert();
  }, [activeCat]);

  return (
    <div
      ref={pageRef}
      className="bg-white text-[#131313] min-h-screen"
      style={{ fontFamily: "'Outfit', 'Satoshi', sans-serif" }}
    >
      {/* 1. BLACK & GOLD HERO BANNER */}
      <section
        aria-label="Blog Hero"
        className="relative overflow-hidden pt-[104px] pb-10 sm:pt-[140px] sm:pb-14 text-center"
        style={{
          background: 'linear-gradient(125deg, #050506 0%, #151005 55%, #281D03 100%)',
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
          className="pointer-events-none absolute bottom-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#FFCC00]/0 via-[#FFCC00]/80 to-[#FFCC00]/0"
        />
        <HeroDodecahedrons />

        <div className="relative z-10 w-full max-w-[900px] mx-auto px-4 sm:px-8">
          <div className="bp-hero-item inline-flex items-center gap-2 text-[11px] sm:text-[12px] font-bold uppercase tracking-[0.22em] text-white/65 mb-3">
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
            <span className="text-[#FFCC00]">Blogs</span>
          </div>

          <h1 className="bp-hero-item text-[clamp(2.2rem,5.2vw,4rem)] font-extrabold tracking-[-0.03em] leading-[1.06] text-white">
            Insights &amp; <span className="text-[#FFCC00]">Blog</span>
          </h1>

          <p className="bp-hero-item mt-3 text-[14.5px] sm:text-[16.5px] font-light leading-[1.64] text-white/78 max-w-xl mx-auto">
            Practical playbooks on AI-driven ads, web conversion, CGI production, SEO, and modern
            brand building from our Bengaluru studio.
          </p>
        </div>
      </section>

      {/* 2. CATEGORY FILTER BAR */}
      <section className="bg-[#F9F8F5] border-b border-[#131313]/10 py-5">
        <div className="w-full max-w-[1180px] mx-auto px-4 sm:px-8">
          <div className="flex items-center sm:justify-center gap-2.5 overflow-x-auto pb-1 no-scrollbar">
            {CATEGORIES.map((cat) => {
              const active = activeCat === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCat(cat)}
                  className={`shrink-0 rounded-full px-4 sm:px-5 py-2 text-[11px] sm:text-[12px] font-bold uppercase tracking-[0.12em] border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#131313] text-[#FFCC00] border-[#131313]'
                      : 'bg-white text-[#131313]/80 border-[#131313]/15 hover:border-[#FFCC00]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. CLEAN 3-COLUMN EDITORIAL BLOG GRID (Matches Reference) */}
      <section className="py-12 sm:py-16 md:py-20 bg-white">
        <div className="w-full max-w-[1180px] mx-auto px-4 sm:px-8">
          <div className="bp-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8 items-stretch">
            {visiblePosts.map((post) => (
              <article
                key={post.slug}
                onClick={() => onNavigate?.(`#/blogs/${post.slug}`)}
                className="bp-card group flex flex-col h-full cursor-pointer transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="aspect-[16/10] w-full rounded-[14px] overflow-hidden border border-[#131313]/10 bg-[#131313] shadow-[0_10px_26px_rgba(19,19,19,0.07)]">
                  <img
                    src={post.image}
                    alt={post.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                </div>

                <div className="pt-4 flex-1 flex flex-col">
                  <span className="text-[10.5px] font-extrabold uppercase tracking-[0.16em] text-[#B88200]">
                    {post.category}
                  </span>

                  <h2 className="mt-2 text-[1.12rem] sm:text-[1.2rem] font-extrabold leading-[1.3] text-[#131313] group-hover:text-[#9A6C00] transition-colors">
                    {post.title}
                  </h2>

                  <p className="mt-2.5 text-[13.5px] sm:text-[14px] font-light leading-[1.64] text-[#69727D] line-clamp-3 flex-1">
                    {post.excerpt}
                  </p>

                  <div className="mt-4 pt-3 border-t border-[#131313]/10 flex items-center justify-between gap-2 text-[10.5px] sm:text-[11px] font-semibold uppercase tracking-[0.06em] sm:tracking-[0.08em] text-[#69727D]">
                    <span className="truncate">
                      {post.author} · {post.date}
                    </span>
                    <ArrowUpRight
                      size={15}
                      strokeWidth={2.4}
                      className="text-[#131313] group-hover:text-[#B88200] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0"
                    />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. BOTTOM BLACK & GOLD CTA */}
      <section
        className="py-14 sm:py-18 text-center border-t border-[#FFCC00]/30"
        style={{
          background: 'linear-gradient(115deg, #070708 0%, #1B1404 55%, #070708 100%)',
        }}
      >
        <div className="w-full max-w-2xl mx-auto px-4 sm:px-8">
          <h2 className="text-[clamp(1.7rem,3.4vw,2.5rem)] font-extrabold text-white">
            Want these strategies applied to <span className="text-[#FFCC00]">your brand?</span>
          </h2>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              onNavigate?.('#contact');
            }}
            className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-[#FFCC00] hover:bg-white text-[#131313] px-8 py-3.5 text-[13px] font-extrabold uppercase tracking-[0.12em] transition-all duration-200 hover:scale-[1.03]"
          >
            <span>Book Free Audit</span>
            <ArrowUpRight size={16} strokeWidth={2.5} />
          </a>
        </div>
      </section>
    </div>
  );
}
