'use client';

import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { Container } from '@/components/ui/container';

export function Hero() {
  const scope = useRef<HTMLDivElement>(null);
  const t = useTranslations('Hero') as (key: string) => string;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.hero-el', {
          y: 24,
          opacity: 0,
          duration: 0.5,
          stagger: 0.06,
          ease: 'power2.out',
        });
      });
      return () => mm.revert();
    },
    { scope },
  );

  return (
    <section ref={scope} className="relative overflow-hidden bg-[#050505]">
      <Container>
        <div className="grid gap-8 py-12 md:grid-cols-2 md:py-20 items-center">
          <div className="flex flex-col justify-center">
            <p className="hero-el font-anton uppercase tracking-widest text-[#39FF14] text-xs md:text-sm">
              {t('badge')}
            </p>
            <h1 className="hero-el mt-3 font-[Barlow_Condensed] font-black italic uppercase leading-tight text-[#F5F5F5] md:text-6xl">
              {t('title')}
            </h1>
            <p className="hero-el mt-4 font-inter text-[#A1A1AA] text-sm md:text-base">
              {t('date')}
            </p>
            <div className="hero-el mt-6 flex flex-wrap gap-3">
              <Link
                href="/events/seri-pembuka-road-race-2026"
                className="rounded bg-[#39FF14] px-5 py-2.5 text-sm font-medium text-black min-h-[44px] min-w-[44px]"
              >
                {t('buyTickets')}
              </Link>
              <Link
                href="/events/seri-pembuka-road-race-2026"
                className="rounded border border-[#39FF14] px-5 py-2.5 text-sm font-medium text-[#39FF14] min-h-[44px] min-w-[44px]"
              >
                {t('enterRace')}
              </Link>
            </div>
          </div>
          <div className="hero-el flex items-center justify-center">
            <svg viewBox="0 0 400 300" className="w-full max-w-md" aria-hidden="true">
              <rect width="400" height="300" fill="#161616" />
              <path d="M40 260 L120 80 L280 80 L360 260" stroke="#39FF14" strokeWidth="2" fill="none" />
              <circle cx="200" cy="170" r="40" fill="none" stroke="#292929" strokeWidth="2" />
            </svg>
          </div>
        </div>
      </Container>
    </section>
  );
}
