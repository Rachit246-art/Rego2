import { useEffect } from 'react';
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import HeroDodecahedrons from './HeroDodecahedrons';
import { BRAND } from '../assets/assetsConfig';
import Contact from './Contact';

const WHATSAPP_URL = 'https://wa.me/917411909493';

export default function ContactPage({ onNavigate }) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  return (
    <div
      className="bg-white text-[#131313] min-h-screen"
      style={{ fontFamily: "'Outfit', 'Satoshi', sans-serif" }}
    >
      {/* 1. BLACK & GOLD HERO BANNER */}
      <section
        aria-label="Contact Us Hero"
        className="relative overflow-hidden pt-[108px] pb-12 sm:pt-[144px] sm:pb-16 text-center"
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
          <div className="inline-flex items-center gap-2 text-[11px] sm:text-[12px] font-bold uppercase tracking-[0.22em] text-white/65 mb-3">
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
            <span className="text-[#FFCC00]">Contact Us</span>
          </div>

          <h1 className="text-[clamp(2.2rem,5.2vw,4.1rem)] font-extrabold tracking-[-0.03em] leading-[1.06] text-white">
            Contact <span className="text-[#FFCC00]">Regortz</span>
          </h1>

          <p className="mt-3.5 text-[14.5px] sm:text-[17px] font-light leading-[1.64] text-white/78 max-w-xl mx-auto">
            Ready to scale your brand? Visit our Residency Road studio in Bengaluru, drop us a
            brief, or message an expert directly.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
            <a
              href={BRAND.phoneHref}
              className="inline-flex items-center gap-2 rounded-full bg-white/10 hover:bg-[#FFCC00] text-white hover:text-[#131313] border border-white/20 px-4 py-2 text-[12px] font-bold transition-colors"
            >
              <Phone size={14} /> {BRAND.phoneDisplay}
            </a>
            <a
              href={`mailto:${BRAND.email}`}
              className="inline-flex items-center gap-2 rounded-full bg-white/10 hover:bg-[#FFCC00] text-white hover:text-[#131313] border border-white/20 px-4 py-2 text-[12px] font-bold transition-colors"
            >
              <Mail size={14} /> {BRAND.email}
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#FFCC00] hover:bg-white text-[#131313] px-5 py-2 text-[12px] font-extrabold transition-colors"
            >
              <span>WhatsApp</span>
              <ArrowUpRight size={14} strokeWidth={2.5} />
            </a>
            <a
              href={BRAND.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-white/10 hover:bg-[#FFCC00] text-white hover:text-[#131313] border border-white/20 px-4 py-2 text-[12px] font-bold transition-colors"
            >
              <MapPin size={14} /> Directions
            </a>
          </div>
        </div>
      </section>

      {/* 2. EXISTING LUXURY CONTACT SECTION (Map + Copy Buttons + Interactive Brief Form) */}
      <Contact />
    </div>
  );
}
