import { useEffect, useRef } from 'react';
import { ArrowLeft, ArrowUpRight, CheckCircle2, Clock } from 'lucide-react';
import { BLOG_POSTS, getBlogPost } from '../data/blogsData';
import {
  gsap,
  EASE_EDITORIAL,
  REVEAL_START,
  prefersReducedMotion,
} from '../animations/gsapConfig';

export default function BlogDetailPage({ slug, onNavigate }) {
  const pageRef = useRef(null);
  const post = getBlogPost(slug);
  const related = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 3);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [slug]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (prefersReducedMotion()) return;

      gsap.fromTo(
        '.bd-hero-item',
        { y: 16, opacity: 0.2 },
        { y: 0, opacity: 1, duration: 0.44, stagger: 0.05, ease: EASE_EDITORIAL }
      );

      gsap.utils.toArray('.bd-reveal').forEach((el) => {
        gsap.fromTo(
          el,
          { y: 16, opacity: 0.2 },
          {
            y: 0,
            opacity: 1,
            duration: 0.4,
            ease: EASE_EDITORIAL,
            scrollTrigger: {
              trigger: el,
              start: REVEAL_START,
              once: true,
              fastScrollEnd: true,
            },
          }
        );
      });
    }, pageRef);

    return () => ctx.revert();
  }, [slug]);

  const isMagazine = post.layoutVariant === 'magazine';
  const isSplit = post.layoutVariant === 'split-reading';

  return (
    <div
      ref={pageRef}
      className="bg-white text-[#131313] min-h-screen"
      style={{ fontFamily: "'Outfit', 'Satoshi', sans-serif" }}
    >
      {/* 1. DISTINCT HERO VARIANT */}
      {isMagazine ? (
        <section className="relative bg-[#0B0B0D] text-white pt-[104px] pb-12 sm:pt-[144px] sm:pb-18">
          <div className="w-full max-w-[1160px] mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6">
              <button
                type="button"
                onClick={() => onNavigate?.('#/blogs')}
                className="bd-hero-item inline-flex items-center gap-1.5 text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#FFD200] mb-5 cursor-pointer"
              >
                <ArrowLeft size={14} /> All Articles
              </button>
              <span className="bd-hero-item block text-[11px] font-extrabold uppercase tracking-[0.2em] text-white/60 mb-2.5">
                {post.category} · {post.readTime}
              </span>
              <h1 className="bd-hero-item text-[clamp(1.85rem,4vw,3rem)] font-extrabold leading-[1.12] tracking-[-0.025em]">
                {post.title}
              </h1>
              <p className="bd-hero-item mt-4 text-[14px] text-white/70">
                By <strong className="text-white">{post.author}</strong> · {post.date}
              </p>
            </div>
            <div className="bd-hero-item lg:col-span-6">
              <div className="aspect-[16/10] rounded-[18px] overflow-hidden border border-[#FFD200]/35 shadow-2xl">
                <img src={post.image} alt={post.title} decoding="async" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </section>
      ) : (
        <section
          className="relative pt-[104px] pb-12 sm:pt-[144px] sm:pb-18 text-center"
          style={{
            background: isSplit
              ? 'linear-gradient(125deg, #FFE466 0%, #FFD200 60%, #E8AF00 100%)'
              : 'linear-gradient(125deg, #050506 0%, #151005 55%, #281D03 100%)',
          }}
        >
          <div className="w-full max-w-[900px] mx-auto px-4 sm:px-8">
            <button
              type="button"
              onClick={() => onNavigate?.('#/blogs')}
              className={`bd-hero-item inline-flex items-center gap-1.5 text-[11.5px] font-bold uppercase tracking-[0.14em] mb-4 cursor-pointer ${
                isSplit ? 'text-[#131313]/80' : 'text-[#FFD200]'
              }`}
            >
              <ArrowLeft size={14} /> All Articles
            </button>
            <h1
              className={`bd-hero-item text-[clamp(1.9rem,4.4vw,3.3rem)] font-extrabold leading-[1.1] tracking-[-0.025em] ${
                isSplit ? 'text-[#131313]' : 'text-white'
              }`}
            >
              {post.title}
            </h1>
            <div
              className={`bd-hero-item mt-4 inline-flex flex-wrap items-center justify-center gap-3 text-[12.5px] font-semibold ${
                isSplit ? 'text-[#131313]/80' : 'text-white/75'
              }`}
            >
              <span>{post.category}</span>
              <span>•</span>
              <span>{post.author}</span>
              <span>•</span>
              <span className="inline-flex items-center gap-1">
                <Clock size={13} /> {post.readTime}
              </span>
            </div>
          </div>
        </section>
      )}

      {/* 2. ARTICLE BODY */}
      <article className="py-12 sm:py-18 bg-white">
        <div
          className={`w-full mx-auto px-4 sm:px-8 ${
            isSplit ? 'max-w-[1100px] grid grid-cols-1 lg:grid-cols-12 gap-10 items-start' : 'max-w-[820px] space-y-9'
          }`}
        >
          {isSplit && (
            <aside className="bd-reveal lg:col-span-4 lg:sticky lg:top-[104px] rounded-[18px] bg-[#0B0B0D] text-white p-6 border border-[#FFD200]/30">
              <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#FFD200] mb-4">
                Key Takeaways
              </p>
              <ul className="space-y-3">
                {post.takeaways.map((t) => (
                  <li key={t} className="flex items-start gap-2.5 text-[13.5px] font-light text-white/85">
                    <CheckCircle2 size={15} className="text-[#FFD200] shrink-0 mt-0.5" />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </aside>
          )}

          <div className={isSplit ? 'lg:col-span-8 space-y-8' : 'space-y-8'}>
            {!isMagazine && (
              <div className="bd-reveal rounded-[18px] overflow-hidden border border-[#131313]/12 shadow-[0_18px_46px_rgba(19,19,19,0.1)] bg-[#131313]">
                <img src={post.image} alt={post.title} decoding="async" className="w-full aspect-[16/9] object-cover" />
              </div>
            )}

            <p className="bd-reveal text-[17px] sm:text-[19px] font-normal leading-[1.68] text-[#131313]">
              {post.excerpt}
            </p>

            {!isSplit && (
              <div className="bd-reveal rounded-[16px] sm:rounded-[18px] bg-[#FFFDF4] border border-[#FFD200]/70 p-5 sm:p-7">
                <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#B88200] mb-3">
                  Key Takeaways
                </p>
                <ul className="space-y-2.5">
                  {post.takeaways.map((t) => (
                    <li key={t} className="flex items-start gap-2.5 text-[14.5px] font-medium text-[#131313]">
                      <CheckCircle2 size={16} className="text-[#C99200] shrink-0 mt-0.5" />
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {post.sections.map((sec) => (
              <section key={sec.heading} className="bd-reveal pt-4 border-t border-[#131313]/10">
                <h2 className="text-[1.45rem] sm:text-[1.75rem] font-extrabold text-[#131313]">
                  {sec.heading}
                </h2>
                <p className="mt-3 text-[15.5px] sm:text-[16.5px] font-light leading-[1.78] text-[#1F2124]/84">
                  {sec.body}
                </p>
              </section>
            ))}

            <div className="bd-reveal rounded-[18px] bg-[#0B0B0D] text-white p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-[#FFD200]/30">
              <div>
                <h3 className="text-xl font-extrabold">Need help executing this?</h3>
                <p className="mt-1 text-sm text-white/75">Talk with our Bengaluru strategy team.</p>
              </div>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate?.('#contact');
                }}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#FFD200] hover:bg-white text-[#131313] px-6 py-3 text-xs font-extrabold uppercase tracking-[0.12em] transition-colors shrink-0"
              >
                <span>Book Audit</span>
                <ArrowUpRight size={15} strokeWidth={2.5} />
              </a>
            </div>
          </div>
        </div>
      </article>

      {/* 3. RELATED ARTICLES */}
      <section className="py-12 sm:py-16 bg-[#F9F8F5] border-t border-[#131313]/10">
        <div className="w-full max-w-[1160px] mx-auto px-4 sm:px-8">
          <h2 className="text-[1.6rem] sm:text-[2rem] font-extrabold text-[#131313] mb-7">
            Read <span className="luxury-gold-text">Next</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {related.map((item) => (
              <article
                key={item.slug}
                onClick={() => onNavigate?.(`#/blogs/${item.slug}`)}
                className="group bg-white rounded-[14px] border border-[#131313]/10 hover:border-[#FFD200] overflow-hidden cursor-pointer transition-all duration-300 hover:-translate-y-1"
              >
                <div className="aspect-[16/10] bg-[#131313] overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-4">
                  <span className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#B88200]">
                    {item.category}
                  </span>
                  <h3 className="mt-1.5 text-[1rem] font-bold text-[#131313] group-hover:text-[#9A6C00] line-clamp-2">
                    {item.title}
                  </h3>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
