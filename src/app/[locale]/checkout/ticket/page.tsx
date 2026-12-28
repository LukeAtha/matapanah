'use client';

import { useCallback, useState } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { useDemo } from '@/features/account/demo-provider';
import { useTicket } from '@/features/account/ticket-provider';
import { Button } from '@/components/ui/button';
import { getEventBySlug, getTiersByEvent } from '@/data/events';
import { formatIDR } from '@/domain/format';
import { validateTicketCheckout } from '@/domain/checkout';

function parseQueryParam(key: string): string | null {
  if (typeof window === 'undefined') return null;
  return new URLSearchParams(window.location.search).get(key);
}

export default function CheckoutTicketPage() {
  const { user, login } = useDemo();
  const { addTicket } = useTicket();
  const t = useTranslations('Checkout') as (key: string) => string;
  const locale = useLocale() as 'id' | 'en';

  const eventSlug = parseQueryParam('eventSlug') || '';
  const tierId = parseQueryParam('tierId') || '';
  const qtyParam = parseQueryParam('qty');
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

  return (
    <main className="mx-auto max-w-[1280px] px-4 py-12 md:px-6 xl:px-12">
      <h1 className="text-3xl font-bold italic uppercase">{t('ticketTitle')}</h1>
      <p className="mt-2 text-[#B3B3B3]">{t('demoDisclaimer')}</p>

      {tier && (
        <div className="mt-6 space-y-2 text-sm text-[#B3B3B3]">
          {event && <p className="font-medium text-white">{event.title[locale]}</p>}
          <p>{tier.name[locale]} • {formatIDR(tier.priceIDR, locale)} {t('perTicket')}</p>
          <p>{t('quantityLabel')}: {quantity}</p>
          <p>{t('totalLabel')}: {formatIDR(tier.priceIDR * quantity, locale)}</p>
        </div>
      )}

      <div className="mt-6 space-y-3">
        <Button
          onClick={confirm}
          disabled={status === 'pending'}
        >
          {status === 'pending' ? t('processing') : t('confirm')}
        </Button>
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
          <div className="text-[#39FF14]" role="status">
            <p>{t('success')}</p>
            {ticketNumber && (
              <p className="mt-1 font-mono text-white">
                {t('ticketNumber')}: {ticketNumber}
              </p>
            )}
            <p className="mt-1">
              <Link href="/account/tickets" className="underline">
                {t('myTickets')}
              </Link>
            </p>
          </div>
        )}
      </div>
    </main>
  );
}
