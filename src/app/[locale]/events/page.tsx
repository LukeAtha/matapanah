'use client';

import { Suspense } from 'react';
import Image from 'next/image';
import { useSearchParams, useRouter, usePathname } from 'next/navigation';
import { useTranslations, useLocale } from 'next-intl';
import { EVENT_IMAGES, getPublicEvents, disciplines } from '@/data/events';
import {
  EVENT_LIFECYCLES,
  getEventLifecycle,
  type EventLifecycle,
} from '@/domain/event-lifecycle';
import { formatDateTime } from '@/domain/format';
import { Link } from '@/i18n/navigation';

const LIFECYCLE_LABEL_KEYS: Record<EventLifecycle, string> = {
  upcoming: 'statusUpcoming',
  ongoing: 'statusOngoing',
  completed: 'statusCompleted',
  cancelled: 'statusCancelled',
};

function EventsContent() {
  const t = useTranslations('Events') as (key: string, opts?: Record<string, string | number>) => string;
  const locale = useLocale() as 'id' | 'en';
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const disciplineFilter = searchParams.get('discipline') || undefined;
  const cityFilter = searchParams.get('city') || undefined;
  const statusFilter = searchParams.get('status') || undefined;
  const sortOrder = searchParams.get('sort') === 'latest' ? 'latest' : 'nearest';
  const queryFilter = (searchParams.get('q') || '').trim().toLowerCase();

  const now = new Date();
  const allEvents = getPublicEvents();
  const allDisciplines = disciplines;
  const cities = [...new Set(allEvents.map((e) => e.city))];
  const disciplineLabel = (id: string) =>
    allDisciplines.find((d) => d.id === id)?.label[locale] ?? id;

  const filtered = allEvents
    .filter((e) => {
      const lifecycle = getEventLifecycle(e, now);
      if (disciplineFilter && !e.disciplineIds.includes(disciplineFilter)) return false;
      if (cityFilter && e.city !== cityFilter) return false;
      if (statusFilter && lifecycle !== statusFilter) return false;
      if (queryFilter) {
        const hay = `${e.title[locale]} ${e.city} ${e.venue}`.toLowerCase();
        if (!hay.includes(queryFilter)) return false;
      }
      return true;
    })
    .sort((a, b) => {
      const diff = new Date(a.startAt).getTime() - new Date(b.startAt).getTime();
      return sortOrder === 'latest' ? -diff : diff;
    });

  const setFilter = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    const query = params.toString();
    router.replace(query ? `${pathname}?${query}` : pathname);
  };

  const resetFilters = () => {
    router.replace(pathname);
  };

  const hasActiveFilters = Boolean(disciplineFilter || cityFilter || statusFilter || queryFilter || searchParams.get('sort'));

  return (
    <div className="mx-auto max-w-[1280px] px-4 py-12 md:px-6 xl:px-12">
      <div className="flex flex-wrap items-baseline justify-between gap-4">
        <h1 className="font-[Barlow_Condensed] text-3xl font-bold italic uppercase text-[#F5F5F5] md:text-4xl">
          {t('title')}
        </h1>
        <p className="font-[Rajdhani] text-sm font-semibold uppercase tracking-wider tabular-nums text-[#A1A1AA]">
          {t('showingCount', { shown: filtered.length, total: allEvents.length })}
        </p>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 md:flex md:flex-wrap md:items-end">
        <div className="flex flex-col gap-1.5 sm:col-span-2 md:min-w-[220px]">
          <label htmlFor="events-search" className="text-xs font-medium uppercase tracking-wider text-[#A1A1AA]">
            {t('title')}
          </label>
          <input
            id="events-search"
            type="search"
            value={searchParams.get('q') ?? ''}
            onChange={(e) => setFilter('q', e.target.value)}
            placeholder={t('searchPlaceholder')}
            className="min-h-[44px] rounded border border-[#292929] bg-[#161616] px-3 py-2 text-sm text-[#F5F5F5] placeholder:text-[#A1A1AA]"
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-medium uppercase tracking-wider text-[#A1A1AA]">
            {t('filterDiscipline')}
          </label>
          <select
            value={disciplineFilter ?? ''}
            onChange={(e) => setFilter('discipline', e.target.value)}
            className="min-h-[44px] rounded border border-[#292929] bg-[#161616] px-3 py-2 text-sm text-[#F5F5F5]"
          >
            <option value="">{t('all')}</option>
            {allDisciplines.map((d) => (
              <option key={d.id} value={d.id}>
                {d.label[locale]}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-medium uppercase tracking-wider text-[#A1A1AA]">
            {t('filterCity')}
          </label>
          <select
            value={cityFilter ?? ''}
            onChange={(e) => setFilter('city', e.target.value)}
            className="min-h-[44px] rounded border border-[#292929] bg-[#161616] px-3 py-2 text-sm text-[#F5F5F5]"
          >
            <option value="">{t('all')}</option>
            {cities.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-medium uppercase tracking-wider text-[#A1A1AA]">
            {t('filterStatus')}
          </label>
          <select
            value={statusFilter ?? ''}
            onChange={(e) => setFilter('status', e.target.value)}
            className="min-h-[44px] rounded border border-[#292929] bg-[#161616] px-3 py-2 text-sm text-[#F5F5F5]"
          >
            <option value="">{t('all')}</option>
            {EVENT_LIFECYCLES.map((status) => (
              <option key={status} value={status}>
                {t(LIFECYCLE_LABEL_KEYS[status])}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-medium uppercase tracking-wider text-[#A1A1AA]">
            {t('sortLabel')}
          </label>
          <select
            value={sortOrder}
            onChange={(e) => setFilter('sort', e.target.value)}
            className="min-h-[44px] rounded-sm border border-[#292929] bg-[#161616] px-3 py-2 text-sm text-[#F5F5F5]"
          >
            <option value="nearest">{t('sortNearest')}</option>
            <option value="latest">{t('sortLatest')}</option>
          </select>
        </div>

        {hasActiveFilters && (
          <button
            onClick={resetFilters}
            className="inline-flex min-h-[44px] items-center justify-center rounded-sm bg-[#09AA9E] px-4 py-2 text-sm font-semibold text-black hover:bg-[#0B7269]"
          >
            {t('reset')}
          </button>
        )}
      </div>

      {filtered.length === 0 ? (
        <p className="mt-8 rounded-none border border-[#292929] bg-[#161616] p-6 text-[#A1A1AA]">
          {t('noEvents')}
        </p>
      ) : (
        <ul className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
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
              <li
                key={e.id}
                className="flex flex-col justify-between overflow-hidden rounded-sm border border-[#292929] bg-[#161616] transition-colors hover:border-[#09AA9E]"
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
                      className={`relative z-10 rounded-sm border px-2.5 py-1 text-xs font-medium ${
                        isActive
                          ? 'border-[#09AA9E] bg-[#050505]/90 text-[#09AA9E]'
                          : 'border-[#292929] bg-[#0D0D0D]/90 text-[#A1A1AA]'
                      }`}
                    >
                      {t(LIFECYCLE_LABEL_KEYS[lifecycle])}
                    </span>
                  </div>
                  <div className="p-6 pb-4">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#09AA9E]">
                      {e.disciplineIds.map(disciplineLabel).join(' • ')}
                    </p>
                    <h2 className="mt-2 font-[Barlow_Condensed] text-xl font-bold italic uppercase text-[#F5F5F5]">
                      <Link href={`/events/${e.slug}`} className="hover:text-[#09AA9E]">
                        {e.title[locale]}
                      </Link>
                    </h2>
                    <p className="mt-2 text-sm text-[#A1A1AA]">
                      {e.venue}, {e.city} • {formatDateTime(e.startAt, e.timezone, locale)}
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2 px-6 pb-6">
                  <Link
                    href={`/events/${e.slug}`}
                    className="inline-flex min-h-[44px] flex-1 items-center justify-center rounded-sm border border-[#292929] bg-[#050505] px-3 py-2 text-xs font-semibold uppercase tracking-wider text-[#F5F5F5] hover:border-[#09AA9E] hover:text-[#09AA9E]"
                  >
                    {e.title[locale].length > 0 ? t('filterStatus') === 'Status' ? 'Detail' : 'Details' : 'Detail'}
                  </Link>
                  {isActive && (
                    <Link
                      href={`/events/${e.slug}/tickets`}
                      className="inline-flex min-h-[44px] flex-1 items-center justify-center rounded-sm bg-[#09AA9E] px-3 py-2 text-xs font-bold uppercase tracking-wider text-black hover:bg-[#0B7269]"
                    >
                      {locale === 'en' ? 'Buy Tickets' : 'Beli Tiket'}
                    </Link>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

export default function EventsPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-[1280px] px-4 py-12 text-[#A1A1AA]">…</div>}>
      <EventsContent />
    </Suspense>
  );
}
