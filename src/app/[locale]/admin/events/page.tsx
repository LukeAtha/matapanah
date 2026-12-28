'use client';

import { useState } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { getPublishedEvents } from '@/data/events';

export default function AdminEventsPage() {
  const [events] = useState(getPublishedEvents());
  const t = useTranslations('Admin') as (key: string) => string;
  const tStatus = useTranslations('Status') as (key: string) => string;
  const locale = useLocale() as 'id' | 'en';
  return (
    <div>
      <h1 className="text-2xl font-bold italic uppercase">{t('events.title')}</h1>
      <p className="mt-2 text-[#B3B3B3]">{t('events.description')}</p>
      <ul className="mt-4 space-y-2">
        {events.map((e) => (
          <li key={e.id} className="border-b border-[#303030] py-2">
            {e.title[locale]} — {tStatus(`publication.${e.publicationStatus}`)}
          </li>
        ))}
      </ul>
    </div>
  );
}
