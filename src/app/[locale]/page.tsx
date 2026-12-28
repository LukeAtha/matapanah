import { getTranslations } from 'next-intl/server';
import { Hero } from '@/components/home/hero';
import { getPublishedEvents } from '@/data/events';
import { formatDateTime } from '@/domain/format';

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const activeLocale = locale === 'en' ? 'en' : 'id';
  const t = await getTranslations({ locale: activeLocale, namespace: 'Home' });
  const upcoming = getPublishedEvents().slice(0, 3);
  return (
    <div>
      <Hero />
      <section className="mx-auto max-w-[1280px] px-4 py-12 md:px-6 xl:px-12">
        <h2 className="text-2xl font-bold italic uppercase">{t('upcomingSchedule')}</h2>
        <ul className="mt-6 space-y-4">
          {upcoming.map((e) => (
            <li key={e.id} className="flex items-center gap-4 border-b border-[#303030] pb-4">
              <span className="text-3xl font-black tabular-nums">{new Date(e.startAt).getDate()}</span>
              <div>
                <p className="font-medium">{e.title[activeLocale]}</p>
                <p className="text-sm text-[#B3B3B3]">{e.city} • {formatDateTime(e.startAt, e.timezone, activeLocale)}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
