'use client';

import { useTranslations, useLocale } from 'next-intl';
import { getTiersByEvent, getPublishedEvents } from '@/data/events';
import { useTicket } from '@/features/account/ticket-provider';
import { formatIDR } from '@/domain/format';

export default function AdminTicketsPage() {
  const events = getPublishedEvents();
  const t = useTranslations('Admin') as (key: string, values?: Record<string, string | number>) => string;
  const locale = useLocale() as 'id' | 'en';
  const { tickets } = useTicket();

  return (
    <div>
      <h1 className="font-[Barlow_Condensed] text-2xl font-bold italic uppercase text-[#F5F5F5] md:text-3xl">
        {t('tickets.title')}
      </h1>
      <p className="mt-2 text-[#A1A1AA]">{t('tickets.description')}</p>
      <div className="mt-6 space-y-4">
        {events.map((e) => (
          <div key={e.id} className="rounded border border-[#292929] bg-[#161616] p-4">
            <p className="font-medium text-[#F5F5F5]">{e.title[locale]}</p>
            <ul className="mt-2 space-y-1 text-sm text-[#A1A1AA]">
              {getTiersByEvent(e.id).map((tier) => {
                const liveSold = tickets
                  .filter((tk) => tk.tierId === tier.id && tk.paymentStatus === 'paid')
                  .reduce((sum, tk) => sum + tk.quantity, 0);
                return (
                  <li key={tier.id}>
                    {t('tickets.tierLine', {
                      name: tier.name[locale],
                      price: formatIDR(tier.priceIDR, locale),
                      sold: tier.sold + liveSold,
                      capacity: tier.capacity,
                    })}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
