'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useTranslations, useLocale } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { EVENT_IMAGES } from '@/data/events';
import type { Discipline, Event } from '@/domain/types';
import { getEventLifecycle, type EventLifecycle } from '@/domain/event-lifecycle';
import { formatDateTime } from '@/domain/format';

const LIFECYCLE_LABEL_KEYS: Record<EventLifecycle, string> = {
  upcoming: 'statusUpcoming',
  ongoing: 'statusOngoing',
  completed: 'statusCompleted',
  cancelled: 'statusCancelled',
};

export function RaceScheduleTabs({
  events,
  disciplines,
}: {
  events: Event[];
  disciplines: Discipline[];
}) {
  const tHome = useTranslations('Home') as (key: string) => string;
  const tEvents = useTranslations('Events') as (key: string) => string;
  const locale = useLocale() as 'id' | 'en';
  const [selected, setSelected] = useState<string>('');
  const now = new Date();

  const disciplineLabel = (id: string) =>
    disciplines.find((d) => d.id === id)?.label[locale] ?? id;

  const filtered = (selected
    ? events.filter((e) => e.disciplineIds.includes(selected))
    : events
  ).slice(0, 3);

  return (
    <div>
      <div className="text-center">
        <h2 className="font-[Barlow_Condensed] text-3xl font-bold italic uppercase text-[#F5F5F5] md:text-4xl">
          {tHome('upcomingSchedule')}
        </h2>
        <div className="mt-5 flex flex-wrap justify-center gap-2">
          <button
            type="button"
            onClick={() => setSelected('')}
            className={`min-h-[44px] rounded border px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-colors ${
              selected === ''
                ? 'border-[#09AA9E] bg-[#09AA9E] text-black'
                : 'border-[#292929] bg-[#161616] text-[#A1A1AA] hover:text-[#F5F5F5]'
            }`}
          >
            {tEvents('all')}
          </button>
          {disciplines.map((d) => (
            <button
              key={d.id}
              type="button"
              onClick={() => setSelected(d.id)}
              className={`min-h-[44px] rounded border px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-colors ${
                selected === d.id
                  ? 'border-[#09AA9E] bg-[#09AA9E] text-black'
                  : 'border-[#292929] bg-[#161616] text-[#A1A1AA] hover:text-[#F5F5F5]'
              }`}
            >
              {d.label[locale]}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-3">
        {filtered.map((e) => {
          const lifecycle = getEventLifecycle(e, now);
          const isActive = lifecycle === 'upcoming' || lifecycle === 'ongoing';
          const day = new Intl.DateTimeFormat(locale === 'en' ? 'en-US' : 'id-ID', {
            day: '2-digit',
            timeZone: e.timezone,
          }).format(new Date(e.startAt));
          const month = new Intl.DateTimeFormat(locale === 'en' ? 'en-US' : 'id-ID', {
            month: 'short',
            timeZone: e.timezone,
          }).format(new Date(e.startAt));

          return (
            <div
              key={e.id}
              className="flex flex-col justify-between overflow-hidden rounded border border-[#292929] bg-[#161616] transition-colors hover:border-[#09AA9E]"
            >
              <div>
                <div className="relative flex aspect-video items-end justify-between overflow-hidden border-b border-[#292929] bg-[#050505] p-4">
                  <Image
                    src={EVENT_IMAGES[e.id] ?? '/images/rider-4.jpg'}
                    alt={e.title[locale]}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/45 to-transparent" />
                  <div className="relative z-10 flex items-baseline gap-2">
                    <span className="font-[Rajdhani] text-4xl font-black leading-none tabular-nums text-[#F5F5F5]">
                      {day}
                    </span>
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#A1A1AA]">
                      {month}
                    </span>
                  </div>
                  <span
                    className={`relative z-10 rounded border px-2.5 py-1 text-xs font-medium ${
                      isActive
                        ? 'border-[#09AA9E] bg-[#050505]/90 text-[#09AA9E]'
                        : 'border-[#292929] bg-[#0D0D0D]/90 text-[#A1A1AA]'
                    }`}
                  >
                    {tEvents(LIFECYCLE_LABEL_KEYS[lifecycle])}
                  </span>
                </div>
                <div className="p-6 pb-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#09AA9E]">
                    {e.disciplineIds.map(disciplineLabel).join(' • ')}
                  </p>
                  <h3 className="mt-2 font-[Barlow_Condensed] text-xl font-bold italic uppercase text-[#F5F5F5]">
                    {e.title[locale]}
                  </h3>
                  <p className="mt-2 text-sm text-[#A1A1AA]">
                    {e.city} • {formatDateTime(e.startAt, e.timezone, locale)}
                  </p>
                </div>
              </div>
              <div className="px-6 pb-6">
                <Link
                  href={`/events/${e.slug}`}
                  className="inline-flex min-h-[44px] w-full items-center justify-center rounded border border-[#292929] bg-[#050505] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#F5F5F5] transition-colors hover:border-[#09AA9E] hover:text-[#09AA9E]"
                >
                  {tHome('viewEvent')}
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
