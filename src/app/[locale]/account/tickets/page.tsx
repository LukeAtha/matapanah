'use client';

import { useTranslations, useLocale } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { useDemo } from '@/features/account/demo-provider';
import { useTicket } from '@/features/account/ticket-provider';
import { getEventById, getTierById } from '@/data/events';
import { formatDateTime, formatIDR } from '@/domain/format';

export default function AccountTicketsPage() {
  const t = useTranslations('Account') as (key: string) => string;
  const tStatus = useTranslations('Status') as (key: string) => string;
  const tCheckout = useTranslations('Checkout') as (key: string) => string;
  const locale = useLocale() as 'id' | 'en';
  const { user } = useDemo();
  const { getUserTickets } = useTicket();
  const tickets = user ? getUserTickets(user.id) : [];

  if (!user) {
    return (
      <div className="mx-auto max-w-[1280px] px-4 py-12 md:px-6 xl:px-12">
        <h1 className="font-[Barlow_Condensed] text-3xl font-bold italic uppercase text-[#F5F5F5]">
          {t('tickets')}
        </h1>
        <p className="mt-2 text-[#A1A1AA]">{t('loginRequired')}</p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1280px] px-4 py-12 md:px-6 xl:px-12">
      <Link href="/account" className="inline-flex min-h-[44px] items-center text-sm text-[#09AA9E] hover:underline">
        ← {t('title')}
      </Link>
      <div className="mt-2 flex flex-wrap items-center justify-between gap-4">
        <h1 className="font-[Barlow_Condensed] text-3xl font-bold italic uppercase text-[#F5F5F5]">
          {t('tickets')}
        </h1>
        {tickets.length > 0 && (
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex min-h-[44px] items-center rounded border border-[#292929] bg-[#161616] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#F5F5F5] hover:border-[#09AA9E] hover:text-[#09AA9E]"
          >
            {tCheckout('printTicket')}
          </button>
        )}
      </div>

      {tickets.length === 0 ? (
        <div className="mt-6 max-w-md rounded border border-[#292929] bg-[#161616] p-6">
          <p className="text-[#A1A1AA]">{t('noTickets')}</p>
          <Link href="/events" className="mt-4 inline-flex min-h-[44px] items-center text-sm text-[#09AA9E] hover:underline">
            {t('backToEvents')}
          </Link>
        </div>
      ) : (
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {tickets.map((tk) => {
            const ev = getEventById(tk.eventId);
            const tier = getTierById(tk.tierId);
            return (
              <article
                key={tk.ticketNumber}
                className="flex flex-col justify-between rounded border border-[#292929] bg-[#161616] p-6"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#292929] pb-4">
                    <div>
                      <p className="text-xs uppercase tracking-wider text-[#A1A1AA]">{t('ticketNumber')}</p>
                      <p className="mt-1 font-mono text-lg font-bold text-[#F5F5F5]">{tk.ticketNumber}</p>
                    </div>
                    <span className="rounded border border-[#09AA9E] bg-[#050505] px-2.5 py-1 text-xs font-medium text-[#09AA9E]">
                      {tStatus(`payment.${tk.paymentStatus}`)}
                    </span>
                  </div>
                  <h2 className="mt-4 font-[Barlow_Condensed] text-2xl font-bold italic uppercase text-[#F5F5F5]">
                    {ev ? ev.title[locale] : tk.eventId}
                  </h2>
                  {ev && (
                    <p className="mt-1 text-sm text-[#A1A1AA]">
                      {ev.venue}, {ev.city} • {formatDateTime(ev.startAt, ev.timezone, locale)}
                    </p>
                  )}
                </div>
                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#292929] pt-4 text-sm">
                  <span className="text-[#A1A1AA]">
                    {tier ? tier.name[locale] : tk.tierId} × {tk.quantity}
                  </span>
                  <span className="font-[Rajdhani] text-xl font-bold tabular-nums text-[#09AA9E]">
                    {formatIDR(tk.totalIDR, locale)}
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
