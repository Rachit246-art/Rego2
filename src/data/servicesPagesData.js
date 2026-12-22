import { CASE_STUDIES, SERVICES, VIRAL_REELS } from '../assets/assetsConfig';

export const slugifyService = (label) =>
  label
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

/**
 * Rich, unique page content + layoutVariant for all 3 pillars and 21 sub-services.
 * Variants: 'editorial' | 'bento' | 'split' | 'showcase'
 */
const PILLAR_PAGES = {
  growth: {
    slug: 'rego-growth',
    isPillar: true,
    pillarId: 'growth',
    pillarTitle: 'REGO GROWTH',
    layoutVariant: 'editorial',
    eyebrow: '01 · Performance & Acquisition',
    title: 'REGO GROWTH',
    tagline: 'AI-driven paid acquisition, CRM pipelines, and revenue-first campaigns.',
    description:
      'We engineer predictable lead and sales engines across Meta, Google, LinkedIn, and emerging AI ad networks—connected directly to CRM integration, sales tracking, and automated WhatsApp & SMS follow-up.',
    image: SERVICES[0].image,
    ctaLabel: 'Scale My Revenue',
    heroStats: [
      { value: '4.6×', label: 'Avg. Campaign ROAS' },
      { value: '38%', label: 'Lower Cost Per Lead' },
      { value: '100%', label: 'Closed-Loop Tracking' },
    ],
    capabilities: [
      { title: 'Full-Funnel Media Buying', desc: 'Audience architecture, creative testing, and bid optimization across every high-intent channel.' },
      { title: 'AI-Assisted Targeting', desc: 'Predictive lookalikes and smart creative rotation tuned to qualified pipeline, not cheap clicks.' },
      { title: 'CRM & Attribution Sync', desc: 'Every form, call, and WhatsApp lead mapped straight back to ad sets and closed deals.' },
      { title: 'Retention Automation', desc: 'Bulk WhatsApp and SMS sequences that convert dormant leads into repeat customers.' },
    ],
    processSteps: [
      { step: '01', title: 'Audit & Funnel Map', desc: 'Benchmark CPA, leaks, and tracking gaps before spending a rupee.' },
      { step: '02', title: 'Creative & Offer Sprint', desc: 'Build scroll-stopping hooks, static/video variants, and offer angles.' },
      { step: '03', title: 'Launch & Attribute', desc: 'Go live with GA4, Conversions API, and CRM lead-stage syncing.' },
      { step: '04', title: 'Scale Winners Weekly', desc: 'Reallocate budget to top-ROAS cohorts every week.' },
    ],
    deliverables: ['Channel Strategy & Media Plan', 'Ad Creative Testing Matrix', 'CRM & Sales Tracking Setup', 'Weekly ROI Dashboards'],
    faq: [
      { q: 'How quickly will REGO GROWTH generate leads?', a: 'Most paid campaigns start delivering qualified enquiries within 7–21 days once tracking and landing pages are live.' },
      { q: 'Do you manage ad spend directly?', a: 'Yes, you retain full ownership of your ad accounts while our team handles daily optimization and reporting.' },
    ],
  },
  tech: {
    slug: 'rego-tech',
    isPillar: true,
    pillarId: 'tech',
    pillarTitle: 'REGO TECH',
    layoutVariant: 'bento',
    eyebrow: '02 · Web, Apps & Engineering',
    title: 'REGO TECH',
    tagline: 'High-converting digital products, lightning-fast sites, and custom SaaS.',
    description:
      'From single-page launch sites and conversion-engineered landing pages to full-stack web apps, CRMs, SaaS platforms, and e-commerce stores—we build software designed to convert and scale.',
    image: SERVICES[1].image,
    ctaLabel: 'Build My Product',
    heroStats: [
      { value: '<1.2s', label: 'Target Load Time' },
      { value: '98+', label: 'Performance Focus' },
      { value: '3.2×', label: 'Avg. CVR Lift' },
    ],
    capabilities: [
      { title: 'Conversion-First UI/UX', desc: 'Every wireframe and interaction is crafted to turn visitors into qualified enquiries or orders.' },
      { title: 'Modern Full-Stack Builds', desc: 'Clean, maintainable React, Next.js, and API architectures built for speed and reliability.' },
      { title: 'Custom CRMs & Micro-SaaS', desc: 'Internal tools and customer-facing products tailored to your exact workflows.' },
      { title: 'SEO & Analytics Ready', desc: 'Schema, Core Web Vitals, and event tracking baked in from day one.' },
    ],
    processSteps: [
      { step: '01', title: 'Discovery & Architecture', desc: 'Define user flows, database schema, integrations, and milestones.' },
      { step: '02', title: 'Interactive Prototyping', desc: 'Approve luxury desktop and mobile UI before engineering starts.' },
      { step: '03', title: 'Sprint Development', desc: 'Ship clean, tested builds with weekly staging previews.' },
      { step: '04', title: 'Launch & Optimize', desc: 'Deploy, wire tracking, monitor uptime, and iterate on user data.' },
    ],
    deliverables: ['UI/UX Design System', 'Responsive Production Build', 'Analytics & CRM Wiring', 'Post-Launch Support'],
    faq: [
      { q: 'Will my site be fast on mobile?', a: 'Every build is mobile-first, responsive from 320px up, and optimized for quick image/asset delivery.' },
      { q: 'Do I own the source code?', a: 'Yes, you get full ownership of your repository, assets, and hosting accounts.' },
    ],
  },
  social: {
    slug: 'rego-social',
    isPillar: true,
    pillarId: 'social',
    pillarTitle: 'REGO SOCIAL',
    layoutVariant: 'showcase',
    eyebrow: '03 · Brand, Content & Production',
    title: 'REGO SOCIAL',
    tagline: 'Editorial branding, original reels, CGI ads, and AI-assisted cinema.',
    description:
      'We build brands people stop scrolling for. Our in-house creative studio handles social media strategy, identity design, original content creation, CGI advertising, and AI-assisted video production.',
    image: SERVICES[2].image,
    ctaLabel: 'Elevate My Brand',
    heroStats: [
      { value: '18M+', label: 'Campaign Views' },
      { value: '2.9×', label: 'Avg. Engagement Lift' },
      { value: '100%', label: 'In-House Studio' },
    ],
    capabilities: [
      { title: 'Scroll-Stopping Reels', desc: 'Scripted, shot, and edited vertical storytelling engineered for saves, shares, and DMs.' },
      { title: 'Luxury Brand Identity', desc: 'Distinctive typography, color systems, and guidelines that command category authority.' },
      { title: 'CGI & 3D Advertising', desc: 'Photorealistic FOOH and product animations that spark instant organic conversation.' },
      { title: 'AI-Assisted Video Production', desc: 'Rapid concept-to-screen ad variations combining live footage with next-gen AI workflows.' },
    ],
    processSteps: [
      { step: '01', title: 'Brand & Audience Audit', desc: 'Find your sharpest voice, visual gap, and content pillars.' },
      { step: '02', title: 'Monthly Creative Calendar', desc: 'Approve hooks, scripts, moodboards, and shoot plans upfront.' },
      { step: '03', title: 'Produce & Edit', desc: 'In-house studio shoots, CGI compositing, and sharp motion edits.' },
      { step: '04', title: 'Publish & Grow', desc: 'Consistent posting, DM coordination, and monthly insight reviews.' },
    ],
    deliverables: ['Visual Identity Guidelines', 'Monthly Reels & Carousels', 'CGI / Ad Film Cutdowns', 'Engagement & Growth Report'],
    faq: [
      { q: 'Do you handle shoots in Bengaluru?', a: 'Yes! Our Bengaluru production team handles concepting, talent, studio lighting, filming, and post-production.' },
      { q: 'Can you create content in regional languages?', a: 'We produce scripts and campaigns in English, Kannada, Hindi, Tamil, and Telugu.' },
    ],
  },
};

