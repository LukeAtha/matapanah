'use client';

import { useTranslations, useLocale } from 'next-intl';
import { getTiersByEvent, getPublishedEvents } from '@/data/events';
import { formatIDR } from '@/domain/format';

export default function AdminTicketsPage() {
  const events = getPublishedEvents();
  const t = useTranslations('Admin') as (key: string, values?: Record<string, string | number>) => string;
  const locale = useLocale() as 'id' | 'en';
  return (
    <div>
      <h1 className="text-2xl font-bold italic uppercase">{t('tickets.title')}</h1>
      <p className="mt-2 text-[#B3B3B3]">{t('tickets.description')}</p>
      <div className="mt-4 space-y-4">
        {events.map((e) => (
          <div key={e.id} className="rounded border border-[#303030] p-4">
            <p className="font-medium">{e.title[locale]}</p>
            <ul className="mt-2 space-y-1 text-sm text-[#B3B3B3]">
              {getTiersByEvent(e.id).map((tier) => (
                <li key={tier.id}>
                  {t('tickets.tierLine', {
                    name: tier.name[locale],
                    price: formatIDR(tier.priceIDR, locale),
                    sold: tier.sold,
                    capacity: tier.capacity,
                  })}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
