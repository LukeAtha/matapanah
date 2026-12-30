import { notFound } from 'next/navigation';
import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { getEventBySlug, getTiersByEvent, getClassesByEvent } from '@/data/events';
import { getEventLifecycle, type EventLifecycle } from '@/domain/event-lifecycle';
import { ticketAvailability, entryAvailability } from '@/domain/availability';
import { formatDateTime, formatIDR } from '@/domain/format';

const LIFECYCLE_LABEL_KEYS: Record<EventLifecycle, string> = {
  upcoming: 'statusUpcoming',
  ongoing: 'statusOngoing',
  completed: 'statusCompleted',
  cancelled: 'statusCancelled',
};

export default async function EventDetailPage({ params }: { params: Promise<{ slug: string; locale: string }> }) {
  const { slug, locale } = await params;
  const activeLocale = locale === 'en' ? 'en' : 'id';
  const t = await getTranslations({ locale: activeLocale, namespace: 'EventDetail' });
  const ta = await getTranslations({ locale: activeLocale, namespace: 'Availability' });
  const tc = await getTranslations({ locale: activeLocale, namespace: 'Checkout' });
  const ts = await getTranslations({ locale: activeLocale, namespace: 'Status' });
  const te = await getTranslations({ locale: activeLocale, namespace: 'Events' });
  const th = await getTranslations({ locale: activeLocale, namespace: 'Hero' });
  const event = getEventBySlug(slug);
  if (!event || event.publicationStatus === 'draft') notFound();
  const tiers = getTiersByEvent(event.id);
  const classes = getClassesByEvent(event.id);
  const now = new Date();
  const lifecycle = getEventLifecycle(event, now);
  const isActive = lifecycle === 'upcoming' || lifecycle === 'ongoing';

  return (
    <div className="mx-auto max-w-[1280px] px-4 py-12 md:px-6 xl:px-12">
      <Link href="/events" className="inline-flex min-h-[44px] items-center text-sm text-[#09AA9E] hover:underline">
        ← {tc('backToEvents')}
      </Link>
      <div className="mt-2 flex flex-wrap items-center gap-3">
        <h1 className="font-[Barlow_Condensed] text-3xl font-bold italic uppercase text-[#F5F5F5] md:text-4xl">
          {event.title[activeLocale]}
        </h1>
        <span
          className={`rounded-sm border px-2.5 py-1 text-xs font-medium ${
            isActive
              ? 'border-[#09AA9E] bg-[#050505] text-[#09AA9E]'
              : 'border-[#292929] bg-[#0D0D0D] text-[#A1A1AA]'
          }`}
        >
          {te(LIFECYCLE_LABEL_KEYS[lifecycle])}
        </span>
      </div>
      <p className="mt-2 text-[#A1A1AA]">{event.description[activeLocale]}</p>
      <p className="mt-2 text-sm text-[#F5F5F5]">
        {event.venue}, {event.city} • {formatDateTime(event.startAt, event.timezone, activeLocale)}
      </p>

      <div className="mt-6 flex flex-wrap gap-3">
        {tiers.length > 0 && (
          <Link
            href={`/events/${event.slug}/tickets`}
            className="inline-flex min-h-[44px] items-center justify-center rounded-sm bg-[#09AA9E] px-5 py-2.5 text-sm font-bold uppercase tracking-wider text-black hover:bg-[#0B7269]"
          >
            {th('buyTickets')}
          </Link>
        )}
        {classes.length > 0 && (
          <Link
            href={`/events/${event.slug}/register`}
            className="inline-flex min-h-[44px] items-center justify-center rounded-sm border border-[#09AA9E] px-5 py-2.5 text-sm font-semibold uppercase tracking-wider text-[#09AA9E] hover:bg-[#09AA9E]/10"
          >
            {th('enterRace')}
          </Link>
        )}
      </div>

      {event.sessions.length > 0 && (
        <section className="mt-10">
          <h2 className="font-[Barlow_Condensed] text-2xl font-bold italic uppercase text-[#F5F5F5]">
            {t('sessionsTitle')}
          </h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {event.sessions.map((s) => (
              <li
                key={s.id}
                className="flex flex-wrap items-center justify-between gap-2 rounded-none border border-[#292929] bg-[#161616] p-4 text-sm"
              >
                <span className="font-medium text-[#F5F5F5]">{s.label[activeLocale]}</span>
                <span className="font-[Rajdhani] tabular-nums text-[#A1A1AA]">
                  {formatDateTime(s.startAt, event.timezone, activeLocale)}
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="mt-10">
        <h2 className="font-[Barlow_Condensed] text-2xl font-bold italic uppercase text-[#F5F5F5]">
          {t('techInfoTitle')}
        </h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          <div className="rounded-none border border-[#292929] bg-[#161616] p-4 text-sm text-[#A1A1AA]">
            {t('paddockInfo')}
          </div>
          <div className="rounded-none border border-[#292929] bg-[#161616] p-4 text-sm text-[#A1A1AA]">
            {t('gateInfo')}
          </div>
          <div className="rounded-none border border-[#292929] bg-[#161616] p-4 text-sm text-[#A1A1AA]">
            {t('docsInfo')}
          </div>
        </div>
      </section>

      <h2 className="mt-10 font-[Barlow_Condensed] text-2xl font-bold italic uppercase text-[#F5F5F5]">
        {t('tickets')}
      </h2>
      <ul className="mt-4 space-y-3">
        {tiers.map((tier) => {
          const avail = ticketAvailability(tier, event.publicationStatus === 'cancelled', now);
          const remaining = Math.max(0, tier.capacity - tier.sold);
          const content = (
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-medium text-[#F5F5F5]">{tier.name[activeLocale]}</p>
                <p className="mt-1 font-[Rajdhani] text-xs uppercase tracking-wider tabular-nums text-[#A1A1AA]">
                  {t('remainingQuota', { remaining, capacity: tier.capacity })} • {t('salesCloses', { date: formatDateTime(tier.closesAt, event.timezone, activeLocale) })}
                </p>
              </div>
              <span className="text-sm text-[#A1A1AA]">
                <span className="font-[Rajdhani] text-lg font-bold tabular-nums text-[#09AA9E]">
                  {formatIDR(tier.priceIDR, activeLocale)}
                </span>{' '}
                • {ta(avail)}
              </span>
            </div>
          );
          return (
            <li key={tier.id}>
              {avail === 'open' ? (
                <Link
                  href={`/events/${event.slug}/tickets?tier=${tier.id}`}
                  className="block rounded-none border border-[#292929] bg-[#161616] p-4 transition-colors hover:border-[#09AA9E]"
                >
                  {content}
                </Link>
              ) : (
                <div className="rounded-none border border-[#292929] bg-[#161616] p-4 opacity-70">
                  {content}
                </div>
              )}
            </li>
          );
        })}
        {tiers.length === 0 && <li className="text-[#A1A1AA]">{t('noTickets')}</li>}
      </ul>

      <h2 className="mt-10 font-[Barlow_Condensed] text-2xl font-bold italic uppercase text-[#F5F5F5]">
        {t('participantClasses')}
      </h2>
      <ul className="mt-4 space-y-3">
        {classes.map((cls) => {
          const avail = entryAvailability(cls, event.publicationStatus === 'cancelled', now);
          const remaining = Math.max(0, cls.capacity - cls.reserved);
          const content = (
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-medium text-[#F5F5F5]">{cls.label[activeLocale]}</p>
                <p className="mt-1 font-[Rajdhani] text-xs uppercase tracking-wider tabular-nums text-[#A1A1AA]">
                  {t('remainingQuota', { remaining, capacity: cls.capacity })} • {t('salesCloses', { date: formatDateTime(cls.closesAt, event.timezone, activeLocale) })}
                </p>
              </div>
              <span className="text-sm text-[#A1A1AA]">
                <span className="font-[Rajdhani] text-lg font-bold tabular-nums text-[#09AA9E]">
                  {cls.feeIDR === 0 ? ts('payment.free') : formatIDR(cls.feeIDR, activeLocale)}
                </span>{' '}
                • {ta(avail)}
              </span>
            </div>
          );
          return (
            <li key={cls.id}>
              {avail === 'open' ? (
                <Link
                  href={`/events/${event.slug}/register?class=${cls.id}`}
                  className="block rounded-none border border-[#292929] bg-[#161616] p-4 transition-colors hover:border-[#09AA9E]"
                >
                  {content}
                </Link>
              ) : (
                <div className="rounded-none border border-[#292929] bg-[#161616] p-4 opacity-70">
                  {content}
                </div>
              )}
            </li>
          );
        })}
        {classes.length === 0 && <li className="text-[#A1A1AA]">{t('noClasses')}</li>}
      </ul>
    </div>
  );
}
