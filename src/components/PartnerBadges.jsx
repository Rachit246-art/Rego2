/**
 * Exact floating horizontal Partner & Certification badges strip
 * placed directly after the Milestones section.
 * Rendered as crisp inline vector SVGs for sharp Retina rendering & instant load.
 */

function SemrushBadge() {
  return (
    <div className="badge-item shrink-0 flex items-center justify-center">
      <div className="w-[152px] h-[68px] rounded-[2px] bg-gradient-to-br from-[#4D22B0] to-[#341287] px-3.5 py-2 flex flex-col justify-between shadow-[0_6px_18px_rgba(66,28,159,0.16)]">
        <div className="flex items-center justify-center gap-1.5">
          <svg width="16" height="11" viewBox="0 0 24 16" fill="none" aria-hidden="true">
            <path d="M12 1C7.5 1 4.2 3.8 2 8c2.2 4.2 5.5 7 10 7s7.8-2.8 10-7C19.8 3.8 16.5 1 12 1Z" fill="#FF642D" />
            <circle cx="12.5" cy="8" r="3" fill="#FFFFFF" />
            <path d="M0 5l5 1-3 2.5L0 5z" fill="#FF642D" />
          </svg>
          <span className="font-ui text-[11px] font-extrabold tracking-[0.08em] text-white uppercase">
            SEMRUSH
          </span>
        </div>
        <div className="text-left leading-[1.15]">
          <span className="block font-ui text-[11px] font-medium text-white/95">Certified</span>
          <span className="block font-ui text-[12px] font-bold text-white">Agency Partner</span>
        </div>
      </div>
    </div>
  );
}

function MetaBadge() {
  return (
    <div className="badge-item shrink-0 flex flex-col items-center justify-center min-w-[140px]">
      <div className="flex items-center gap-2">
        <svg width="34" height="22" viewBox="0 0 42 26" fill="none" aria-hidden="true">
          <path
            d="M11.5 4.5C7 4.5 3.5 9.2 3.5 14.5C3.5 18.8 6.1 21.5 9.6 21.5C12.9 21.5 15.6 18.9 18.9 13.3L21 9.8C24.3 4.2 26.8 4.5 30.2 4.5C34.9 4.5 38.5 9.2 38.5 14.5C38.5 18.9 35.8 21.5 32.3 21.5C28.9 21.5 26.3 18.8 23.1 13.4L21 9.8"
            stroke="#0064E0"
            strokeWidth="3.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span className="font-display text-[28px] font-medium tracking-[-0.03em] text-[#1C2B33] leading-none">
          Meta
        </span>
      </div>
      <span className="mt-1 font-ui text-[14px] font-medium text-[#1C2B33]/90 tracking-[0.01em]">
        Business Partner
      </span>
    </div>
  );
}

function GooglePartnerBadge() {
  return (
    <div className="badge-item shrink-0 flex flex-col items-center justify-center min-w-[128px]">
      <svg width="46" height="46" viewBox="0 0 24 24" aria-hidden="true">
        <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
        <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
        <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
        <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
      </svg>
      <span className="mt-1.5 font-ui text-[15px] font-medium text-[#5F6368] tracking-[-0.01em] whitespace-nowrap">
        Google Partner
      </span>
    </div>
  );
}

function TrustpilotBadge() {
  return (
    <div className="badge-item shrink-0 flex flex-col items-start justify-center min-w-[132px]">
      <div className="flex items-center gap-1.5">
        <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 2l2.9 6.6L22 9.4l-5.3 4.8 1.5 7L12 17.6 5.8 21.2l1.5-7L2 9.4l7.1-.8L12 2z" fill="#00B67A" />
        </svg>
        <span className="font-display text-[21px] font-bold tracking-[-0.02em] text-[#191919] leading-none">
          Trustpilot
        </span>
      </div>
      <div className="mt-1.5 flex items-center gap-[3px]">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="w-[22px] h-[22px] bg-[#00B67A] flex items-center justify-center">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="#FFFFFF" aria-hidden="true">
              <path d="M12 2.5l2.7 6.2 6.7.7-5 4.5 1.4 6.6L12 17l-5.8 3.5 1.4-6.6-5-4.5 6.7-.7L12 2.5z" />
            </svg>
          </div>
        ))}
      </div>
    </div>
  );
}

