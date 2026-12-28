'use client';

import { useSearchParams, useRouter, usePathname } from 'next/navigation';
import { useTranslations, useLocale } from 'next-intl';
import { getPublicEvents, disciplines } from '@/data/events';
import {
  EVENT_LIFECYCLES,
  getEventLifecycle,
  type EventLifecycle,
} from '@/domain/event-lifecycle';
import { Link } from '@/i18n/navigation';

const LIFECYCLE_LABEL_KEYS: Record<EventLifecycle, string> = {
  upcoming: 'statusUpcoming',
  ongoing: 'statusOngoing',
  completed: 'statusCompleted',
  cancelled: 'statusCancelled',
};

export default function EventsPage() {
  const t = useTranslations('Events') as (key: string) => string;
  const locale = useLocale() as 'id' | 'en';
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const disciplineFilter = searchParams.get('discipline') || undefined;
  const cityFilter = searchParams.get('city') || undefined;
  const statusFilter = searchParams.get('status') || undefined;

  const now = new Date();
  const allEvents = getPublicEvents();
  const allDisciplines = disciplines;
  const cities = [...new Set(allEvents.map((e) => e.city))];
  const disciplineLabel = (id: string) =>
    allDisciplines.find((d) => d.id === id)?.label[locale] ?? id;

  const filtered = allEvents.filter((e) => {
    const lifecycle = getEventLifecycle(e, now);
    if (disciplineFilter && !e.disciplineIds.includes(disciplineFilter)) return false;
    if (cityFilter && e.city !== cityFilter) return false;
    if (statusFilter && lifecycle !== statusFilter) return false;
    return true;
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

  const hasActiveFilters = Boolean(disciplineFilter || cityFilter || statusFilter);

  return (
    <main className="mx-auto max-w-[1280px] px-4 py-12 md:px-6 xl:px-12">
      <h1 className="text-3xl font-bold italic uppercase">{t('title')}</h1>

      <div className="mt-8 flex flex-wrap gap-4 items-end">
        <div className="flex flex-col sm:flex-row gap-2">
          <label className="text-sm text-[#B3B3B3]">{t('filterDiscipline')}</label>
          <select
            value={disciplineFilter ?? ''}
            onChange={(e) => setFilter('discipline', e.target.value)}
            className="rounded border border-[#303030] bg-[#121212] px-2 py-1 text-sm text-white"
          >
            <option value="">{t('all')}</option>
            {allDisciplines.map((d) => (
              <option key={d.id} value={d.id}>
                {d.label[locale]}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col sm:flex-row gap-2">
          <label className="text-sm text-[#B3B3B3]">{t('filterCity')}</label>
          <select
            value={cityFilter ?? ''}
            onChange={(e) => setFilter('city', e.target.value)}
            className="rounded border border-[#303030] bg-[#121212] px-2 py-1 text-sm text-white"
          >
            <option value="">{t('all')}</option>
            {cities.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>

        <div className="flex flex-col sm:flex-row gap-2">
          <label className="text-sm text-[#B3B3B3]">{t('filterStatus')}</label>
          <select
            value={statusFilter ?? ''}
            onChange={(e) => setFilter('status', e.target.value)}
            className="rounded border border-[#303030] bg-[#121212] px-2 py-1 text-sm text-white"
          >
            <option value="">{t('all')}</option>
            {EVENT_LIFECYCLES.map((status) => (
              <option key={status} value={status}>
                {t(LIFECYCLE_LABEL_KEYS[status])}
              </option>
            ))}
          </select>
        </div>

        {hasActiveFilters && (
          <button
            onClick={resetFilters}
            className="rounded bg-[#39FF14] px-3 py-1.5 text-sm font-medium text-black"
          >
            {t('reset')}
          </button>
        )}
      </div>

      {filtered.length === 0 ? (
        <p className="mt-6 text-[#B3B3B3]">{t('noEvents')}</p>
      ) : (
        <ul className="mt-6 space-y-4">
          {filtered.map((e) => {
            const lifecycle = getEventLifecycle(e, now);
            return (
              <li key={e.id} className="border-b border-[#303030] pb-4">
                <Link
                  href={`/events/${e.slug}`}
                  className="text-lg font-medium text-white hover:text-[#39FF14]"
                >
                  {e.title[locale]}
                </Link>
                <p className="text-sm text-[#B3B3B3]">
                  {e.city} • {e.disciplineIds.map(disciplineLabel).join(', ')} •{' '}
                  {t(LIFECYCLE_LABEL_KEYS[lifecycle])}
                </p>
              </li>
            );
          })}
        </ul>
      )}
    </main>
  );
}