const HERO_VARIANTS = ['centered-obsidian', 'split-gold', 'editorial-white', 'spotlight-frame'];
const LAYOUTS = ['editorial', 'bento', 'split', 'showcase', 'timeline-cards', 'metrics-matrix'];

const SUB_SERVICE_SPECS = [
  // REGO GROWTH (8)
  {
    pillarId: 'growth',
    title: 'Meta Ads',
    eyebrow: 'REGO GROWTH · Paid Social',
    tagline: 'High-ROAS Instagram & Facebook campaigns built on relentless creative testing.',
    description: 'Stop boosting posts and start scaling revenue. We run full-funnel Meta Ads combining sharp hook testing, Advantage+ shopping/lead setups, and Conversions API tracking for crystal-clear attribution.',
    image: VIRAL_REELS[0].image,
    heroStats: [{ value: '4.4×', label: 'Avg. Meta ROAS' }, { value: '12+', label: 'Creatives / Month' }, { value: 'CAPI', label: 'Server-Side Tracking' }],
    highlights: ['Reels, Stories & Carousel ad sprints', 'Broad + lookalike audience architecture', 'Meta Pixel & Conversions API setup', 'Weekly CPA & hook-rate optimization'],
  },
  {
    pillarId: 'growth',
    title: 'Google Ads',
    eyebrow: 'REGO GROWTH · Search & Intent',
    tagline: 'Capture high-intent buyers the exact moment they search for your service.',
    description: 'From laser-targeted Search and Performance Max to YouTube in-stream and Display retargeting, we eliminate wasted spend and turn search intent into booked calls and purchases.',
    image: CASE_STUDIES[0].image,
    heroStats: [{ value: '-34%', label: 'Wasted Spend Cut' }, { value: 'Top 3', label: 'Avg. Search Share' }, { value: 'GA4', label: 'Offline Conv. Import' }],
    highlights: ['High-intent keyword & negative sculpting', 'Performance Max & Shopping feeds', 'YouTube & Display retargeting flows', 'Enhanced conversions & call tracking'],
  },
  {
    pillarId: 'growth',
    title: 'LinkedIn Ads',
    eyebrow: 'REGO GROWTH · B2B Demand',
    tagline: 'Put your offer directly in front of founders, CXOs, and decision-makers.',
    description: 'Precision B2B advertising engineered for SaaS, enterprise tech, consulting, and high-ticket services—using job-title targeting, Lead Gen Forms, and account-based retargeting.',
    image: CASE_STUDIES[1].image,
    heroStats: [{ value: 'B2B', label: 'ABM Targeting' }, { value: '2.6×', label: 'MQL Quality Lift' }, { value: 'CRM', label: 'Direct Lead Sync' }],
    highlights: ['Title, company & industry ABM lists', 'Sponsored content & Thought Leader ads', 'Native Lead Gen Form integration', 'Full-funnel retargeting sequences'],
  },
  {
    pillarId: 'growth',
    title: 'GPT/Ai Ads',
    eyebrow: 'REGO GROWTH · Next-Gen AI',
    tagline: 'Be first on AI answer engines and predictive conversational ad placements.',
    description: 'As discovery shifts toward AI assistants and generative search, we position your brand inside high-intent AI recommendations, conversational funnels, and AI-personalized ad journeys.',
    image: VIRAL_REELS[3].image,
    heroStats: [{ value: '24/7', label: 'AI Funnel Speed' }, { value: '1st', label: 'Mover Advantage' }, { value: '3.1×', label: 'Engagement Rate' }],
    highlights: ['Generative search visibility strategy', 'Conversational AI lead qualification', 'Dynamic personalized ad copy systems', 'Multi-channel attribution mapping'],
  },
  {
    pillarId: 'growth',
    title: 'CRM integration',
    eyebrow: 'REGO GROWTH · RevOps',
    tagline: 'Turn scattered leads into one clean, automated sales pipeline.',
    description: 'We connect your website forms, Meta/Google leads, WhatsApp, and phone calls directly into HubSpot, Zoho, Salesforce, or LeadSquared—with instant routing and zero dropped enquiries.',
    image: SERVICES[1].image,
    heroStats: [{ value: '<30s', label: 'Lead Routing Speed' }, { value: '0', label: 'Missed Enquiries' }, { value: '360°', label: 'Pipeline Visibility' }],
    highlights: ['HubSpot, Zoho & LeadSquared setup', 'Automated lead assignment & alerts', 'Deal-stage & follow-up workflows', 'Bi-directional ad-platform sync'],
  },
  {
    pillarId: 'growth',
    title: 'Sales tracking',
    eyebrow: 'REGO GROWTH · Attribution',
    tagline: 'Know exactly which ad, reel, or keyword produced every closed rupee.',
    description: 'Likes don’t pay payroll. We implement end-to-end UTM architecture, server-side conversion tracking, call recording attribution, and executive dashboards tied to real revenue.',
    image: SERVICES[0].image,
    heroStats: [{ value: '100%', label: 'Source Clarity' }, { value: 'Live', label: 'ROI Dashboards' }, { value: 'UTM', label: 'Full Attribution' }],
    highlights: ['GA4 + GTM server-side configuration', 'Offline sales upload to Google & Meta', 'Call & WhatsApp conversion tracking', 'Monthly executive revenue scorecard'],
  },
  {
    pillarId: 'growth',
    title: 'Bulk Whatsapp',
    eyebrow: 'REGO GROWTH · Direct Messaging',
    tagline: 'Reach customers on India’s #1 messaging app with official WhatsApp Business API.',
    description: 'Run compliant, high-open-rate broadcasts, product catalog drops, webinar reminders, and automated drip sequences using verified WhatsApp Business API templates.',
    image: VIRAL_REELS[1].image,
    heroStats: [{ value: '90%+', label: 'Open Rates' }, { value: '530M', label: 'India Users' }, { value: 'API', label: 'Official Verified' }],
    highlights: ['Verified WhatsApp API onboarding', 'Rich media & CTA button broadcasts', 'Automated lead-nurture chatbots', 'Click-to-WhatsApp ad integration'],
  },
  {
    pillarId: 'growth',
    title: 'Bulk SMS',
    eyebrow: 'REGO GROWTH · Instant Reach',
    tagline: 'Fast, DLT-compliant SMS campaigns for offers, OTPs, and reminders.',
    description: 'Cut through inbox noise with high-deliverability promotional and transactional SMS campaigns across India—complete with sender ID setup, DLT approval, and click tracking.',
    image: CASE_STUDIES[3].image,
    heroStats: [{ value: '98%', label: 'Delivery Focus' }, { value: 'DLT', label: 'Fully Compliant' }, { value: '<5s', label: 'Avg. Dispatch' }],
    highlights: ['DLT registration & template approval', 'Promotional & transactional routing', 'Short-link click tracking & analytics', 'Regional language SMS support'],
  },

  // REGO TECH (7)
  {
    pillarId: 'tech',
    title: 'Single Page Site',
    eyebrow: 'REGO TECH · Fast Launch',
    tagline: 'Editorial single-page websites engineered for clarity, speed, and action.',
    description: 'Perfect for founders, events, personal brands, and flagship product launches. We design and ship crisp, mobile-first single-page sites with smooth motion and instant lead capture.',
    image: CASE_STUDIES[0].image,
    heroStats: [{ value: '7 Days', label: 'Typical Launch' }, { value: '<1s', label: 'Snappy Load' }, { value: '100%', label: 'Mobile-First' }],
    highlights: ['Custom scroll-storytelling layout', 'Luxury typography & subtle motion', 'Fast contact / WhatsApp lead forms', 'SEO metadata & analytics ready'],
  },
  {
    pillarId: 'tech',
    title: 'Landing Pages',
    eyebrow: 'REGO TECH · Paid Conversion',
    tagline: 'Dedicated campaign pages built to double conversion rates from paid ads.',
    description: 'Never send expensive ad traffic to a cluttered homepage. We craft high-velocity landing pages with sharp messaging, social proof, speed optimization, and A/B-ready conversion blocks.',
    image: SERVICES[1].image,
    heroStats: [{ value: '2.8×', label: 'Higher CVR Avg.' }, { value: 'A/B', label: 'Test Ready' }, { value: 'UTM', label: 'CRM Integrated' }],
    highlights: ['Direct-response copy & layout', 'Sub-second mobile load performance', 'Pixel, GA4 & CRM form wiring', 'Fast variant cloning for new offers'],
  },
  {
    pillarId: 'tech',
    title: 'Websites',
    eyebrow: 'REGO TECH · Brand Flagships',
    tagline: 'Bespoke multi-page corporate and agency websites built to command trust.',
    description: 'Your website is your highest-leverage salesperson. We architect scalable, CMS-ready websites with editorial visual systems, clean code, technical SEO, and effortless content updates.',
    image: CASE_STUDIES[3].image,
    heroStats: [{ value: 'SEO', label: 'Schema Ready' }, { value: 'WCAG', label: 'Accessible UI' }, { value: 'CMS', label: 'Easy Edits' }],
    highlights: ['Custom design system & components', 'Multi-page architecture & blog CMS', 'Core Web Vitals optimization', 'Full analytics & lead routing setup'],
  },
  {
    pillarId: 'tech',
    title: 'Apps',
    eyebrow: 'REGO TECH · Mobile & Web',
    tagline: 'Native-feel iOS, Android, and cross-platform apps designed for retention.',
    description: 'From MVP sprints to production consumer and enterprise apps, we handle UX flows, API backends, push notifications, payments, and app-store launches end to end.',
    image: VIRAL_REELS[2].image,
    heroStats: [{ value: 'iOS+', label: 'Android Ready' }, { value: 'API', label: 'Scalable Core' }, { value: 'UX', label: 'Retention First' }],
    highlights: ['Interactive Figma prototype sprint', 'Cross-platform mobile development', 'Auth, payments & push integrations', 'App Store & Play Store deployment'],
  },
  {
    pillarId: 'tech',
    title: 'CRMS',
    eyebrow: 'REGO TECH · Custom Operations',
    tagline: 'Custom-built CRMs tailored to your exact sales team and workflow.',
    description: 'Outgrowing rigid spreadsheets and overpriced SaaS licenses? We build lightweight, role-based CRMs with automated lead stages, reminders, billing links, and live management views.',
    image: SERVICES[0].image,
    heroStats: [{ value: '0', label: 'Seat-Fee Bloat' }, { value: 'RBAC', label: 'Team Roles' }, { value: 'Live', label: 'KPI Views' }],
    highlights: ['Custom pipelines & deal stages', 'WhatsApp, email & call logs', 'Role-based dashboards & exports', 'Automated follow-up task queues'],
  },
  {
    pillarId: 'tech',
    title: 'SAAS/Micro Saas',
    eyebrow: 'REGO TECH · Product Studio',
    tagline: 'Launch subscription software faster—from MVP validation to paid scale.',
    description: 'We partner with founders to design, architect, and ship revenue-ready SaaS and Micro-SaaS products complete with multi-tenancy, Stripe/Razorpay billing, onboarding, and dashboards.',
    image: CASE_STUDIES[2].image,
    heroStats: [{ value: 'MVP', label: 'Fast Shipping' }, { value: 'Billing', label: 'Subscriptions' }, { value: 'Cloud', label: 'Auto-Scaling' }],
    highlights: ['Product strategy & UX wireframing', 'Multi-tenant auth & billing flows', 'Admin & customer analytics panels', 'CI/CD deployment & documentation'],
  },
  {
    pillarId: 'tech',
    title: 'E-Commerce Sites',
    eyebrow: 'REGO TECH · Online Stores',
    tagline: 'High-converting D2C storefronts built for fast checkout and higher AOV.',
    description: 'Whether Shopify or custom headless storefronts, we design luxury shopping experiences with razor-fast product pages, UPI/card checkouts, abandoned-cart recovery, and upsell flows.',
    image: CASE_STUDIES[1].image,
    heroStats: [{ value: '+32%', label: 'AOV Focus' }, { value: 'UPI', label: 'Fast Checkout' }, { value: 'D2C', label: 'Scale Ready' }],
    highlights: ['Custom Shopify or headless builds', 'Mobile-first cart & checkout UX', 'Razorpay, UPI & shipping sync', 'Abandoned-cart WhatsApp & email'],
  },

  // REGO SOCIAL (6)
  {
    pillarId: 'social',
    title: 'Social Media',
    eyebrow: 'REGO SOCIAL · Strategy & Growth',
    tagline: 'Consistent, category-defining social presence across Instagram, YouTube & LinkedIn.',
    description: 'We turn social channels into brand-building machines—blending sharp creative calendars, platform-native formats, community management, and monthly growth analytics.',
    image: SERVICES[2].image,
    heroStats: [{ value: '30 Days', label: 'Planned Ahead' }, { value: '2.9×', label: 'Reach Growth' }, { value: 'Daily', label: 'Active Handling' }],
    highlights: ['Channel strategy & content pillars', 'Monthly calendars & copywriting', 'Publishing & DM/comment coordination', 'Monthly insights & iteration'],
  },
  {
    pillarId: 'social',
    title: 'Branding',
    eyebrow: 'REGO SOCIAL · Identity Systems',
    tagline: 'Luxury visual identities that make your brand unmistakable at first glance.',
    description: 'From logos, typography, and color systems to packaging, pitch decks, and tone of voice—we craft cohesive brand worlds that command pricing power and loyalty.',
    image: CASE_STUDIES[0].image,
    heroStats: [{ value: '100%', label: 'Custom Craft' }, { value: '360°', label: 'Brand Kit' }, { value: 'B2B+', label: 'D2C Ready' }],
    highlights: ['Brand positioning & messaging', 'Logo suite & typography system', 'Color palette & visual guidelines', 'Collateral, deck & social templates'],
  },
  {
    pillarId: 'social',
    title: 'Original content creation',
    eyebrow: 'REGO SOCIAL · Studio Production',
    tagline: 'Fresh studio photography, reels, and campaigns shot specifically for your brand.',
    description: 'No recycled stock visuals. Our in-house directors, cinematographers, and editors shoot crisp, platform-native content designed to stop thumbs and build instant trust.',
    image: VIRAL_REELS[4].image,
    heroStats: [{ value: '4K', label: 'Studio Quality' }, { value: '9:16', label: 'Reel Native' }, { value: 'Fast', label: 'Turnaround' }],
    highlights: ['Concept scripting & moodboards', 'On-location & studio shoots', 'Product, lifestyle & founder reels', 'Multi-format cutdowns for ads'],
  },
  {
    pillarId: 'social',
    title: 'Content Creation / Handling',
    eyebrow: 'REGO SOCIAL · Done-For-You',
    tagline: 'End-to-end content production, scheduling, and daily account management.',
    description: 'Focus on running your business while we run your feed. We manage ideation, design, video editing, captions, hashtag strategy, posting schedules, and community engagement.',
    image: VIRAL_REELS[5].image,
    heroStats: [{ value: 'D4U', label: 'Full Service' }, { value: '100%', label: 'On-Brand' }, { value: 'Weekly', label: 'Check-Ins' }],
    highlights: ['Dedicated account creative lead', 'Static, carousel & reel production', 'Captioning, scheduling & moderation', 'Competitor & trend monitoring'],
  },
  {
    pillarId: 'social',
    title: 'CGI Ads',
    eyebrow: 'REGO SOCIAL · 3D & FOOH',
    tagline: 'Hyper-real CGI and faux-out-of-home ads engineered to go viral.',
    description: 'Break through ad blindness with jaw-dropping 3D product animations, surreal cityscapes, and FOOH campaigns crafted for instant shares, earned media, and massive recall.',
    image: CASE_STUDIES[2].image,
    heroStats: [{ value: '12M+', label: 'Shareable Reach' }, { value: '3D', label: 'Photoreal VFX' }, { value: 'Viral', label: 'FOOH Formats' }],
    highlights: ['Concept art & viral hook design', '3D modeling, lighting & VFX', 'Sound design & punchy pacing', 'Instagram, YouTube & ad exports'],
  },
  {
    pillarId: 'social',
    title: 'AI-assisted video production',
    eyebrow: 'REGO SOCIAL · AI Cinema',
    tagline: 'Cinematic ad films and rapid creative variants powered by AI workflows.',
    description: 'Produce luxury commercials, dynamic product environments, and multilingual ad variations in a fraction of traditional shoot time—combining human art direction with cutting-edge AI tools.',
    image: VIRAL_REELS[3].image,
    heroStats: [{ value: '3×', label: 'Faster Output' }, { value: '10+', label: 'Hook Variants' }, { value: 'HD+', label: 'Broadcast Look' }],
    highlights: ['Human-directed AI concepting', 'Dynamic product & lifestyle scenes', 'Voiceover & multilingual dubbing', 'Rapid A/B ad-hook variations'],
  },
];