function GoogleReviewsBadge() {
  return (
    <div className="badge-item shrink-0 flex flex-col items-start justify-center min-w-[126px]">
      <div className="font-ui text-[30px] font-semibold tracking-[-0.03em] leading-none">
        <span className="text-[#4285F4]">G</span>
        <span className="text-[#EA4335]">o</span>
        <span className="text-[#FBBC05]">o</span>
        <span className="text-[#4285F4]">g</span>
        <span className="text-[#34A853]">l</span>
        <span className="text-[#EA4335]">e</span>
      </div>
      <div className="mt-1 flex items-center gap-1">
        <span className="font-ui text-[13px] font-semibold text-[#5F6368]">Reviews</span>
        <div className="flex items-center gap-[1px]">
          {Array.from({ length: 5 }).map((_, i) => (
            <svg key={i} width="12" height="12" viewBox="0 0 24 24" fill="#FBBC05" aria-hidden="true">
              <path d="M12 2.5l2.7 6.2 6.7.7-5 4.5 1.4 6.6L12 17l-5.8 3.5 1.4-6.6-5-4.5 6.7-.7L12 2.5z" />
            </svg>
          ))}
        </div>
      </div>
    </div>
  );
}

function TenYearsBadge() {
  return (
    <div className="badge-item shrink-0 flex items-center justify-center">
      <svg width="96" height="96" viewBox="0 0 120 120" aria-label="10 Years Anniversary">
        <defs>
          <radialGradient id="goldSeal" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#FFF0A8" />
            <stop offset="45%" stopColor="#E6AE24" />
            <stop offset="82%" stopColor="#A66A00" />
            <stop offset="100%" stopColor="#693E00" />
          </radialGradient>
          <linearGradient id="redRibbon" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#6D0A06" />
            <stop offset="20%" stopColor="#B81913" />
            <stop offset="50%" stopColor="#DC2620" />
            <stop offset="80%" stopColor="#B81913" />
            <stop offset="100%" stopColor="#6D0A06" />
          </linearGradient>
          <path id="topArc" d="M 22 60 A 38 38 0 0 1 98 60" />
          <path id="botArc" d="M 98 60 A 38 38 0 0 1 22 60" />
        </defs>
        {/* Scalloped gold rosette */}
        <circle cx="60" cy="60" r="52" fill="url(#goldSeal)" stroke="#7A4900" strokeWidth="2.5" strokeDasharray="5 3" />
        <circle cx="60" cy="60" r="44" fill="url(#goldSeal)" stroke="#FFE58A" strokeWidth="1.5" />
        <circle cx="60" cy="60" r="30" fill="#7D4C00" stroke="#FFD666" strokeWidth="1.5" />
        <text fill="#2E1800" fontSize="9.5" fontWeight="800" letterSpacing="2">
          <textPath href="#topArc" startOffset="50%" textAnchor="middle">ANNIVERSARY</textPath>
        </text>
        <text fill="#2E1800" fontSize="9.5" fontWeight="800" letterSpacing="2">
          <textPath href="#botArc" startOffset="50%" textAnchor="middle">ANNIVERSARY</textPath>
        </text>
        {/* Center red banner ribbon */}
        <path d="M8 46 L112 46 L104 60 L112 74 L8 74 L16 60 Z" fill="url(#redRibbon)" stroke="#FFD666" strokeWidth="1.6" />
        <text x="60" y="65" textAnchor="middle" fill="#FFFFFF" fontSize="18" fontWeight="900" fontFamily="Outfit, sans-serif" letterSpacing="0.5">
          10 YEARS
        </text>
      </svg>
    </div>
  );
}

function MicrosoftPartnerBadge() {
  return (
    <div className="badge-item shrink-0 flex items-center gap-2.5 min-w-[144px]">
      <svg width="36" height="36" viewBox="0 0 24 24" aria-hidden="true">
        <rect x="1" y="1" width="10.2" height="10.2" fill="#F25022" />
        <rect x="12.8" y="1" width="10.2" height="10.2" fill="#7FBA00" />
        <rect x="1" y="12.8" width="10.2" height="10.2" fill="#00A4EF" />
        <rect x="12.8" y="12.8" width="10.2" height="10.2" fill="#FFB900" />
      </svg>
      <div className="leading-[1.12]">
        <span className="block font-ui text-[17px] font-semibold text-[#737373] tracking-[-0.01em]">
          Microsoft
        </span>
        <span className="block font-ui text-[17px] font-normal text-[#737373] tracking-[-0.01em]">
          Partner
        </span>
      </div>
    </div>
  );
}

