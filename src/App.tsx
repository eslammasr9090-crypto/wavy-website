/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { ArrowUpLeft, ArrowUpRight, Globe } from 'lucide-react';
import { LINKS, UI_COPY, type Language } from './data/content';
import { WavyCompactMark, WavyHeroLogo } from './components/WavyLogo';
import { ServiceMarquee } from './components/ServiceMarquee';
import {
  FacebookIcon,
  InstagramIcon,
  TikTokIcon,
  WhatsAppIcon,
} from './components/SocialIcons';

export default function App() {
  const [lang, setLang] = useState<Language>('ar');
  const copy = UI_COPY[lang];
  const isRtl = lang === 'ar';

  useEffect(() => {
    const html = document.documentElement;
    html.lang = lang;
    html.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title =
      lang === 'ar'
        ? 'Wavy — للطباعة والتسويق | Printing and Marketing'
        : 'Wavy — Printing and Marketing';
  }, [lang]);

  const toggleLanguage = () => {
    setLang((prev) => (prev === 'ar' ? 'en' : 'ar'));
  };

  const socialLinks = [
    {
      id: 'facebook',
      name: copy.facebookName,
      handle: 'Wavyagency10',
      href: LINKS.facebook,
      Icon: FacebookIcon,
    },
    {
      id: 'tiktok',
      name: copy.tiktokName,
      handle: '@wavy.agency',
      href: LINKS.tiktok,
      Icon: TikTokIcon,
    },
    {
      id: 'instagram',
      name: copy.instagramName,
      handle: '@wavyagency10',
      href: LINKS.instagram,
      Icon: InstagramIcon,
    },
  ];

  const ExternalArrow = isRtl ? ArrowUpLeft : ArrowUpRight;

  return (
    <div className="min-h-screen w-full bg-black text-white">
      {/* Sticky top bar with persistent WhatsApp button */}
      <header className="sticky top-0 z-40 w-full border-b border-white/10 bg-black/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-3 sm:gap-6 px-4 sm:px-8">
          <a
            href="#top"
            className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D91A24] rounded-md whitespace-nowrap shrink-0"
          >
            <WavyCompactMark />
          </a>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <a
              href={LINKS.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={copy.whatsappCta}
              className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-lg bg-[#25D366] px-3.5 sm:px-5 py-2 text-xs sm:text-sm font-bold text-[#041E0F] transition-colors duration-200 hover:bg-[#20BD5A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2 focus-visible:ring-offset-black whitespace-nowrap shrink-0"
            >
              <WhatsAppIcon className="h-4 w-4 shrink-0" />
              <span className="hidden sm:inline">{copy.whatsappCta}</span>
              <span className="sm:hidden">{copy.whatsappShort}</span>
            </a>

            <button
              type="button"
              onClick={toggleLanguage}
              aria-label={copy.langToggleLabel}
              className="inline-flex min-h-[40px] items-center gap-1.5 sm:gap-2 rounded-lg border border-white/15 bg-black px-3 sm:px-3.5 py-2 text-xs sm:text-sm font-semibold text-white transition-colors duration-200 hover:border-[#D91A24] hover:text-[#D91A24] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D91A24] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Globe className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{copy.langToggle}</span>
            </button>
          </div>
        </div>
      </header>

      <main id="top">
        {/* 1. Centered Animated Hero Logo on Pure Black */}
        <section
          aria-label="Wavy — Printing and Marketing"
          className="relative flex min-h-[calc(100svh-4rem)] max-h-[820px] w-full flex-col items-center justify-center px-6 py-14 sm:py-20 overflow-hidden"
        >
          <WavyHeroLogo />
          <h1 className="sr-only">Wavy — Printing and Marketing</h1>
          <p className="wavy-fade-up mt-6 text-sm sm:text-base font-medium tracking-wide text-white/60 text-center">
            {copy.heroTagline}
          </p>
        </section>

        {/* 2. Services Marquee (The ONLY place services appear) */}
        <ServiceMarquee lang={lang} />

        {/* 3. Social Media Showcase Links */}
        <section
          aria-label={copy.socialLabel}
          className="mx-auto flex w-full max-w-[960px] flex-col items-center px-5 sm:px-8 py-20 sm:py-24 text-center"
        >
          <div className="w-full max-w-[820px]">
            <div className="mx-auto mb-3.5 h-px w-10 bg-[#D91A24]" aria-hidden="true" />
            <h2 className="mb-8 text-xl sm:text-2xl font-bold tracking-tight text-white">
              {copy.socialLabel}
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {socialLinks.map(({ id, name, handle, href, Icon }) => (
                <a
                  key={id}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-4 rounded-2xl border border-white/12 bg-[#0A0A0A] p-4 sm:p-5 text-start transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D91A24] hover:bg-[#130507] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D91A24] focus-visible:ring-offset-2 focus-visible:ring-offset-black"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-black text-white transition-colors duration-200 group-hover:border-[#D91A24]/60 group-hover:text-[#D91A24]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <div className="text-base font-semibold text-white truncate transition-colors duration-200 group-hover:text-[#D91A24]">
                        {name}
                      </div>
                      <div
                        dir="ltr"
                        className={`mt-0.5 text-xs text-white/55 truncate ${
                          isRtl ? 'text-right' : 'text-left'
                        }`}
                      >
                        {handle}
                      </div>
                    </div>
                  </div>

                  <ExternalArrow
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0 text-white/40 transition-all duration-200 group-hover:text-[#D91A24] group-hover:-translate-y-0.5"
                  />
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Simple Footer */}
      <footer className="w-full border-t border-white/10 bg-[#050505]">
        <div className="mx-auto flex max-w-[1200px] flex-col sm:flex-row items-center justify-between gap-6 px-5 sm:px-8 py-9">
          <div className="flex flex-col items-center sm:items-start gap-1.5 text-center sm:text-start">
            <WavyCompactMark />
            <p className="text-xs sm:text-sm text-white/55">
              {copy.footerTagline}
            </p>
          </div>

          <div className="flex items-center gap-3">
            {socialLinks.map(({ id, name, href, Icon }) => (
              <a
                key={id}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={name}
                title={name}
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-black text-white/80 transition-colors duration-200 hover:border-[#D91A24] hover:text-[#D91A24] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D91A24]"
              >
                <Icon className="h-5 w-5" />
              </a>
            ))}
          </div>
        </div>
        <div className="border-t border-white/5 py-4 text-center text-xs text-white/40">
          © {new Date().getFullYear()} {copy.footerBrand} · {copy.copyright}
        </div>
      </footer>
    </div>
  );
}
