'use client';

import { Suspense, useState } from 'react';
import { useParams, useSearchParams } from 'next/navigation';
import { useTranslations, useLocale } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { getEventBySlug, getTiersByEvent } from '@/data/events';
import { ticketAvailability } from '@/domain/availability';
import { formatIDR } from '@/domain/format';

function TicketsContent() {
  const params = useParams<{ slug: string }>();
  const searchParams = useSearchParams();
  const t = useTranslations('Tickets') as (key: string, opts?: Record<string, string | number>) => string;
  const ta = useTranslations('Availability') as (key: string) => string;
  const tc = useTranslations('Checkout') as (key: string) => string;
  const locale = useLocale() as 'id' | 'en';
  const event = getEventBySlug(params.slug);
  const tiers = event ? getTiersByEvent(event.id) : [];
  const preselected = searchParams.get('tier');
  const [selected, setSelected] = useState<string | null>(preselected);
  const [qty, setQty] = useState(1);
  const tier = tiers.find((tr) => tr.id === selected);
  const now = new Date();
  const avail = tier ? ticketAvailability(tier, event?.publicationStatus === 'cancelled', now) : null;

  if (!event || event.publicationStatus === 'draft') {
    return (
      <div className="mx-auto max-w-[1280px] px-4 py-12 md:px-6 xl:px-12">
        <div className="max-w-md rounded-none border border-[#292929] bg-[#161616] p-6">
          <p className="text-[#A1A1AA]">{t('notFound')}</p>
          <Link href="/events" className="mt-4 inline-flex min-h-[44px] items-center text-sm text-[#09AA9E] hover:underline">
            ← {tc('backToEvents')}
          </Link>
        </div>
      </div>
    );
  }

  const allClosed = tiers.length === 0 || tiers.every((tr) => ticketAvailability(tr, event.publicationStatus === 'cancelled', now) !== 'open');

  return (
    <div className="mx-auto max-w-[1280px] px-4 py-12 md:px-6 xl:px-12">
      <Link href={`/events/${event.slug}`} className="inline-flex min-h-[44px] items-center text-sm text-[#09AA9E] hover:underline">
        ← {event.title[locale]}
      </Link>
      <h1 className="mt-2 font-[Barlow_Condensed] text-3xl font-bold italic uppercase text-[#F5F5F5]">
        {t('title')} • {event.title[locale]}
      </h1>
      <p className="mt-2 text-[#A1A1AA]">{event.venue}, {event.city}</p>

      {allClosed && (
        <div className="mt-6 rounded-none border border-[#292929] bg-[#161616] p-5">
          <p className="text-sm text-[#F5F5F5]">{t('closedBanner')}</p>
          <Link
            href="/events?status=upcoming"
            className="mt-3 inline-flex min-h-[44px] items-center rounded-sm bg-[#09AA9E] px-4 py-2 text-xs font-bold uppercase tracking-wider text-black hover:bg-[#0B7269]"
          >
            {t('browseOtherEvents')}
          </Link>
        </div>
      )}

      <div className="mt-6 grid gap-4">
        {tiers.map((ticketTier) => {
          const a = ticketAvailability(ticketTier, event.publicationStatus === 'cancelled', now);
          const isVip = ticketTier.id === 't2';
          return (
            <button
              key={ticketTier.id}
              onClick={() => a === 'open' && setSelected(ticketTier.id)}
              disabled={a !== 'open'}
              className={`rounded-none border bg-[#161616] p-4 text-left ${selected === ticketTier.id ? 'border-[#09AA9E]' : 'border-[#292929]'} ${a !== 'open' ? 'opacity-60' : 'hover:border-[#09AA9E]'}`}
            >
              <div className="flex items-center justify-between gap-4">
                <span className="font-medium text-[#F5F5F5]">{ticketTier.name[locale]}</span>
                <span className="font-[Rajdhani] text-lg font-bold tabular-nums text-[#09AA9E]">
                  {formatIDR(ticketTier.priceIDR, locale)}
                </span>
              </div>
              <p className="mt-1 font-[Rajdhani] text-xs uppercase tracking-wider tabular-nums text-[#A1A1AA]">
                {t('remaining', { count: ticketTier.capacity - ticketTier.sold })} • {ta(a)}
              </p>
              <p className="mt-2 text-xs text-[#A1A1AA]">
                {isVip ? t('perkVip') : t('perkGeneral')}
              </p>
            </button>
          );
        })}
      </div>

      {tier && avail === 'open' && (
        <div className="mt-6 max-w-md space-y-4 rounded-none border border-[#292929] bg-[#161616] p-6">
          <label className="flex items-center justify-between gap-3 text-sm text-[#F5F5F5]">
            <span>{t('quantity')}</span>
            <input
              type="number"
              min={1}
              max={tier.capacity - tier.sold}
              value={qty}
              onChange={(e) => setQty(Math.max(1, Math.min(tier.capacity - tier.sold, Number(e.target.value) || 1)))}
              className="min-h-[44px] w-24 rounded-sm border border-[#292929] bg-[#050505] px-3 py-2 text-right font-[Rajdhani] font-bold tabular-nums text-white"
            />
          </label>
          <p className="text-xs text-[#A1A1AA]">{t('maxNote')}</p>
          <p className="font-[Rajdhani] text-xl font-bold tabular-nums text-[#09AA9E]">
            {t('total', { amount: formatIDR(tier.priceIDR * qty, locale) })}
          </p>
          <Link
            href={`/checkout/ticket?tierId=${tier.id}&qty=${qty}&eventSlug=${event.slug}`}
            className="inline-flex min-h-[44px] w-full items-center justify-center rounded-sm bg-[#09AA9E] px-5 py-2.5 text-sm font-bold uppercase tracking-wider text-black hover:bg-[#0B7269]"
          >
            {t('proceedToCheckout')}
          </Link>
        </div>
      )}
    </div>
  );
}

export default function TicketsPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-[1280px] px-4 py-12 text-[#A1A1AA]">…</div>}>
      <TicketsContent />
    </Suspense>
  );
}
