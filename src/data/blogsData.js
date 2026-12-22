import { CASE_STUDIES, SERVICES, VIRAL_REELS } from '../assets/assetsConfig';
import officeStrategist from '../assets/images/office-strategist.webp';
import officeFilmmaker from '../assets/images/office-filmmaker.webp';

export const BLOG_POSTS = [
  {
    slug: 'ai-driven-meta-ads-2026',
    title: 'How AI-Driven Meta Ads Lower CPA by 38% for Indian Brands',
    category: 'GROWTH',
    date: 'Dec 18, 2026',
    readTime: '6 min read',
    author: 'Rohan Sharma',
    image: SERVICES[0].image,
    layoutVariant: 'editorial',
    excerpt:
      'Creative testing, broad targeting, and Conversions API attribution are replacing manual audience micro-management in 2026.',
    takeaways: [
      'Prioritize 3–5 fresh creative hooks every week over tweaking ad sets.',
      'Pair Advantage+ targeting with clean server-side Conversions API events.',
      'Sync qualified lead stages back from your CRM to train Meta’s algorithm.',
    ],
    sections: [
      {
        heading: 'Why Creative Is Now the Targeting',
        body: 'In modern Meta auctions, your first 3 seconds of video and headline copy dictate who stops scrolling. Broad audiences outperform hyper-narrow interest stacks once your pixel receives consistent conversion feedback.',
      },
      {
        heading: 'Closing the Attribution Loop',
        body: 'Brands that optimize purely for cheap form fills often drown in unqualified leads. By connecting HubSpot, Zoho, or LeadSquared directly to Meta CAPI, ad spend shifts toward prospects who actually buy.',
      },
    ],
  },
  {
    slug: 'high-converting-landing-page-guide',
    title: 'The Anatomy of a High-Converting Paid Ads Landing Page',
    category: 'TECH',
    date: 'Dec 12, 2026',
    readTime: '5 min read',
    author: 'Vikram Mehta',
    image: SERVICES[1].image,
    layoutVariant: 'magazine',
    excerpt:
      'Never send paid search or social traffic to a cluttered homepage. Here is the exact mobile-first blueprint that lifts conversion rates 2.8×.',
    takeaways: [
      'Match your headline word-for-word with the promise in your ad.',
      'Keep page load under 1.2s on 4G mobile networks.',
      'Place social proof and one primary CTA above the fold.',
    ],
    sections: [
      {
        heading: 'Message Match Beats Clever Copy',
        body: 'Visitors decide whether to stay within 2 seconds. Mirroring the offer, language, and visual tone from the ad eliminates cognitive friction and dramatically raises lead quality.',
      },
      {
        heading: 'Speed and Trust Signals',
        body: 'Compressing imagery, removing distracting top navigation links, and surfacing verified Google reviews right beside your form routinely doubles conversion rates.',
      },
    ],
  },
  {
    slug: 'cgi-fooh-advertising-playbook',
    title: 'Why CGI & FOOH Ads Are Winning Attention Over Traditional Shoots',
    category: 'AI & CGI',
    date: 'Dec 06, 2026',
    readTime: '4 min read',
    author: 'Kabir Verma',
    image: CASE_STUDIES[2].image,
    layoutVariant: 'split-reading',
    excerpt:
      'Photorealistic 3D product drops and faux-out-of-home clips spark instant organic shares at a fraction of billboard budgets.',
    takeaways: [
      'Start with a believable real-world setting before introducing the surreal twist.',
      'Keep vertical CGI clips between 7 and 14 seconds for maximum replay rate.',
      'Always pair viral awareness clips with a direct retargeting offer.',
    ],
    sections: [
      {
        heading: 'Breaking Through Ad Blindness',
        body: 'Audiences instinctively scroll past polished stock commercials. CGI inserts the unexpected into familiar cityscapes, earning both organic shares and lower paid CPMs.',
      },
      {
        heading: 'From Viral Clip to Sales',
        body: 'Viewers who watch more than 50% of a CGI launch film make the highest-intent retargeting pool for follow-up product and discount ads.',
      },
    ],
  },
  {
    slug: 'instagram-reels-hooks-that-convert',
    title: '10 Instagram Reels Hook Formulas That Drive Qualified DMs',
    category: 'SOCIAL',
    date: 'Nov 29, 2026',
    readTime: '5 min read',
    author: 'Ananya Nair',
    image: VIRAL_REELS[0].image,
    layoutVariant: 'editorial',
    excerpt:
      'Views mean little if nobody enquires. Use these proven opening hooks and CTA structures to turn Reels into inbound pipeline.',
    takeaways: [
      'Call out a specific audience problem in the first 1.5 seconds.',
      'Add crisp on-screen captions for silent scrollers.',
      'End with a single keyword DM trigger tied to a helpful resource.',
    ],
    sections: [
      {
        heading: 'Hook, Value, Trigger',
        body: 'The highest-converting business Reels skip long introductions. Open immediately with the transformation or mistake, deliver one sharp takeaway, and ask viewers to comment or DM a simple keyword.',
      },
      {
        heading: 'Consistency Over Perfection',
        body: 'Posting three well-structured, insight-packed Reels every week beats spending an entire month over-producing a single brand film.',
      },
    ],
  },
  {
    slug: 'whatsapp-automation-for-indian-d2c',
    title: 'Bulk WhatsApp API: Turning Enquiries Into Repeat Revenue',
    category: 'GROWTH',
    date: 'Nov 22, 2026',
    readTime: '6 min read',
    author: 'Arjun Rao',
    image: VIRAL_REELS[1].image,
    layoutVariant: 'magazine',
    excerpt:
      'With 530M+ users in India, verified WhatsApp workflows routinely achieve 90%+ open rates for reminders, carts, and offers.',
    takeaways: [
      'Always use the official WhatsApp Business API to protect number reputation.',
      'Segment broadcasts by purchase history instead of blasting your entire list.',
      'Automate instant welcome replies within 10 seconds of form submission.',
    ],
    sections: [
      {
        heading: 'Speed-to-Lead Wins the Deal',
        body: 'Indian buyers expect fast replies. Triggering a friendly WhatsApp greeting the moment someone submits a Meta or Google lead form boosts qualification rates sharply.',
      },
      {
        heading: 'High-ROI Broadcasts Without Spam',
        body: 'Cap promotional broadcasts, lead with genuine value or early-access drops, and include a clear one-tap opt-out to keep quality scores high.',
      },
    ],
  },
  {
    slug: 'redesigning-website-without-losing-seo',
    title: 'How to Redesign Your Website Without Losing Google Rankings',
    category: 'SEO',
    date: 'Nov 14, 2026',
    readTime: '7 min read',
    author: 'Vikram Mehta',
    image: officeStrategist,
    layoutVariant: 'split-reading',
    excerpt:
      'A fresh visual overhaul can accidentally tank organic traffic if you skip redirects, metadata parity, and Core Web Vitals checks.',
    takeaways: [
      'Export and map every legacy URL with clean 301 redirects before launch.',
      'Preserve heading hierarchy (H1/H2), title tags, and structured schema.',
      'Monitor Search Console daily for 14 days post-launch.',
    ],
    sections: [
      {
        heading: 'The Pre-Launch SEO Checklist',
        body: 'Before pushing a single pixel live, crawl your existing site to catalog top-performing URLs, backlinks, and keyword rankings so nothing gets orphaned.',
      },
      {
        heading: 'Post-Launch Speed Gains',
        body: 'Modern React and optimized WebP/AVIF pipelines make your new site faster on mobile—giving Google a strong quality signal once redirects settle.',
      },
    ],
  },
  {
    slug: 'brand-identity-pricing-power',
    title: 'How Luxury Branding Directly Increases Your Pricing Power',
    category: 'SOCIAL',
    date: 'Nov 07, 2026',
    readTime: '5 min read',
    author: 'Ananya Nair',
    image: CASE_STUDIES[0].image,
    layoutVariant: 'editorial',
    excerpt:
      'Customers judge value in milliseconds. Distinctive typography, cohesive imagery, and sharp messaging move you out of price wars.',
    takeaways: [
      'Visual consistency across website, deck, and Instagram builds instant trust.',
      'Choose a restrained, unmistakable color system and stick to it.',
      'Invest in original studio photography over generic stock templates.',
    ],
    sections: [
      {
        heading: 'Perception Shapes Margin',
        body: 'Two businesses offering the exact same product rarely charge the same price. The one that looks intentional, refined, and cohesive earns buyer confidence before the first sales call.',
      },
      {
        heading: 'Building a Repeatable Brand System',
        body: 'A strong brand book isn’t just a logo file—it gives your marketing, sales, and product teams clear templates so every touchpoint feels unmistakably yours.',
      },
    ],
  },
  {
    slug: 'ai-assisted-video-production-workflow',
    title: 'Inside Our AI-Assisted Video Production Workflow in Bengaluru',
    category: 'AI & CGI',
    date: 'Oct 30, 2026',
    readTime: '4 min read',
    author: 'Kabir Verma',
    image: officeFilmmaker,
    layoutVariant: 'magazine',
    excerpt:
      'How human art direction combined with modern AI tools helps us ship 3× more campaign variations without sacrificing cinema quality.',
    takeaways: [
      'Always anchor AI visuals with human scripting, lighting notes, and brand taste.',
      'Use AI for rapid hook/environment variants and regional language dubs.',
      'Keep final color grading and sound design in-house for a cohesive finish.',
    ],
    sections: [
      {
        heading: 'Speed Without Generic Output',
        body: 'AI shouldn’t replace creative directors—it removes repetitive production bottlenecks so our team spends more time perfecting storytelling and pacing.',
      },
      {
        heading: 'Multilingual Scale Across India',
        body: 'One flagship shoot can now be localized cleanly into English, Kannada, Hindi, Tamil, and Telugu for hyper-relevant regional ad performance.',
      },
    ],
  },
  {
    slug: 'choosing-right-crm-for-growing-teams',
    title: 'Choosing the Right CRM & Sales Tracking Stack for Growing Teams',
    category: 'TECH',
    date: 'Oct 21, 2026',
    readTime: '6 min read',
    author: 'Rohan Sharma',
    image: CASE_STUDIES[3].image,
    layoutVariant: 'split-reading',
    excerpt:
      'Spreadsheets break once you hit 50 leads a week. Compare off-the-shelf CRMs vs. custom lightweight pipelines built for your team.',
    takeaways: [
      'Pick a CRM your sales reps will actually update daily on mobile.',
      'Automate source tagging (UTM + campaign) on every inbound lead.',
      'Review lead-to-deal conversion speed every single Monday.',
    ],
    sections: [
      {
        heading: 'Off-the-Shelf vs. Custom CRM',
        body: 'Fast-moving teams often start with HubSpot, Zoho, or LeadSquared. When per-seat fees bloat or workflows get highly specific, a custom Rego Tech CRM pays for itself quickly.',
      },
      {
        heading: 'Connecting Marketing to Revenue',
        body: 'Once every call, WhatsApp chat, and web form logs cleanly into one pipeline, budgeting decisions shift from guesswork to pure math.',
      },
    ],
  },
];

export function getBlogPost(slug) {
  return BLOG_POSTS.find((post) => post.slug === slug) || BLOG_POSTS[0];
}
