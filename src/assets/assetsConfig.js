/**
 * Central media & brand assets configuration for Regortz Homepage.
 * Replace any imported image/video here to swap media globally across sections.
 */
import logoDark from './images/logo-dark.png';
import logoHero from './images/logo-hero.png';
import logoLight from './images/logo-light.png';

import showreelPoster from './images/showreel-poster.webp';
import showreelVideo from './videos/showreel.mp4';

import caseTransit from './images/case-transit.webp';
import caseSocial from './images/case-social.webp';
import caseCgi from './images/case-cgi.webp';
import caseRebrand from './images/case-rebrand.webp';

import serviceSocial from './images/service-social.webp';
import serviceStudio from './images/service-studio.webp';
import serviceTech from './images/service-tech.webp';
import serviceDesign from './images/service-design.webp';

import viral1 from './images/viral-1.webp';
import viral2 from './images/viral-2.webp';
import viral3 from './images/viral-3.webp';
import viral4 from './images/viral-4.webp';
import viral5 from './images/viral-5.webp';
import viral6 from './images/viral-6.webp';

export const BRAND = {
  name: 'Regortz',
  fullName: 'Regortz Digital Marketing',
  tagline:
    "We're a full-service, AI-powered digital and creative agency headquartered in Bengaluru, empowering every brand to stand out with sharp strategy, bold storytelling, and measurable ROI.",
  email: 'contact@regortz.com',
  phoneDisplay: '+91 96635 14043',
  phoneHref: 'tel:+919663514043',
  address:
    'B5, Gold Towers, 50, Residency Road, Ashok Nagar, Bengaluru, Karnataka 560025',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=B5+Gold+Towers+50+Residency+Road+Bengaluru+560025',
  mapsEmbedUrl:
    'https://www.google.com/maps?q=Gold+Towers+50+Residency+Road+Bengaluru+560025&output=embed',
  socials: [
    {
      name: 'Facebook',
      href: 'https://www.facebook.com/regortz/',
      bg: '#3B5998',
    },
    {
      name: 'Instagram',
      href: 'https://www.instagram.com/regortz/',
      bg: '#262626',
    },
    {
      name: 'YouTube',
      href: 'https://www.youtube.com/@regortz',
      bg: '#CD201F',
    },
    {
      name: 'LinkedIn',
      href: 'https://www.linkedin.com/company/regortz/',
      bg: '#0077B5',
    },
  ],
};

export const LOGOS = {
  dark: logoDark,
  hero: logoHero,
  light: logoLight,
};

export const HERO_MEDIA = {
  videoSrc: showreelVideo,
  posterSrc: showreelPoster,
};

export const VIRAL_REELS = [
  {
    id: 'reel-1',
    title: 'City Frames — Studio Behind the Lens',
    tag: 'BRAND FILM',
    views: '4.2M Views',
    image: viral1,
  },
  {
    id: 'reel-2',
    title: 'Flame & Craft — SpiceCraft Kitchen',
    tag: 'FOOD REEL',
    views: '6.8M Views',
    image: viral2,
  },
  {
    id: 'reel-3',
    title: 'Urban Spark — EV Street Launch',
    tag: 'LAUNCH REEL',
    views: '3.1M Views',
    image: viral3,
  },
  {
    id: 'reel-4',
    title: 'SpiceCraft — Social Playbook Cut',
    tag: 'REEL LAB 04',
    views: '5.4M Views',
    image: viral4,
  },
  {
    id: 'reel-5',
    title: 'Step Loud — Crosswalk Drop',
    tag: 'CAMPAIGN REEL',
    views: '2.9M Views',
    image: viral5,
  },
  {
    id: 'reel-6',
    title: 'Craft Story — Heritage Rebrand',
    tag: 'STORY SERIES',
    views: '4.7M Views',
    image: viral6,
  },
];