function SortlistBadge() {
  return (
    <div className="badge-item shrink-0 flex items-center gap-1.5 min-w-[148px]">
      <svg width="18" height="28" viewBox="0 0 24 36" fill="#7BD6F6" aria-hidden="true">
        <path d="M12 4l1.6 4 4 .4-3 2.7.9 3.9L12 13l-3.5 2 .9-3.9-3-2.7 4-.4L12 4z" />
        <path d="M18 18l1.2 3 3 .3-2.2 2 .7 2.9-2.7-1.5-2.7 1.5.7-2.9-2.2-2 3-.3L18 18z" />
      </svg>
      <div className="w-[106px] border border-[#7BD6F6] bg-white overflow-hidden rounded-[1px]">
        <div className="bg-[#7BD6F6] py-0.5 text-center">
          <span className="font-ui text-[8px] font-bold text-white tracking-[0.04em]">
            Top Rated Agency
          </span>
        </div>
        <div className="py-1.5 text-center">
          <span className="font-display text-[17px] font-medium text-[#7BD6F6] tracking-[-0.02em]">
            sortlist
          </span>
        </div>
      </div>
      <svg width="18" height="28" viewBox="0 0 24 36" fill="#7BD6F6" aria-hidden="true">
        <path d="M12 4l1.6 4 4 .4-3 2.7.9 3.9L12 13l-3.5 2 .9-3.9-3-2.7 4-.4L12 4z" />
        <path d="M6 18l1.2 3 3 .3-2.2 2 .7 2.9L6 24.7l-2.7 1.5.7-2.9-2.2-2 3-.3L6 18z" />
      </svg>
    </div>
  );
}

function ClutchBadge() {
  return (
    <div className="badge-item shrink-0 flex items-center justify-center">
      <svg width="88" height="98" viewBox="0 0 110 122" aria-label="Clutch Top Digital Marketing Company">
        <polygon points="55,4 104,31 104,91 55,118 6,91 6,31" fill="#FFFFFF" stroke="#6B7780" strokeWidth="3.5" />
        <polygon points="55,10 98,34 98,88 55,112 12,88 12,34" fill="#FFFFFF" stroke="#9AA5AC" strokeWidth="1" />
        <text x="55" y="25" textAnchor="middle" fill="#2A3A44" fontSize="6" fontWeight="700" letterSpacing="0.5">TOP</text>
        <text x="55" y="33" textAnchor="middle" fill="#2A3A44" fontSize="5.4" fontWeight="700" letterSpacing="0.3">DIGITAL MARKETING</text>
        <text x="55" y="40" textAnchor="middle" fill="#2A3A44" fontSize="5.4" fontWeight="700" letterSpacing="0.3">COMPANY</text>
        <rect x="13" y="46" width="84" height="22" fill="#17313B" />
        <text x="55" y="61" textAnchor="middle" fill="#FFFFFF" fontSize="14.5" fontWeight="800" fontFamily="Outfit, sans-serif">
          Clutch
        </text>
        <rect x="13" y="71" width="18" height="9" fill="#17313B" />
        <text x="22" y="77.8" textAnchor="middle" fill="#FFFFFF" fontSize="6.5" fontWeight="700">5.0</text>
        <text x="55" y="77.8" textAnchor="middle" fill="#E6392A" fontSize="8" letterSpacing="0.6">★★★★★</text>
        <text x="86" y="77.2" textAnchor="middle" fill="#5D6B74" fontSize="4.6" fontWeight="700">REVIEWS</text>
        <text x="55" y="92" textAnchor="middle" fill="#2A3A44" fontSize="5.5" fontWeight="700" letterSpacing="0.4">BENGALURU</text>
        <text x="55" y="100" textAnchor="middle" fill="#2A3A44" fontSize="5.5" fontWeight="700" letterSpacing="0.4">INDIA</text>
      </svg>
    </div>
  );
}

