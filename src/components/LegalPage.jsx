import { useEffect, useState } from 'react';
import { ArrowUpRight, FileText, Mail, ShieldCheck } from 'lucide-react';
import HeroDodecahedrons from './HeroDodecahedrons';
import { BRAND } from '../assets/assetsConfig';

const LEGAL_CONTENT = {
  privacy: {
    badge: 'Privacy & Data Protection',
    title: 'Privacy Policy',
    highlight: 'Policy',
    titlePrefix: 'Privacy ',
    updated: 'December 2026',
    intro:
      'Your trust matters. This Privacy Policy explains how Regortz Digital Media collects, uses, protects, and handles your personal information when you visit our website or engage our services.',
    otherLabel: 'Read Terms & Conditions',
    otherHref: '#/terms-and-conditions',
    Icon: ShieldCheck,
    sections: [
      {
        id: 'information-we-collect',
        title: 'Information We Collect',
        body: [
          'When you submit a contact form, request an audit, apply for a role, or communicate with our team, we may collect your name, email address, phone number, company name, website URL, and project requirements.',
          'We also collect non-personal technical data such as browser type, device information, referring URLs, and approximate location to improve website performance and user experience.',
        ],
      },
      {
        id: 'how-we-use-information',
        title: 'How We Use Your Information',
        body: [
          'To respond promptly to enquiries, prepare tailored proposals, and deliver requested digital marketing, technology, or creative services.',
          'To analyze website performance, optimize campaign effectiveness, maintain security, and comply with applicable Indian and international legal obligations.',
        ],
      },
      {
        id: 'cookies-and-analytics',
        title: 'Cookies & Analytics',
        body: [
          'Our site may use essential cookies and privacy-conscious analytics tools (such as Google Analytics or Meta Pixel) to understand how visitors interact with our pages and to improve relevance.',
          'You can control or disable cookies at any time through your browser settings. Note that disabling certain cookies may affect site functionality.',
        ],
      },
      {
        id: 'data-sharing',
        title: 'Information Sharing & Third Parties',
        body: [
          'We never sell, rent, or trade your personal information to third parties. Data may be shared strictly with trusted infrastructure, CRM, email, or advertising platforms required to execute your requested services.',
          'All third-party partners are expected to maintain industry-standard confidentiality and security safeguards.',
        ],
      },
      {
        id: 'data-security',
        title: 'Data Security & Retention',
        body: [
          'We implement reasonable administrative, technical, and physical measures to protect your personal data against unauthorized access, alteration, or disclosure.',
          'We retain personal information only for as long as necessary to fulfill the purposes outlined in this policy or as required by law.',
        ],
      },
      {
        id: 'your-rights',
        title: 'Your Rights & Choices',
        body: [
          'You may request access to, correction of, or deletion of your personal information held by us at any time by contacting our studio directly.',
          'You may also opt out of any marketing communications or newsletters by emailing us or using the unsubscribe link provided.',
        ],
      },
    ],
  },
  terms: {
    badge: 'Legal Agreement',
    title: 'Terms & Conditions',
    highlight: 'Conditions',
    titlePrefix: 'Terms & ',
    updated: 'December 2026',
    intro:
      'Please read these Terms & Conditions carefully before using the Regortz Digital Media website or engaging our studio for marketing, technology, or creative production services.',
    otherLabel: 'Read Privacy Policy',
    otherHref: '#/privacy-policy',
    Icon: FileText,
    sections: [
      {
        id: 'acceptance',
        title: 'Acceptance of Terms',
        body: [
          'By accessing or using this website, you agree to be bound by these Terms & Conditions and our Privacy Policy. If you do not agree with any part of these terms, please discontinue use of the site.',
        ],
      },
      {
        id: 'services-scope',
        title: 'Services & Project Scope',
        body: [
          'All services — including REGO GROWTH (performance marketing & AI ads), REGO TECH (websites, apps, SaaS & CRMs), and REGO SOCIAL (branding, content & CGI production) — are governed by individual proposals, Statements of Work (SOWs), or retainer agreements.',
          'Any deliverables outside the agreed scope will be quoted and approved separately before execution.',
        ],
      },
      {
        id: 'intellectual-property',
        title: 'Intellectual Property Rights',
        body: [
          'All website content, branding, visuals, copy, code, and creative assets displayed on this site are the intellectual property of Regortz Digital Media or our licensed partners.',
          'Upon full payment for client engagements, ownership of agreed final deliverables transfers to the client as specified in the project agreement, while Regortz retains the right to showcase completed work in our portfolio unless a written NDA states otherwise.',
        ],
      },
      {
        id: 'payments-and-timelines',
        title: 'Payments, Billing & Timelines',
        body: [
          'Project timelines depend on timely client feedback, approvals, and asset delivery. Delays in approvals may shift delivery milestones accordingly.',
          'Invoices are payable according to the schedule agreed in the proposal or contract. Third-party ad spend, hosting, software licenses, and stock assets are billed separately unless explicitly included.',
        ],
      },
      {
        id: 'limitation-of-liability',
        title: 'Limitation of Liability',
        body: [
          'While we strive for exceptional performance and measurable results, digital marketing outcomes depend on market conditions, platform algorithms, and audience behavior. Regortz does not guarantee specific revenue or ranking outcomes.',
          'To the fullest extent permitted by law, Regortz Digital Media shall not be liable for any indirect, incidental, or consequential damages arising from the use of our website or services.',
        ],
      },
      {
        id: 'governing-law',
        title: 'Governing Law & Jurisdiction',
        body: [
          'These Terms & Conditions are governed by and construed in accordance with the laws of India. Any disputes shall be subject to the exclusive jurisdiction of the courts in Bengaluru, Karnataka.',
        ],
      },
    ],
  },
};

