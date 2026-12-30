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
      <div className="mx-auto max-w-[1280px] px-4 py-12 md:px-6 xl:px-12">
        <h1 className="text-3xl font-bold italic uppercase">{t('entries')}</h1>
        <p className="mt-2 text-[#A1A1AA]">{t('loginRequired')}</p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1280px] px-4 py-12 md:px-6 xl:px-12">
      <Link href="/account" className="inline-flex min-h-[44px] items-center text-sm text-[#09AA9E] hover:underline">
        ← {t('title')}
      </Link>
      <h1 className="mt-2 font-[Barlow_Condensed] text-3xl font-bold italic uppercase text-[#F5F5F5]">
        {t('entries')}
      </h1>

      {registrations.length === 0 ? (
        <div className="mt-6 max-w-md rounded border border-[#292929] bg-[#161616] p-6">
          <p className="text-[#A1A1AA]">{t('noEntries')}</p>
          <Link href="/events" className="mt-4 inline-flex min-h-[44px] items-center text-sm text-[#09AA9E] hover:underline">
            {t('backToEvents')}
          </Link>
        </div>
      ) : (
        <>
          <div className="mt-6 grid gap-4 md:hidden">
            {registrations.map((r) => (
              <article key={r.registrationNumber} className="rounded-none border border-[#292929] bg-[#161616] p-4 text-sm">
                <div className="flex items-center justify-between gap-2 border-b border-[#292929] pb-3">
                  <span className="font-mono text-xs text-[#F5F5F5]">{r.registrationNumber}</span>
                  <span className="rounded-sm border border-[#09AA9E] bg-[#050505] px-2 py-0.5 text-xs font-medium text-[#09AA9E]">
                    {tStatus(`review.${r.reviewStatus}`)}
                  </span>
                </div>
                <p className="mt-3 font-medium text-[#F5F5F5]">
                  {getEventById(r.eventId)?.title[locale] ?? r.eventId}
                </p>
                <p className="mt-1 text-xs text-[#A1A1AA]">
                  {getClassById(r.classId)?.label[locale] ?? r.classId} • {tStatus(`mode.${r.mode}`)}
                </p>
                <div className="mt-2 flex items-center justify-between text-xs text-[#A1A1AA]">
                  <span>{tStatus(`payment.${r.paymentStatus}`)}</span>
                  <span className="font-[Rajdhani] text-base font-bold tabular-nums text-[#09AA9E]">
                    {r.feeIDR === 0 ? tStatus('payment.free') : formatIDR(r.feeIDR, locale)}
                  </span>
                </div>
              </article>
            ))}
          </div>
          <div className="mt-6 hidden overflow-x-auto rounded-none border border-[#292929] md:block">
            <table className="w-full min-w-[800px] border-collapse text-left">
              <thead>
                <tr className="border-b border-[#292929] bg-[#0D0D0D]">
                  <th className="whitespace-nowrap p-3 text-xs uppercase tracking-wider text-[#A1A1AA]">{t('registrationNumber')}</th>
                  <th className="whitespace-nowrap p-3 text-xs uppercase tracking-wider text-[#A1A1AA]">{t('event')}</th>
                  <th className="whitespace-nowrap p-3 text-xs uppercase tracking-wider text-[#A1A1AA]">{t('class')}</th>
                  <th className="whitespace-nowrap p-3 text-xs uppercase tracking-wider text-[#A1A1AA]">{t('type')}</th>
                  <th className="whitespace-nowrap p-3 text-xs uppercase tracking-wider text-[#A1A1AA]">{t('fee')}</th>
                  <th className="whitespace-nowrap p-3 text-xs uppercase tracking-wider text-[#A1A1AA]">{t('paymentStatus')}</th>
                  <th className="whitespace-nowrap p-3 text-xs uppercase tracking-wider text-[#A1A1AA]">{t('reviewStatus')}</th>
                </tr>
              </thead>
              <tbody>
                {registrations.map((r) => (
                  <tr key={r.registrationNumber} className="border-b border-[#292929] bg-[#161616]">
                    <td className="whitespace-nowrap p-3 font-mono text-sm">{r.registrationNumber}</td>
                    <td className="whitespace-nowrap p-3">{getEventById(r.eventId)?.title[locale] ?? r.eventId}</td>
                    <td className="whitespace-nowrap p-3">{getClassById(r.classId)?.label[locale] ?? r.classId}</td>
                    <td className="whitespace-nowrap p-3">{tStatus(`mode.${r.mode}`)}</td>
                    <td className="whitespace-nowrap p-3 font-[Rajdhani] font-bold tabular-nums text-[#09AA9E]">
                      {r.feeIDR === 0 ? tStatus('payment.free') : formatIDR(r.feeIDR, locale)}
                    </td>
                    <td className="whitespace-nowrap p-3">{tStatus(`payment.${r.paymentStatus}`)}</td>
                    <td className="whitespace-nowrap p-3">{tStatus(`review.${r.reviewStatus}`)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
}