function SnapchatBadge() {
  return (
    <div className="badge-item shrink-0 flex items-center justify-center">
      <div className="w-[82px] h-[88px] rounded-[16px] bg-[#FFFC00] border-[2.5px] border-[#000000] flex flex-col items-center justify-center p-1.5 shadow-[0_6px_16px_rgba(0,0,0,0.08)]">
        <svg width="36" height="36" viewBox="0 0 24 24" fill="#FFFFFF" stroke="#000000" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 3.2c-2.6 0-4.4 2-4.4 4.5 0 .7.1 1.6.1 2.1 0 .2-.3.4-.7.3-.4-.1-.8-.3-1.1-.1-.3.2-.2.7.2.9.6.3 1.4.5 1.3 1-.2 1.1-1.3 2.5-3 3-.3.1-.4.4-.2.6.5.5 1.6.7 2.2.8.2 0 .2.5.4.8.2.3.7.2 1.2.1.7-.1 1.4-.1 2.1.4.5.4 1.1.7 1.9.7s1.4-.3 1.9-.7c.7-.5 1.4-.5 2.1-.4.5.1 1 .2 1.2-.1.2-.3.2-.8.4-.8.6-.1 1.7-.3 2.2-.8.2-.2.1-.5-.2-.6-1.7-.5-2.8-1.9-3-3-.1-.5.7-.7 1.3-1 .4-.2.5-.7.2-.9-.3-.2-.7 0-1.1.1-.4.1-.7-.1-.7-.3 0-.5.1-1.4.1-2.1 0-2.5-1.8-4.5-4.4-4.5z" />
        </svg>
        <span className="mt-1 font-ui text-[9.5px] font-bold leading-[1.1] text-black text-center">
          Marketing
          <br />
          Partner
        </span>
      </div>
    </div>
  );
}

function TikTokBadge() {
  return (
    <div className="badge-item shrink-0 flex items-center gap-2 min-w-[144px]">
      <svg width="26" height="28" viewBox="0 0 24 26" aria-hidden="true">
        <path
          d="M15.8 2h-3.1v14.8a2.7 2.7 0 1 1-1.9-2.6V11a5.9 5.9 0 1 0 5 5.8V9.2c1.2.9 2.7 1.4 4.2 1.4V7.5c-2.2-.1-4-1.8-4.2-4z"
          fill="#25F4EE"
          transform="translate(-1,-0.6)"
        />
        <path
          d="M15.8 2h-3.1v14.8a2.7 2.7 0 1 1-1.9-2.6V11a5.9 5.9 0 1 0 5 5.8V9.2c1.2.9 2.7 1.4 4.2 1.4V7.5c-2.2-.1-4-1.8-4.2-4z"
          fill="#FE2C55"
          transform="translate(1,0.6)"
        />
        <path
          d="M15.8 2h-3.1v14.8a2.7 2.7 0 1 1-1.9-2.6V11a5.9 5.9 0 1 0 5 5.8V9.2c1.2.9 2.7 1.4 4.2 1.4V7.5c-2.2-.1-4-1.8-4.2-4z"
          fill="#000000"
        />
      </svg>
      <div className="leading-[1.15]">
        <span className="block font-display text-[17px] font-extrabold text-[#111111] tracking-[-0.02em]">
          TikTok
        </span>
        <span className="block font-ui text-[12px] font-medium text-[#111111]/85 whitespace-nowrap">
          Marketing Partner
        </span>
      </div>
    </div>
  );
}

const BADGES = [
  { id: 'semrush', Component: SemrushBadge },
  { id: 'meta', Component: MetaBadge },
  { id: 'google-partner', Component: GooglePartnerBadge },
  { id: 'trustpilot', Component: TrustpilotBadge },
  { id: 'google-reviews', Component: GoogleReviewsBadge },
  { id: '10-years', Component: TenYearsBadge },
  { id: 'microsoft', Component: MicrosoftPartnerBadge },
  { id: 'sortlist', Component: SortlistBadge },
  { id: 'clutch', Component: ClutchBadge },
  { id: 'snapchat', Component: SnapchatBadge },
  { id: 'tiktok', Component: TikTokBadge },
];

export default function PartnerBadges() {
  return (
    <section
      aria-label="Certified Partners and Recognition"
      className="relative bg-white py-6 sm:py-7 border-y border-[#131313]/10 overflow-hidden"
    >
      {/* Soft edge fade masks for seamless floating glide */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-28 bg-gradient-to-r from-white to-transparent z-10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-28 bg-gradient-to-l from-white to-transparent z-10"
      />

      <div className="marquee-wrapper marquee-pause-hover">
        <div
          className="marquee-track flex items-center"
          style={{ '--marquee-duration': '38s' }}
        >
          {[...BADGES, ...BADGES].map(({ id, Component }, idx) => (
            <div
              key={`${id}-${idx}`}
              className="px-6 sm:px-12 md:px-16 py-3 flex items-center justify-center transition-transform duration-300 scale-[0.98] sm:scale-[1.16] md:scale-[1.22] hover:scale-[1.04] sm:hover:scale-[1.24] md:hover:scale-[1.3]"
            >
              <Component />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
