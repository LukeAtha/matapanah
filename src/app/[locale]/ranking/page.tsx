import { getTranslations } from 'next-intl/server';
import { getPublishedEvents, disciplines } from '@/data/events';
import { standingDivisions } from '@/data/standings';
import { RankingEvents } from '@/components/ranking/ranking-list';

export default async function RankingPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const activeLocale = locale === 'en' ? 'en' : 'id';
  const t = await getTranslations({ locale: activeLocale, namespace: 'Ranking' });
  const events = getPublishedEvents();
  return (
    <div className="mx-auto max-w-[1280px] px-4 py-12 md:px-6 xl:px-12">
      <h1 className="font-[Barlow_Condensed] text-3xl font-bold italic uppercase text-[#F5F5F5] md:text-4xl">
        {t('title')}
      </h1>
      <p className="mt-2 text-[#A1A1AA]">{t('description')}</p>

      <RankingEvents events={events} disciplines={disciplines} divisions={standingDivisions} />
    </div>
  );
}
