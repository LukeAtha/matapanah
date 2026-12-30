'use client';

import { Suspense, useCallback, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { useTranslations, useLocale } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { useDemo } from '@/features/account/demo-provider';
import { useTicket } from '@/features/account/ticket-provider';
import { Button } from '@/components/ui/button';
import { getEventBySlug, getTiersByEvent } from '@/data/events';
import { formatIDR } from '@/domain/format';
import { validateTicketCheckout } from '@/domain/checkout';

function CheckoutTicketContent() {
  const { user, login } = useDemo();
  const { addTicket } = useTicket();
  const t = useTranslations('Checkout') as (key: string) => string;
  const locale = useLocale() as 'id' | 'en';
  const searchParams = useSearchParams();

  const eventSlug = searchParams.get('eventSlug') || '';
  const tierId = searchParams.get('tierId') || '';
  const qtyParam = searchParams.get('qty');
  const quantity = qtyParam ? Math.max(1, Math.floor(Number(qtyParam))) : 1;

  const event = getEventBySlug(eventSlug);
  const tiers = event ? getTiersByEvent(event.id) : [];
  const tier = tiers.find((t) => t.id === tierId);

  const [status, setStatus] = useState<'idle' | 'pending' | 'success' | 'error'>('idle');
  const [errorKey, setErrorKey] = useState<string | null>(null);
  const [ticketNumber, setTicketNumber] = useState<string | null>(null);

  const confirm = useCallback(() => {
    if (!user) {
      login('user');
      return;
    }
    if (status === 'pending') return;

    setStatus('pending');
    setErrorKey(null);
    setTicketNumber(null);

    setTimeout(() => {
      const validation = validateTicketCheckout(
        tier,
        quantity,
        event?.publicationStatus === 'cancelled',
        new Date(),
      );

      if (!validation.ok) {
        setStatus('error');
        setErrorKey(validation.errorKey ?? 'general');
        return;
      }

      if (!tier || !event) return;
      const ticket = addTicket({
        eventId: event.id,
        tierId: tier.id,
        userId: user.id,
        quantity,
        totalIDR: validation.totalIDR ?? 0,
        paymentStatus: 'paid',
      });
      setTicketNumber(ticket.ticketNumber);
      setStatus('success');
    }, 800);
  }, [user, login, status, tier, quantity, event, addTicket]);

  const errorMessage = errorKey
    ? t(`error.${errorKey}`)
    : t('error.general');

  if (!tier) {
    return (
      <div className="mx-auto max-w-[1280px] px-4 py-12 md:px-6 xl:px-12">
        <h1 className="font-[Barlow_Condensed] text-3xl font-bold italic uppercase text-[#F5F5F5]">
          {t('ticketTitle')}
        </h1>
        <div className="mt-6 max-w-md rounded border border-[#292929] bg-[#161616] p-6">
          <p className="text-[#A1A1AA]">{t('error.general')}</p>
          <Link
            href="/events"
            className="mt-4 inline-flex min-h-[44px] items-center rounded bg-[#09AA9E] px-4 py-2 text-sm font-semibold text-black hover:bg-[#0B7269]"
          >
            {t('backToEvents')}
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1280px] px-4 py-12 md:px-6 xl:px-12">
      <h1 className="font-[Barlow_Condensed] text-3xl font-bold italic uppercase text-[#F5F5F5]">
        {t('ticketTitle')}
      </h1>
      <p className="mt-2 text-[#A1A1AA]">{t('demoDisclaimer')}</p>

      <div className="mt-6 max-w-md rounded border border-[#292929] bg-[#161616] p-6">
        <div className="space-y-2 border-b border-[#292929] pb-4 text-sm text-[#A1A1AA]">
          {event && <p className="font-medium text-[#F5F5F5]">{event.title[locale]}</p>}
          <p>{tier.name[locale]} • {formatIDR(tier.priceIDR, locale)} {t('perTicket')}</p>
          <p>{t('quantityLabel')}: {quantity}</p>
          <p className="font-[Rajdhani] text-lg font-bold tabular-nums text-[#09AA9E]">
            {t('totalLabel')}: {formatIDR(tier.priceIDR * quantity, locale)}
          </p>
        </div>

        <div className="mt-5 space-y-3">
          {status !== 'success' && (
            !user ? (
              <Button onClick={() => login('user')}>{t('loginPrompt')}</Button>
            ) : (
              <Button
                onClick={confirm}
                disabled={status === 'pending'}
              >
                {status === 'pending' ? t('processing') : t('confirm')}
              </Button>
            )
          )}
          {status === 'error' && (
            <button
              onClick={() => {
                setStatus('idle');
                setErrorKey(null);
              }}
              className="ml-3 rounded border border-white/40 px-4 py-2 text-white min-h-[44px]"
            >
              {t('retry')}
            </button>
          )}
          {status === 'error' && errorKey && (
            <p className="text-sm text-red-400" role="alert">{errorMessage}</p>
          )}
          {status === 'success' && (
            <div className="text-[#09AA9E]" role="status">
              <p>{t('success')}</p>
              {ticketNumber && (
                <p className="mt-1 font-mono text-white">
                  {t('ticketNumber')}: {ticketNumber}
                </p>
              )}
              <div className="mt-3 flex flex-wrap gap-3">
                <Link
                  href="/account/tickets"
                  className="inline-flex min-h-[44px] items-center rounded-sm bg-[#09AA9E] px-4 py-2 text-xs font-bold uppercase tracking-wider text-black hover:bg-[#0B7269]"
                >
                  {t('myTickets')}
                </Link>
                <Link
                  href="/events"
                  className="inline-flex min-h-[44px] items-center rounded-sm border border-[#292929] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#F5F5F5] hover:border-[#09AA9E]"
                >
                  {t('continueBrowsing')}
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function CheckoutTicketPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-[1280px] px-4 py-12 text-[#A1A1AA]">…</div>}>
      <CheckoutTicketContent />
    </Suspense>
  );
}
