const CLIENT_LOGOS = Array.from({ length: 30 }, (_, i) => ({
  id: i + 1,
  src: `https://www.regortz.com/img/clients/${i + 1}.png`,
  alt: `Regortz client ${i + 1}`,
}));

export default function ClientsStrip() {
  const repeated = [...CLIENT_LOGOS, ...CLIENT_LOGOS];

  return (
    <section
      id="clients-worked-with"
      aria-label="Our Clients"
      className="relative bg-white py-6 sm:py-7 border-y border-[#131313]/10 overflow-hidden"
      style={{ fontFamily: "'Outfit', 'Satoshi', sans-serif" }}
    >
      {/* Section Heading & Subheading */}
      <div className="relative z-20 text-center max-w-2xl mx-auto px-4 sm:px-8 mb-4 sm:mb-5">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-[#131313]/15 bg-[#FFFDF4] mb-2.5">
          <span className="w-1.5 h-1.5 rotate-45 bg-[#FFCC00] border border-[#131313]/40 inline-block" />
          <span className="text-[10.5px] font-bold uppercase tracking-[0.22em] text-[#131313]">
            Trusted Partnerships
          </span>
        </div>

        <h2 className="text-[clamp(1.65rem,3.4vw,2.6rem)] font-extrabold tracking-[-0.025em] leading-[1.1] text-[#131313]">
          Our <span className="text-[#C89300]">Clients</span>
        </h2>

        <p className="mt-2 text-[13.5px] sm:text-[15.5px] font-light leading-[1.55] text-[#1F2124]/70">
          Proud to partner with ambitious startups, heritage brands, and industry leaders across
          India.
        </p>
      </div>

      {/* Subtle left & right fade masks */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-28 z-10 bg-gradient-to-r from-white to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-28 z-10 bg-gradient-to-l from-white to-transparent"
      />

      <div className="marquee-pause-hover relative w-full overflow-hidden">
        <div className="marquee-wrapper">
          <div
            className="marquee-track flex items-center"
            style={{ '--marquee-duration': '55s' }}
          >
            {repeated.map((client, idx) => (
              <div
                key={`${client.id}-${idx}`}
                className="flex items-center justify-center px-6 sm:px-12 md:px-16 py-3 shrink-0 select-none"
              >
                <img
                  src={client.src}
                  alt={client.alt}
                  loading="lazy"
                  decoding="async"
                  className="h-[68px] sm:h-[82px] md:h-[94px] w-auto max-w-[180px] sm:max-w-[210px] object-contain grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
