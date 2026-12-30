import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Sparkles, X } from 'lucide-react';
import reegoMascot from '../assets/reego-mascot.jpg';

const WHATSAPP_URL = 'https://wa.me/917411909493';

/**
 * Editable FAQ knowledge base for ASK REEGO.
 * Swap in final client-drafted content here anytime.
 */
const REEGO_FAQS = [
  {
    id: 'services',
    question: 'What services does Regortz offer?',
    keywords: ['service', 'offer', 'do', 'marketing', 'tech', 'social', 'growth', 'ads', 'website', 'cgi'],
    answer:
      'Regortz works across 3 core pillars:\n• REGO GROWTH — Meta, Google, LinkedIn & AI Ads, CRM Integration, Sales Tracking, Bulk WhatsApp & SMS\n• REGO TECH — Single Page Sites, Landing Pages, Websites, Apps, CRMs, SaaS & E-Commerce\n• REGO SOCIAL — Social Media, Branding, Original Content, CGI Ads & AI-Assisted Video',
  },
  {
    id: 'pricing',
    question: 'How much do your services cost?',
    keywords: ['cost', 'price', 'pricing', 'budget', 'charge', 'fee', 'package', 'quote'],
    answer:
      'Pricing depends on your goals, platforms, and scope. We offer flexible monthly retainers and custom project packages — starting with a free strategy audit so you only invest in what drives ROI.',
  },
  {
    id: 'results',
    question: 'How long does it take to see results?',
    keywords: ['long', 'time', 'result', 'fast', 'week', 'month', 'timeline', 'when'],
    answer:
      'Paid campaigns (Meta, Google & WhatsApp) typically start generating qualified enquiries within 1–3 weeks after launch. Organic social authority and SEO compound over 3–6 months.',
  },
  {
    id: 'social',
    question: 'What is included in Social Media Management?',
    keywords: ['social', 'instagram', 'reel', 'content', 'post', 'manage', 'youtube'],
    answer:
      'Everything end-to-end: monthly strategy, content calendar, static & carousel design, Reels scripting/editing, captions, scheduling, community management, and monthly performance reports.',
  },
  {
    id: 'location',
    question: 'Where is Regortz located?',
    keywords: ['where', 'location', 'office', 'bengaluru', 'bangalore', 'address', 'city', 'india'],
    answer:
      'Our creative studio is based in Bengaluru, India — and we partner with ambitious startups, D2C brands, and enterprises across India and globally.',
  },
  {
    id: 'contact',
    question: 'How can I book a call or get started?',
    keywords: ['book', 'call', 'start', 'contact', 'audit', 'hire', 'project', 'talk', 'whatsapp'],
    answer:
      'Tap the WhatsApp button below to chat with our team instantly, or visit the Contact page to request a free tailored growth roadmap in under 24 hours!',
  },
];

function findBestAnswer(input) {
  const lower = input.toLowerCase();
  let best = null;
  let bestScore = 0;

  for (const faq of REEGO_FAQS) {
    let score = 0;
    for (const kw of faq.keywords) {
      if (lower.includes(kw)) score += 1;
    }
    if (score > bestScore) {
      bestScore = score;
      best = faq;
    }
  }

  return best;
}

