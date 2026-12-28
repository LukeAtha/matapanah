'use client';

import { useTranslations, useLocale } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { useDemo } from '@/features/account/demo-provider';
import { useTicket } from '@/features/account/ticket-provider';
import { getEventById, getTierById } from '@/data/events';
import { formatIDR } from '@/domain/format';

export default function AccountTicketsPage() {
  const t = useTranslations('Account') as (key: string) => string;
  const tStatus = useTranslations('Status') as (key: string) => string;
  const locale = useLocale() as 'id' | 'en';
  const { user } = useDemo();
  const { getUserTickets } = useTicket();
  const tickets = user ? getUserTickets(user.id) : [];

  if (!user) {
    return (
      <main className="mx-auto max-w-[1280px] px-4 py-12 md:px-6 xl:px-12">
        <h1 className="text-3xl font-bold italic uppercase">{t('tickets')}</h1>
        <p className="mt-2 text-[#B3B3B3]">{t('loginRequired')}</p>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-[1280px] px-4 py-12 md:px-6 xl:px-12">
      <h1 className="text-3xl font-bold italic uppercase">{t('tickets')}</h1>
      <p className="mt-2 text-[#B3B3B3]">{t('modeDemo')}</p>

      {tickets.length === 0 ? (
        <p className="mt-6 text-[#B3B3B3]">{t('noTickets')}</p>
      ) : (
        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[720px] text-left border-collapse border border-[#303030]">
            <thead>
              <tr className="border-b border-[#303030]">
                <th className="p-3 text-[#B3B3B3]">{t('ticketNumber')}</th>
                <th className="p-3 text-[#B3B3B3]">{t('event')}</th>
                <th className="p-3 text-[#B3B3B3]">{t('tier')}</th>
                <th className="p-3 text-[#B3B3B3]">{t('quantity')}</th>
                <th className="p-3 text-[#B3B3B3]">{t('total')}</th>
                <th className="p-3 text-[#B3B3B3]">{t('paymentStatus')}</th>
              </tr>
            </thead>
            <tbody>
              {tickets.map((tk) => (
                <tr key={tk.ticketNumber} className="border-b border-[#303030]">
                  <td className="p-3 font-mono">{tk.ticketNumber}</td>
                  <td className="p-3">{getEventById(tk.eventId)?.title[locale] ?? tk.eventId}</td>
                  <td className="p-3">{getTierById(tk.tierId)?.name[locale] ?? tk.tierId}</td>
                  <td className="p-3">{tk.quantity}</td>
                  <td className="p-3">{formatIDR(tk.totalIDR, locale)}</td>
                  <td className="p-3">{tStatus(`payment.${tk.paymentStatus}`)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <p className="mt-6">
        <Link href="/events" className="text-[#39FF14]">
          {t('backToEvents')}
        </Link>
      </p>
    </main>
  );
}
