'use client';

import { useState } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { getPublicEvents } from '@/data/events';
import type { EventStatus } from '@/domain/types';

export default function AdminEventsPage() {
  const [events, setEvents] = useState(() => getPublicEvents());
  const t = useTranslations('Admin') as (key: string) => string;
  const tStatus = useTranslations('Status') as (key: string) => string;
  const locale = useLocale() as 'id' | 'en';

  const setPublication = (id: string, nextStatus: EventStatus) => {
    setEvents((prev) =>
      prev.map((ev) => (ev.id === id ? { ...ev, publicationStatus: nextStatus } : ev)),
    );
  };

  return (
    <div>
      <h1 className="font-[Barlow_Condensed] text-2xl font-bold italic uppercase text-[#F5F5F5] md:text-3xl">
        {t('events.title')}
      </h1>
      <p className="mt-2 text-[#A1A1AA]">{t('events.description')}</p>
      <ul className="mt-6 space-y-3">
        {events.map((e) => (
          <li
            key={e.id}
            className="flex flex-wrap items-center justify-between gap-3 rounded-none border border-[#292929] bg-[#161616] p-4"
          >
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-medium text-[#F5F5F5]">{e.title[locale]}</span>
              <span
                className={`rounded-sm border px-2.5 py-1 text-xs font-medium ${
                  e.publicationStatus === 'published'
                    ? 'border-[#09AA9E] bg-[#050505] text-[#09AA9E]'
                    : 'border-[#292929] bg-[#0D0D0D] text-[#A1A1AA]'
                }`}
              >
                {tStatus(`publication.${e.publicationStatus}`)}
              </span>
            </div>
            <div className="flex gap-2">
              {e.publicationStatus !== 'published' ? (
                <button
                  type="button"
                  onClick={() => setPublication(e.id, 'published')}
                  className="min-h-[44px] rounded-sm border border-[#09AA9E] px-3 py-1.5 text-xs font-semibold text-[#09AA9E] hover:bg-[#09AA9E] hover:text-black"
                >
                  {t('events.publishAction')}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setPublication(e.id, 'cancelled')}
                  className="min-h-[44px] rounded-sm border border-[#292929] px-3 py-1.5 text-xs text-[#A1A1AA] hover:border-red-400 hover:text-red-400"
                >
                  {t('events.cancelAction')}
                </button>
              )}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
