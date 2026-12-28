import { SERVICES, type Language } from '../data/content';

interface ServiceMarqueeProps {
  lang: Language;
}

export function ServiceMarquee({ lang }: ServiceMarqueeProps) {
  const items = SERVICES[lang];

  return (
    <section
      aria-label={lang === 'ar' ? 'خدماتنا' : 'Services'}
      className="relative w-full border-y border-white/10 bg-[#070707] py-5 sm:py-6 overflow-hidden"
    >
      <div className="marquee-viewport marquee-mask relative w-full overflow-hidden">
        <div className="marquee-track flex items-center">
          {[0, 1].map((copyIndex) => (
            <div
              key={`${lang}-${copyIndex}`}
              aria-hidden={copyIndex === 1}
              className="flex items-center shrink-0"
            >
              {items.map((service, idx) => (
                <div
                  key={`${copyIndex}-${idx}`}
                  className="flex items-center shrink-0"
                >
                  <span className="whitespace-nowrap px-4 sm:px-6 text-base sm:text-lg md:text-xl font-medium tracking-[0.01em] text-white/95">
                    {service}
                  </span>
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 shrink-0 rounded-full bg-[#D91A24]"
                  />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
