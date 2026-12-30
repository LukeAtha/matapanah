'use client';

import { useState } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { getClassesByEvent, getEventById, getClassById, getPublishedEvents } from '@/data/events';
import { useRegistration } from '@/features/account/registration-provider';
import { getClassReservedCount } from '@/domain/registration';
import type { ReviewStatus } from '@/domain/types';

export default function AdminEntriesPage() {
  const events = getPublishedEvents();
  const t = useTranslations('Admin') as (key: string, values?: Record<string, string | number>) => string;
  const tStatus = useTranslations('Status') as (key: string) => string;
  const tEvents = useTranslations('Events') as (key: string) => string;
  const locale = useLocale() as 'id' | 'en';
  const { registrations, updateReviewStatus } = useRegistration();
  const [statusFilter, setStatusFilter] = useState<'all' | ReviewStatus>('all');

  const filtered =
    statusFilter === 'all'
      ? registrations
      : registrations.filter((r) => r.reviewStatus === statusFilter);

  return (
    <div>
      <h1 className="font-[Barlow_Condensed] text-2xl font-bold italic uppercase text-[#F5F5F5] md:text-3xl">
        {t('entries.title')}
      </h1>
      <p className="mt-2 text-[#A1A1AA]">{t('entries.description')}</p>

      <div className="mt-6 space-y-4">
        {events.map((e) => (
          <div key={e.id} className="rounded-none border border-[#292929] bg-[#161616] p-4">
            <p className="font-medium text-[#F5F5F5]">{e.title[locale]}</p>
            <ul className="mt-2 space-y-1 text-sm text-[#A1A1AA]">
              {getClassesByEvent(e.id).map((c) => (
                <li key={c.id} className="font-[Rajdhani] tabular-nums">
                  {t('entries.classLine', {
                    name: c.label[locale],
                    reserved: getClassReservedCount(c, registrations),
                    capacity: c.capacity,
                  })}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-8 flex flex-wrap gap-2">
        {(['all', 'submitted', 'approved', 'rejected'] as const).map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => setStatusFilter(s)}
            className={`min-h-[44px] rounded-sm border px-3 py-1.5 text-xs font-semibold uppercase tracking-wider ${
              statusFilter === s
                ? 'border-[#09AA9E] bg-[#09AA9E] text-black'
                : 'border-[#292929] bg-[#161616] text-[#A1A1AA] hover:text-[#F5F5F5]'
            }`}
          >
            {s === 'all' ? tEvents('all') : tStatus(`review.${s}`)}
          </button>
        ))}
      </div>

      {filtered.length > 0 && (
        <ul className="mt-4 space-y-3">
          {filtered.map((r) => (
            <li
              key={r.registrationNumber}
              className="flex flex-wrap items-center justify-between gap-3 rounded-none border border-[#292929] bg-[#161616] p-4 text-sm"
            >
              <div>
                <p className="font-mono text-[#F5F5F5]">{r.registrationNumber}</p>
                <p className="text-[#A1A1AA]">
                  {getEventById(r.eventId)?.title[locale] ?? r.eventId} •{' '}
                  {getClassById(r.classId)?.label[locale] ?? r.classId} •{' '}
                  {tStatus(`review.${r.reviewStatus}`)}
                </p>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => updateReviewStatus(r.registrationNumber, 'approved')}
                  className="min-h-[44px] rounded-sm border border-[#09AA9E] px-3 py-1.5 text-xs font-semibold text-[#09AA9E] hover:bg-[#09AA9E] hover:text-black"
                >
                  {tStatus('review.approved')}
                </button>
                <button
                  type="button"
                  onClick={() => updateReviewStatus(r.registrationNumber, 'rejected')}
                  className="min-h-[44px] rounded-sm border border-[#292929] px-3 py-1.5 text-xs text-[#A1A1AA] hover:border-red-400 hover:text-red-400"
                >
                  {tStatus('review.rejected')}
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