export const ALL_SERVICE_PAGES = {};

// Register 3 pillar pages with distinct combinations (indices 0..2)
Object.values(PILLAR_PAGES).forEach((page, pIdx) => {
  ALL_SERVICE_PAGES[page.slug] = {
    ...page,
    heroVariant: HERO_VARIANTS[pIdx % 4],
    layoutVariant: LAYOUTS[Math.floor(pIdx / 4) % 6],
  };
});

// Register 21 unique sub-service pages (indices 3..23) — 100% unique (heroVariant, layoutVariant) pairs
SUB_SERVICE_SPECS.forEach((spec, idx) => {
  const pillar = PILLAR_PAGES[spec.pillarId];
  const slug = slugifyService(spec.title);
  const comboIndex = idx + 3;
  ALL_SERVICE_PAGES[slug] = {
    slug,
    isPillar: false,
    pillarId: spec.pillarId,
    pillarSlug: pillar.slug,
    pillarTitle: pillar.title,
    heroVariant: HERO_VARIANTS[comboIndex % 4],
    layoutVariant: LAYOUTS[Math.floor(comboIndex / 4) % 6],
    eyebrow: spec.eyebrow,
    title: spec.title,
    tagline: spec.tagline,
    description: spec.description,
    image: spec.image,
    ctaLabel: `Start ${spec.title}`,
    heroStats: spec.heroStats,
    capabilities: spec.highlights.map((h, i) => ({
      title: `0${i + 1} · Key Capability`,
      desc: h,
    })),
    processSteps: pillar.processSteps,
    deliverables: spec.highlights,
    faq: [
      {
        q: `How do we get started with ${spec.title}?`,
        a: `Book a quick discovery call with our Bengaluru team. We review your current setup, define clear KPIs, and deliver a tailored ${spec.title} roadmap.`,
      },
      {
        q: `Can ${spec.title} be combined with other Regortz services?`,
        a: `Yes—pairing ${spec.title} with ${pillar.title} and our cross-pillar Growth, Tech, and Social teams unlocks end-to-end attribution and faster ROI.`,
      },
    ],
  };
});

export function getServicePage(slug) {
  return ALL_SERVICE_PAGES[slug] || null;
}

export function getPillarSubServices(pillarId) {
  return SUB_SERVICE_SPECS.filter((s) => s.pillarId === pillarId).map((s) => ({
    title: s.title,
    slug: slugifyService(s.title),
  }));
}

export function getPillarSlug(pillarId) {
  return PILLAR_PAGES[pillarId]?.slug || 'rego-growth';
}
