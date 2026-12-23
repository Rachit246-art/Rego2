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
      aria-label="Clients we have worked with"
      className="relative bg-white py-5 sm:py-6 border-y border-[#131313]/10 overflow-hidden"
      style={{ fontFamily: "'Outfit', 'Satoshi', sans-serif" }}
    >
      {/* Subtle left & right fade masks */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-12 sm:w-24 z-10 bg-gradient-to-r from-white to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-12 sm:w-24 z-10 bg-gradient-to-l from-white to-transparent"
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
                className="flex items-center justify-center px-6 sm:px-9 shrink-0 select-none"
              >
                <img
                  src={client.src}
                  alt={client.alt}
                  loading="lazy"
                  decoding="async"
                  className="h-12 sm:h-14 md:h-16 w-auto max-w-[165px] object-contain grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
