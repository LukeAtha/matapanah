'use client';

import { useTranslations, useLocale } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { useDemo } from '@/features/account/demo-provider';
import { useRegistration } from '@/features/account/registration-provider';
import { getClassById, getEventById } from '@/data/events';
import { formatIDR } from '@/domain/format';

export default function AccountEntriesPage() {
  const t = useTranslations('Account') as (key: string) => string;
  const tStatus = useTranslations('Status') as (key: string) => string;
  const locale = useLocale() as 'id' | 'en';
  const { user } = useDemo();
  const { getUserRegistrations } = useRegistration();
  const registrations = user ? getUserRegistrations(user.id) : [];

  if (!user) {
    return (
      <main className="mx-auto max-w-[1280px] px-4 py-12 md:px-6 xl:px-12">
        <h1 className="text-3xl font-bold italic uppercase">{t('entries')}</h1>
        <p className="mt-2 text-[#B3B3B3]">{t('loginRequired')}</p>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-[1280px] px-4 py-12 md:px-6 xl:px-12">
      <h1 className="text-3xl font-bold italic uppercase">{t('entries')}</h1>
      <p className="mt-2 text-[#B3B3B3]">{t('modeDemo')}</p>

      {registrations.length === 0 ? (
        <p className="mt-6 text-[#B3B3B3]">{t('noEntries')}</p>
      ) : (
        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[800px] text-left border-collapse border border-[#303030]">
            <thead>
              <tr className="border-b border-[#303030]">
                <th className="p-3 text-[#B3B3B3]">{t('registrationNumber')}</th>
                <th className="p-3 text-[#B3B3B3]">{t('event')}</th>
                <th className="p-3 text-[#B3B3B3]">{t('class')}</th>
                <th className="p-3 text-[#B3B3B3]">{t('type')}</th>
                <th className="p-3 text-[#B3B3B3]">{t('fee')}</th>
                <th className="p-3 text-[#B3B3B3]">{t('paymentStatus')}</th>
                <th className="p-3 text-[#B3B3B3]">{t('reviewStatus')}</th>
              </tr>
            </thead>
            <tbody>
              {registrations.map((r) => (
                <tr key={r.registrationNumber} className="border-b border-[#303030]">
                  <td className="p-3 font-mono">{r.registrationNumber}</td>
                  <td className="p-3">{getEventById(r.eventId)?.title[locale] ?? r.eventId}</td>
                  <td className="p-3">{getClassById(r.classId)?.label[locale] ?? r.classId}</td>
                  <td className="p-3">{tStatus(`mode.${r.mode}`)}</td>
                  <td className="p-3">{formatIDR(r.feeIDR, locale)}</td>
                  <td className="p-3">{tStatus(`payment.${r.paymentStatus}`)}</td>
                  <td className="p-3">{tStatus(`review.${r.reviewStatus}`)}</td>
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
