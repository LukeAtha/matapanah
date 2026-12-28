import { getTranslations } from 'next-intl/server';
import { getPublishedEvents, disciplines } from '@/data/events';

export default async function RankingPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const activeLocale = locale === 'en' ? 'en' : 'id';
  const t = await getTranslations({ locale: activeLocale, namespace: 'Ranking' });
  const events = getPublishedEvents();
  const disciplineLabel = (id: string) =>
    disciplines.find((d) => d.id === id)?.label[activeLocale] ?? id;
  return (
    <main className="mx-auto max-w-[1280px] px-4 py-12 md:px-6 xl:px-12">
      <h1 className="text-3xl font-bold italic uppercase">{t('title')}</h1>
      <p className="mt-2 text-[#B3B3B3]">{t('description')}</p>
      <ul className="mt-6 space-y-2">
        {events.map((e) => (
          <li key={e.id} className="border-b border-[#303030] py-2">
            <span className="font-medium">{e.title[activeLocale]}</span>
            <span className="ml-2 text-sm text-[#B3B3B3]">{e.disciplineIds.map(disciplineLabel).join(', ')}</span>
          </li>
        ))}
      </ul>
    </main>
  );
}
