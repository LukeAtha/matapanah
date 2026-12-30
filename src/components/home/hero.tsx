'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { useTranslations, useLocale } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { Container } from '@/components/ui/container';
import { getPublishedEvents, getTiersByEvent } from '@/data/events';
import { formatDateTime } from '@/domain/format';
import { useTicket } from '@/features/account/ticket-provider';

export function Hero() {
  const scope = useRef<HTMLDivElement>(null);
  const t = useTranslations('Hero') as (key: string, opts?: Record<string, string | number>) => string;
  const locale = useLocale() as 'id' | 'en';
  const featured = getPublishedEvents().slice(0, 2);
  const [activeIndex, setActiveIndex] = useState(0);
  const [nowMs, setNowMs] = useState<number | null>(null);
  const activeEvent = featured[activeIndex] ?? featured[0];
  const { tickets } = useTicket();

  useEffect(() => {
    const id = setTimeout(() => setNowMs(Date.now()), 0);
    return () => clearTimeout(id);
  }, []);

  const daysToRace =
    activeEvent && nowMs !== null
      ? Math.max(0, Math.ceil((new Date(activeEvent.startAt).getTime() - nowMs) / (1000 * 60 * 60 * 24)))
      : 0;
  const vipTier = activeEvent ? getTiersByEvent(activeEvent.id).find((tr) => tr.id === 't2') : undefined;
  const vipSold = vipTier
    ? vipTier.sold +
      (nowMs !== null
        ? tickets
            .filter((tk) => tk.tierId === vipTier.id && tk.paymentStatus === 'paid')
            .reduce((s, tk) => s + tk.quantity, 0)
        : 0)
    : 0;
  const vipRemaining = vipTier ? Math.max(0, vipTier.capacity - vipSold) : 0;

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
    <section
      ref={scope}
      className="relative flex min-h-[520px] flex-col justify-between overflow-hidden border-b border-[#292929] bg-[#050505] md:min-h-[76vh]"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <Image
          src={activeIndex === 1 ? '/images/rider-1.jpg' : '/images/rider-4.jpg'}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#050505] via-[#050505]/80 to-[#050505]/30" />
      </div>

      <div className="relative z-10 flex flex-1 items-center py-12 md:py-20">
        <Container>
          <div className="max-w-3xl">
            <div className="hero-el mb-4 flex flex-wrap gap-2">
              {daysToRace > 0 && (
                <span className="rounded-sm border border-[#09AA9E] bg-[#050505]/90 px-3 py-1 font-[Rajdhani] text-xs font-bold uppercase tracking-wider tabular-nums text-[#09AA9E]">
                  {t('daysToRace', { days: daysToRace })}
                </span>
              )}
              {vipTier && (
                <span className="rounded-sm border border-[#292929] bg-[#161616]/90 px-3 py-1 font-[Rajdhani] text-xs font-bold uppercase tracking-wider tabular-nums text-[#F5F5F5]">
                  {t('vipRemaining', { remaining: vipRemaining, capacity: vipTier.capacity })}
                </span>
              )}
            </div>
            <h1 className="hero-el font-anton text-[clamp(2.75rem,7vw,5.25rem)] uppercase leading-[1.04] tracking-[-0.02em] text-[#F5F5F5]">
              {activeEvent ? activeEvent.title[locale] : t('title')}
            </h1>
            <p className="hero-el mt-4 text-sm text-[#A1A1AA] md:text-lg">
              {activeEvent
                ? `${formatDateTime(activeEvent.startAt, activeEvent.timezone, locale)} • ${activeEvent.venue}, ${activeEvent.city}`
                : t('date')}
            </p>
            <div className="hero-el mt-8 flex flex-wrap gap-3">
              <Link
                href={activeEvent ? `/events/${activeEvent.slug}/tickets` : '/events'}
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-sm bg-[#09AA9E] px-6 py-3 text-sm font-bold uppercase tracking-wider text-black transition-colors hover:bg-[#0B7269]"
              >
                {t('buyTickets')}
              </Link>
              <Link
                href={activeEvent ? `/events/${activeEvent.slug}/register` : '/events'}
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-sm border border-[#09AA9E] bg-[#050505]/70 px-6 py-3 text-sm font-semibold uppercase tracking-wider text-[#09AA9E] transition-colors hover:bg-[#09AA9E]/10"
              >
                {t('enterRace')}
              </Link>
            </div>
          </div>
        </Container>
      </div>

      {featured.length > 1 && (
        <div className="relative z-10 border-t border-[#292929]/80 bg-[#050505]/85">
          <Container>
            <div className="grid grid-cols-2 gap-4 py-3">
              {featured.map((ev, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={ev.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-pressed={isActive}
                    className="group flex min-h-[44px] flex-col justify-center gap-1.5 text-left"
                  >
                    <span
                      className={`h-0.5 w-full transition-colors ${
                        isActive ? 'bg-[#09AA9E]' : 'bg-[#292929] group-hover:bg-[#A1A1AA]'
                      }`}
                    />
                    <span
                      className={`truncate text-xs font-semibold uppercase tracking-wider ${
                        isActive ? 'text-[#F5F5F5]' : 'text-[#A1A1AA] group-hover:text-[#F5F5F5]'
                      }`}
                    >
                      {ev.title[locale]}
                    </span>
                  </button>
                );
              })}
            </div>
          </Container>
        </div>
      )}
    </section>
  );
}