export const SERVICES = [
  {
    id: 'social',
    number: '01',
    title: 'Social Media & Digital Marketing',
    description:
      "We scale your brand's reach, authority, and revenue through AI-backed media strategy, viral content systems, and full-funnel digital execution.",
    items: [
      'Performance Marketing (Google & Meta)',
      'Search Engine Optimization (SEO)',
      'Social Media Management',
      'Influencer & Creator Campaigns',
      'Content Strategy & Media Buying',
    ],
    image: serviceSocial,
    imageAlt: 'Smartphones displaying social campaigns over yellow and coral studio blocks',
    href: '#case-studies',
  },
  {
    id: 'studio',
    number: '02',
    title: 'Studio & Video Production',
    description:
      'From scroll-stopping short reels to flagship brand films and CGI launches, our integrated production crew handles concept, shoot, and post end-to-end.',
    items: [
      'Brand Films & Ad Films',
      'TV Commercials (TVCs)',
      'Short-Form Reel Campaigns',
      'CGI / VFX Product Reveals',
      '2D / 3D Motion Graphics',
    ],
    image: serviceStudio,
    imageAlt: 'Behind the scenes commercial cinema camera lighting rig in studio',
    href: '#case-studies',
  },
  {
    id: 'tech',
    number: '03',
    title: 'Technology & Web Development',
    description:
      'High-converting websites, smart marketing automation, and custom AI experiences engineered to turn every campaign click into measurable growth.',
    items: [
      'Conversion-First Web Development',
      'E-Commerce & Custom Web Apps',
      'CRM & Funnel Automation',
      'Custom AI Chatbots & Assistants',
      'Interactive AR & 3D Experiences',
    ],
    image: serviceTech,
    imageAlt: 'Modern studio desk with display and laptop showing geometric grid web interfaces',
    href: '#contact',
  },
  {
    id: 'design',
    number: '04',
    title: 'Creative Design & Branding',
    description:
      'Distinctive visual identities, packaging systems, and bold campaign key visuals crafted to make your brand instantly recognizable across every touchpoint.',
    items: [
      'Brand Identity Systems',
      'Packaging & Print Collateral',
      'Campaign Key Visuals & Posters',
      'Interactive Pitch Decks',
      'Custom Typography & Iconography',
    ],
    image: serviceDesign,
    imageAlt: 'Overhead brand identity stationery and packaging flat-lay in yellow, coral, and black',
    href: '#case-studies',
  },
];

export const CASE_STUDIES = [
  {
    id: 'transit-takeover',
    title: 'Aurelia Gold — Citywide Transit Takeover',
    category: 'OUTDOOR & BRAND CAMPAIGN',
    year: '2025',
    impact: '+240% Brand Recall',
    summary:
      'A high-visibility transit and digital amplification campaign turning daily city commutes into bold pop-art moving billboards, backed by geo-targeted Meta & YouTube retargeting.',
    deliverables: ['Transit Key Visuals', 'Regional Copywriting', 'OOH + Digital Sync', 'Launch Film'],
    image: caseTransit,
    imageAlt: 'Modern blue city bus wrapped in yellow and coral pop-art geometric graphics',
    column: 'left',
  },
  {
    id: 'viral-judgement',
    title: 'SpiceCraft Foods — Viral Reel Series',
    category: 'SOCIAL & VIDEO CAMPAIGN',
    year: '2025',
    impact: '18M+ Organic Views',
    summary:
      'A witty episodic short-form video series built around high-speed culinary visuals and snackable storytelling, driving record Instagram saves, shares, and D2C cart conversions.',
    deliverables: ['Concept & Scripting', 'High-Speed Food Shoot', '24 Vertical Reels', 'Paid Amplification'],
    image: caseSocial,
    imageAlt: 'Glass spice jars with suspended spices on vibrant yellow and coral studio plinths',
    column: 'right',
  },
  {
    id: 'amrut-cgi',
    title: 'Kova Spirits — 3D CGI Product Launch',
    category: 'CGI & STUDIO PRODUCTION',
    year: '2024',
    impact: '4.6× Launch ROAS',
    summary:
      'A luxury dark-studio CGI product reveal combining sculptural liquid simulations, dramatic rim lighting, and teaser countdown cutdowns across digital and retail screens.',
    deliverables: ['3D Bottle Sculpting', 'Liquid Simulation CGI', 'Teaser & Hero Film', 'Key Visual Stills'],
    image: caseCgi,
    imageAlt: 'Luxury matte-black and brushed-gold crystal bottle surrounded by floating golden liquid droplets',
    column: 'left',
  },
  {
    id: 'brewline-rebrand',
    title: 'Brewline Roasters — Heritage Digital Rebrand',
    category: 'BRANDING & WEB EXPERIENCE',
    year: '2024',
    impact: '+175% Direct Orders',
    summary:
      'A complete visual identity refresh, packaging rollout, and lightning-fast e-commerce storefront celebrating craft coffee heritage with contemporary editorial warmth.',
    deliverables: ['Brand Identity', 'Storefront Direction', 'Editorial Photography', 'E-Commerce Site'],
    image: caseRebrand,
    imageAlt: 'Golden-hour architectural photo of a warm terracotta artisan coffee shop storefront',
    column: 'right',
  },
];

