'use client';

import { useTranslations, useLocale } from 'next-intl';
import { getClassesByEvent, getPublishedEvents } from '@/data/events';

export default function AdminEntriesPage() {
  const events = getPublishedEvents();
  const t = useTranslations('Admin') as (key: string, values?: Record<string, string | number>) => string;
  const locale = useLocale() as 'id' | 'en';
  return (
    <div>
      <h1 className="text-2xl font-bold italic uppercase">{t('entries.title')}</h1>
      <p className="mt-2 text-[#B3B3B3]">{t('entries.description')}</p>
      <div className="mt-4 space-y-4">
        {events.map((e) => (
          <div key={e.id} className="rounded border border-[#303030] p-4">
            <p className="font-medium">{e.title[locale]}</p>
            <ul className="mt-2 space-y-1 text-sm text-[#B3B3B3]">
              {getClassesByEvent(e.id).map((c) => (
                <li key={c.id}>
                  {t('entries.classLine', {
                    name: c.label[locale],
                    reserved: c.reserved,
                    capacity: c.capacity,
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