export default function ReegoChatbot({ visible = true }) {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    {
      id: 'welcome',
      sender: 'reego',
      text: "Hey! I'm Reego, your Regortz mascot & FAQ guide. Pick a quick question below or type your own!",
    },
  ]);
  const endRef = useRef(null);

  useEffect(() => {
    if (open) {
      endRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, open]);

  const askFaq = (faq) => {
    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, sender: 'user', text: faq.question },
      { id: `r-${Date.now() + 1}`, sender: 'reego', text: faq.answer },
    ]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;
    setInput('');

    const matched = findBestAnswer(trimmed);
    const reply = matched
      ? matched.answer
      : "Great question! I'm still learning that one. Tap below to chat directly with our Bengaluru team on WhatsApp for an instant answer.";

    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, sender: 'user', text: trimmed },
      { id: `r-${Date.now() + 1}`, sender: 'reego', text: reply, showWhatsapp: !matched },
    ]);
  };

  if (!visible) return null;

  return (
    <div
      className="fixed bottom-[calc(14px+env(safe-area-inset-bottom,0px))] left-[calc(14px+env(safe-area-inset-left,0px))] sm:left-auto sm:bottom-[calc(84px+env(safe-area-inset-bottom,0px))] sm:right-[calc(18px+env(safe-area-inset-right,0px))] z-[48] flex flex-col items-start sm:items-end gap-3"
      style={{ fontFamily: "'Outfit', 'Satoshi', sans-serif" }}
    >
      {/* Chat Window */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="reego-chat-window"
            initial={{ opacity: 0, y: 18, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.94 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="w-[min(92vw,370px)] h-[min(70svh,520px)] rounded-[22px] bg-white border border-[#131313]/15 shadow-[0_26px_70px_rgba(0,0,0,0.28)] flex flex-col overflow-hidden"
            role="dialog"
            aria-label="Ask Reego FAQ Chatbot"
          >
            {/* Header */}
            <div className="bg-[#0B0B0D] text-white px-4 py-3.5 flex items-center justify-between gap-3 border-b-2 border-[#FFCC00] shrink-0">
              <div className="flex items-center gap-3 min-w-0">
                <div className="relative shrink-0">
                  <img
                    src={reegoMascot}
                    alt="Reego mascot"
                    className="w-11 h-11 rounded-full object-cover object-top border-2 border-[#FFCC00] bg-[#EFECE3]"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-[#25D366] border-2 border-[#0B0B0D]"
                  />
                </div>
                <div className="min-w-0">
                  <h3 className="text-[15px] font-extrabold tracking-[0.02em] leading-tight flex items-center gap-1.5">
                    <span>ASK REEGO</span>
                    <Sparkles size={13} className="text-[#FFCC00]" />
                  </h3>
                  <p className="text-[11px] font-medium text-[#FFCC00]">
                    Online · Regortz FAQ Guide
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close Ask Reego chat"
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#FFCC00] text-white hover:text-[#131313] flex items-center justify-center transition-colors cursor-pointer shrink-0"
              >
                <X size={16} strokeWidth={2.5} />
              </button>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto px-3.5 py-4 space-y-3 bg-[#FAF9F5]">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex items-end gap-2 ${
                    msg.sender === 'user' ? 'justify-end' : 'justify-start'
                  }`}
                >
                  {msg.sender === 'reego' && (
                    <img
                      src={reegoMascot}
                      alt=""
                      className="w-7 h-7 rounded-full object-cover object-top border border-[#FFCC00] shrink-0"
                    />
                  )}

                  <div
                    className={`max-w-[82%] rounded-[16px] px-3.5 py-2.5 text-[13px] leading-[1.52] whitespace-pre-line shadow-sm ${
                      msg.sender === 'user'
                        ? 'bg-[#131313] text-[#FFCC00] font-semibold rounded-br-[4px]'
                        : 'bg-white text-[#131313] border border-[#131313]/10 rounded-bl-[4px]'
                    }`}
                  >
                    <p>{msg.text}</p>
                    {msg.showWhatsapp && (
                      <a
                        href={WHATSAPP_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2.5 inline-flex items-center justify-center rounded-full bg-[#25D366] text-white px-3.5 py-1.5 text-[11px] font-bold hover:opacity-90 transition-opacity"
                      >
                        Chat on WhatsApp &rarr;
                      </a>
                    )}
                  </div>
                </div>
              ))}

              {/* Quick FAQ Chips */}
              <div className="pt-2">
                <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#69727D] mb-2 px-1">
                  Popular FAQs
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {REEGO_FAQS.map((faq) => (
                    <button
                      key={faq.id}
                      type="button"
                      onClick={() => askFaq(faq)}
                      className="text-left rounded-full bg-white hover:bg-[#FFCC00] text-[#131313] border border-[#131313]/14 hover:border-[#FFCC00] px-3 py-1.5 text-[11.5px] font-semibold transition-all duration-150 cursor-pointer shadow-[0_2px_6px_rgba(0,0,0,0.03)]"
                    >
                      {faq.question}
                    </button>
                  ))}
                </div>
              </div>

              <div ref={endRef} />
            </div>

            {/* Input Footer */}
            <form
              onSubmit={handleSubmit}
              className="p-2.5 bg-white border-t border-[#131313]/10 flex items-center gap-2 shrink-0"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask Reego a question..."
                className="flex-1 min-w-0 rounded-full bg-[#F5F4EE] border border-[#131313]/12 focus:border-[#FFCC00] focus:outline-none px-4 py-2 text-[13px] text-[#131313] placeholder:text-[#69727D]"
              />
              <button
                type="submit"
                aria-label="Send message"
                className="w-9 h-9 rounded-full bg-[#131313] hover:bg-[#FFCC00] text-[#FFCC00] hover:text-[#131313] flex items-center justify-center transition-colors shrink-0 cursor-pointer"
              >
                <Send size={15} strokeWidth={2.4} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating ASK REEGO Mascot Launcher Button */}
      <motion.button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={open ? 'Close Ask Reego chatbot' : 'Open Ask Reego chatbot'}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        whileHover={{ scale: 1.05, y: -1 }}
        whileTap={{ scale: 0.96 }}
        className="group relative flex items-center gap-2 rounded-full bg-gradient-to-r from-[#08080A] via-[#161209] to-[#08080A] border border-[#FFCC00]/80 hover:border-[#FFCC00] shadow-[0_8px_22px_rgba(0,0,0,0.34),0_0_14px_rgba(255,204,0,0.18)] p-1 sm:pr-3 cursor-pointer transition-shadow duration-300"
      >
        <div className="relative shrink-0">
          <img
            src={reegoMascot}
            alt="Ask Reego"
            className="w-10 h-10 rounded-full object-cover object-top bg-[#EFECE3] ring-1 ring-[#FFCC00]/50"
          />
          <span
            aria-hidden="true"
            className="absolute bottom-0 right-0 flex h-2.5 w-2.5"
          >
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#25D366] opacity-60" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#25D366] border border-[#0B0B0D]" />
          </span>
        </div>

        <span className="hidden sm:inline text-[11px] font-extrabold uppercase tracking-[0.1em] text-[#FFCC00] whitespace-nowrap">
          Ask Reego
        </span>
      </motion.button>
    </div>
  );
}