export default function LegalPage({ type = 'privacy', onNavigate }) {
  const doc = LEGAL_CONTENT[type] || LEGAL_CONTENT.privacy;
  const Icon = doc.Icon;
  const [activeId, setActiveId] = useState(doc.sections[0].id);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setActiveId(doc.sections[0].id);
  }, [type, doc.sections]);

  const scrollToSection = (id) => {
    setActiveId(id);
    const el = document.getElementById(`legal-${id}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div
      className="bg-white text-[#131313] min-h-screen"
      style={{ fontFamily: "'Outfit', 'Satoshi', sans-serif" }}
    >
      {/* 1. LUXURY BLACK & GOLD HERO */}
      <section
        aria-label={doc.title}
        className="relative overflow-hidden pt-[112px] pb-12 sm:pt-[152px] sm:pb-16 text-center"
        style={{
          background: 'linear-gradient(125deg, #050506 0%, #141005 55%, #261C03 100%)',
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
          className="pointer-events-none absolute left-1/2 -top-24 -translate-x-1/2 w-[560px] h-[300px] rounded-full bg-[#FFCC00]/22 blur-[110px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#FFCC00]/0 via-[#FFCC00]/80 to-[#FFCC00]/0"
        />
        <HeroDodecahedrons />

        <div className="relative z-10 w-full max-w-[920px] mx-auto px-4 sm:px-8">
          <div className="inline-flex items-center gap-2 text-[11px] sm:text-[12px] font-bold uppercase tracking-[0.22em] text-white/65 mb-4">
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
            <span className="text-[#FFCC00]">{doc.title}</span>
          </div>

          <h1 className="text-[clamp(2.1rem,6vw,4.4rem)] font-extrabold tracking-[-0.03em] leading-[1.03] text-white uppercase">
            {doc.titlePrefix}
            <span className="text-[#FFCC00]">{doc.highlight}</span>
          </h1>

          <p className="mt-4 text-[14.5px] sm:text-[16.5px] font-light leading-[1.68] text-white/78 max-w-2xl mx-auto">
            {doc.intro}
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/[0.08] border border-[#FFCC00]/40 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#FFCC00]">
              <Icon size={13} strokeWidth={2.3} />
              <span>{doc.badge}</span>
            </span>
            <span className="inline-flex items-center rounded-full bg-white/[0.06] border border-white/15 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-white/80">
              Last Updated: {doc.updated}
            </span>
          </div>
        </div>
      </section>

      {/* 2. EDITORIAL CONTENT + STICKY TOC */}
      <section className="bg-[#FAF9F5] py-12 sm:py-20">
        <div className="w-full max-w-[1260px] mx-auto px-4 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Sticky Left Table of Contents */}
            <aside className="lg:col-span-4 lg:sticky lg:top-[96px]">
              <div className="rounded-[20px] bg-white border border-[#131313]/10 shadow-[0_12px_34px_rgba(19,19,19,0.05)] p-5 sm:p-6">
                <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#B88200] mb-4">
                  On This Page
                </p>
                <nav aria-label="Document sections" className="space-y-1">
                  {doc.sections.map((section, idx) => {
                    const active = activeId === section.id;
                    return (
                      <button
                        key={section.id}
                        type="button"
                        onClick={() => scrollToSection(section.id)}
                        className={`w-full text-left flex items-center gap-3 rounded-[10px] px-3 py-2.5 text-[13.5px] font-semibold transition-all duration-200 cursor-pointer ${
                          active
                            ? 'bg-[#131313] text-[#FFCC00]'
                            : 'text-[#131313]/75 hover:bg-[#FFF8DC] hover:text-[#131313]'
                        }`}
                      >
                        <span
                          className={`text-[11px] font-bold ${
                            active ? 'text-[#FFCC00]' : 'text-[#C89300]'
                          }`}
                        >
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span className="truncate">{section.title}</span>
                      </button>
                    );
                  })}
                </nav>

                <div className="mt-5 pt-5 border-t border-[#131313]/10">
                  <a
                    href={doc.otherHref}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate?.(doc.otherHref);
                    }}
                    className="group flex items-center justify-between gap-2 rounded-[12px] bg-[#FAF9F5] border border-[#131313]/12 hover:border-[#FFCC00] hover:bg-[#FFFDF4] px-4 py-3 text-[12.5px] font-bold text-[#131313] transition-all"
                  >
                    <span>{doc.otherLabel}</span>
                    <ArrowUpRight
                      size={15}
                      strokeWidth={2.4}
                      className="text-[#C89300] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                    />
                  </a>
                </div>
              </div>
            </aside>

            {/* Right: Numbered Legal Cards */}
            <div className="lg:col-span-8 space-y-5">
              {doc.sections.map((section, idx) => (
                <article
                  key={section.id}
                  id={`legal-${section.id}`}
                  onMouseEnter={() => setActiveId(section.id)}
                  className="scroll-mt-[100px] rounded-[20px] bg-white border border-[#131313]/10 hover:border-[#FFCC00]/80 shadow-[0_10px_28px_rgba(19,19,19,0.04)] p-6 sm:p-8 transition-colors duration-200"
                >
                  <div className="flex items-center gap-3.5 mb-3.5">
                    <span className="w-9 h-9 rounded-full bg-[#FFF8DC] border border-[#FFCC00]/45 text-[#A67800] text-[12px] font-extrabold flex items-center justify-center shrink-0">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <h2 className="text-[1.2rem] sm:text-[1.4rem] font-extrabold tracking-[-0.015em] text-[#131313]">
                      {section.title}
                    </h2>
                  </div>

                  <div className="space-y-3 pl-0 sm:pl-[50px]">
                    {section.body.map((paragraph, pIdx) => (
                      <p
                        key={pIdx}
                        className="text-[14px] sm:text-[15px] font-light leading-[1.75] text-[#2A2F36]"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </article>
              ))}

              {/* Contact Legal Box */}
              <div
                className="rounded-[22px] p-6 sm:p-8 text-white border border-[#FFCC00]/30 flex flex-col sm:flex-row sm:items-center justify-between gap-5"
                style={{
                  background: 'linear-gradient(125deg, #070708 0%, #1B1404 65%, #070708 100%)',
                }}
              >
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#FFCC00]">
                    Questions About This Policy?
                  </p>
                  <h3 className="mt-1.5 text-[1.25rem] sm:text-[1.45rem] font-extrabold">
                    Reach our Bengaluru studio
                  </h3>
                  <p className="mt-1 text-[13.5px] text-white/70">
                    For privacy requests or legal enquiries, email us directly.
                  </p>
                </div>

                <a
                  href={`mailto:${BRAND.email}`}
                  className="shrink-0 inline-flex items-center justify-center gap-2 rounded-full bg-[#FFCC00] hover:bg-white text-[#131313] px-6 py-3 text-[12px] font-extrabold uppercase tracking-[0.1em] transition-colors"
                >
                  <Mail size={15} strokeWidth={2.4} />
                  <span>{BRAND.email}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
