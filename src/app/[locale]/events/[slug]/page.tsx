import { notFound } from 'next/navigation';
import { getTranslations } from 'next-intl/server';
import { getEventBySlug, getTiersByEvent, getClassesByEvent } from '@/data/events';
import { ticketAvailability, entryAvailability } from '@/domain/availability';
import { formatDateTime, formatIDR } from '@/domain/format';

export default async function EventDetailPage({ params }: { params: Promise<{ slug: string; locale: string }> }) {
  const { slug, locale } = await params;
  const activeLocale = locale === 'en' ? 'en' : 'id';
  const t = await getTranslations({ locale: activeLocale, namespace: 'EventDetail' });
  const ta = await getTranslations({ locale: activeLocale, namespace: 'Availability' });
  const event = getEventBySlug(slug);
  if (!event || event.publicationStatus === 'draft') notFound();
  const tiers = getTiersByEvent(event.id);
  const classes = getClassesByEvent(event.id);
  const now = new Date();
  return (
    <main className="mx-auto max-w-[1280px] px-4 py-12 md:px-6 xl:px-12">
      <h1 className="text-3xl font-bold italic uppercase">{event.title[activeLocale]}</h1>
      <p className="mt-2 text-[#B3B3B3]">{event.description[activeLocale]}</p>
      <p className="mt-2 text-sm">{event.venue}, {event.city} • {formatDateTime(event.startAt, event.timezone, activeLocale)}</p>
      <h2 className="mt-8 text-xl font-bold">{t('tickets')}</h2>
      <ul className="mt-3 space-y-2">
        {tiers.map((tier) => (
          <li key={tier.id} className="flex justify-between border-b border-[#303030] py-2">
            <span>{tier.name[activeLocale]}</span>
            <span>{formatIDR(tier.priceIDR, activeLocale)} • {ta(ticketAvailability(tier, event.publicationStatus === 'cancelled', now))}</span>
          </li>
        ))}
        {tiers.length === 0 && <li className="text-[#B3B3B3]">{t('noTickets')}</li>}
      </ul>
      <h2 className="mt-8 text-xl font-bold">{t('participantClasses')}</h2>
      <ul className="mt-3 space-y-2">
        {classes.map((cls) => (
          <li key={cls.id} className="border-b border-[#303030] py-2">
            <span className="font-medium">{cls.label[activeLocale]}</span>
            <span className="ml-2 text-sm text-[#B3B3B3]">{formatIDR(cls.feeIDR, activeLocale)} • {ta(entryAvailability(cls, event.publicationStatus === 'cancelled', now))}</span>
          </li>
        ))}
        {classes.length === 0 && <li className="text-[#B3B3B3]">{t('noClasses')}</li>}
      </ul>
    </main>
  );
}
