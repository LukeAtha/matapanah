'use client';

import { useState } from 'react';
import { useParams } from 'next/navigation';
import { useTranslations, useLocale } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { getEventBySlug, getTiersByEvent } from '@/data/events';
import { ticketAvailability } from '@/domain/availability';
import { formatIDR } from '@/domain/format';

export default function TicketsPage() {
  const params = useParams<{ slug: string }>();
  const t = useTranslations('Tickets') as (key: string, opts?: Record<string, string | number>) => string;
  const ta = useTranslations('Availability') as (key: string) => string;
  const locale = useLocale() as 'id' | 'en';
  const event = getEventBySlug(params.slug);
  const tiers = event ? getTiersByEvent(event.id) : [];
  const [selected, setSelected] = useState<string | null>(null);
  const [qty, setQty] = useState(1);
  const tier = tiers.find((t) => t.id === selected);
  const now = new Date();
  const avail = tier ? ticketAvailability(tier, event?.publicationStatus === 'cancelled', now) : null;

  if (!event || event.publicationStatus === 'draft') return <main className="p-6">{t('notFound')}</main>;

  return (
    <main className="mx-auto max-w-[1280px] px-4 py-12 md:px-6 xl:px-12">
      <h1 className="text-3xl font-bold italic uppercase">{t('title')} • {event.title[locale]}</h1>
      <div className="mt-6 grid gap-4">
        {tiers.map((ticketTier) => {
          const a = ticketAvailability(ticketTier, event.publicationStatus === 'cancelled', now);
          return (
            <button
              key={ticketTier.id}
              onClick={() => a === 'open' && setSelected(ticketTier.id)}
              disabled={a !== 'open'}
              className={`rounded border p-4 text-left ${selected === ticketTier.id ? 'border-[#39FF14]' : 'border-[#303030]'} ${a !== 'open' ? 'opacity-50' : ''}`}
            >
              <div className="flex justify-between">
                <span className="font-medium">{ticketTier.name[locale]}</span>
                <span>{formatIDR(ticketTier.priceIDR, locale)}</span>
              </div>
              <p className="text-sm text-[#B3B3B3]">{t('remaining', { count: ticketTier.capacity - ticketTier.sold })} • {ta(a)}</p>
            </button>
          );
        })}
      </div>
      {tier && avail === 'open' && (
        <div className="mt-6 space-y-3">
          <label className="block">
            {t('quantity')}
            <input
              type="number"
              min={1}
              max={tier.capacity - tier.sold}
              value={qty}
              onChange={(e) => setQty(Math.max(1, Math.min(tier.capacity - tier.sold, Number(e.target.value) || 1)))}
              className="ml-3 rounded border border-[#303030] bg-[#121212] px-2 py-1 text-white"
            />
          </label>
          <p className="font-medium">{t('total', { amount: formatIDR(tier.priceIDR * qty, locale) })}</p>
          <Link
            href={`/checkout/ticket?tierId=${tier.id}&qty=${qty}&eventSlug=${event.slug}`}
            className="rounded bg-[#39FF14] px-5 py-2.5 text-sm font-medium text-black min-h-[44px] block text-center"
          >
            {t('proceedToCheckout')}
          </Link>
        </div>
      )}
    </main>
  );
}