export const CLIENT_BRANDS = [
  { name: 'Aurelia', style: 'serif', color: '#D49B00', industry: 'Fine Gold' },
  { name: 'KOVA', style: 'bold-track', color: '#131313', industry: 'Beverages' },
  { name: 'SpiceCraft', style: 'italic-bold', color: '#E04F26', industry: 'FMCG' },
  { name: 'BREWLINE', style: 'mono-caps', color: '#7A3E1D', industry: 'Coffee' },
  { name: 'NEXORA', style: 'tech', color: '#2F4BFF', industry: 'SaaS' },
  { name: 'VedaPure', style: 'clean', color: '#1F7A52', industry: 'Skincare' },
  { name: 'ORBITA', style: 'heavy', color: '#FC7942', industry: 'Mobility' },
  { name: 'MIRA HOME', style: 'editorial', color: '#8A5A44', industry: 'Interiors' },
  { name: 'ZESTIFY', style: 'bold-slant', color: '#E8A800', industry: 'D2C Food' },
  { name: 'CLOUDBASE', style: 'tech', color: '#0F62FE', industry: 'Cloud' },
  { name: 'SOVEREIGN', style: 'serif', color: '#1A1A1A', industry: 'Real Estate' },
  { name: 'LUMINA', style: 'clean', color: '#C026D3', industry: 'Wellness' },
];

export const AWARDS = [
  {
    id: 'award-1',
    title: 'DIGITAL GROWTH EXCELLENCE',
    year: '2025',
    category: 'PERFORMANCE MARKETING',
    description: 'FULL-FUNNEL AI-LED PAID ACQUISITION & ROAS SCALING FOR D2C & RETAIL BRANDS',
  },
  {
    id: 'award-2',
    title: 'SHORT-FORM VIDEO HONORS',
    year: '2024',
    category: 'SOCIAL & REELS',
    description: 'HIGH-RETENTION VERTICAL STORYTELLING & ORGANIC REACH SERIES — SPICECRAFT',
  },
  {
    id: 'award-3',
    title: 'CREATIVE PRODUCTION MERIT',
    year: '2024',
    category: 'CGI & LAUNCH FILM',
    description: 'OUTSTANDING 3D PRODUCT VISUALIZATION & INTEGRATED LAUNCH — KOVA SPIRITS',
  },
  {
    id: 'award-4',
    title: 'REGIONAL CAMPAIGN SPOTLIGHT',
    year: '2023',
    category: 'OUTDOOR + DIGITAL',
    description: 'HIGH-RECALL CITYWIDE TRANSIT TAKEOVER & SOCIAL SYNERGY — AURELIA GOLD',
  },
  {
    id: 'award-5',
    title: 'BRAND IDENTITY SHOWCASE',
    year: '2023',
    category: 'DESIGN & PACKAGING',
    description: 'EDITORIAL REBRAND, SIGNAGE SYSTEM & DIGITAL STOREFRONT — BREWLINE ROASTERS',
  },
  {
    id: 'award-6',
    title: 'AI MARKETING INNOVATION',
    year: '2022',
    category: 'AUTOMATION & TECH',
    description: 'PREDICTIVE AUDIENCE TARGETING & CONVERSION-FIRST WEB ARCHITECTURE',
  },
];
