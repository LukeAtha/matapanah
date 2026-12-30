'use client';

import { useCallback, useRef, useState } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { getClassesByEvent, getEventById } from '@/data/events';
import { formatIDR } from '@/domain/format';
import { Link } from '@/i18n/navigation';
import { useDemo } from '@/features/account/demo-provider';
import { useRegistration } from '@/features/account/registration-provider';
import {
  isDuplicateRegistration,
  validateEntryData,
} from '@/domain/registration';
import type { EntryPaymentOutcome } from '@/domain/registration';
import { getEntryValidationMessages } from '@/i18n/entry-validation';
import type { Registration } from '@/domain/types';
import { Button } from '@/components/ui/button';

type PayStatus = 'idle' | 'pending' | 'paid' | 'failed';

export default function CheckoutEntryPage() {
  const t = useTranslations('Checkout') as (key: string) => string;
  const tr = useTranslations('Register') as (key: string) => string;
  const tStatus = useTranslations('Status') as (key: string) => string;
  const locale = useLocale() as 'id' | 'en';
  const { user, login } = useDemo();
  const { draft, submitRegistration, getUserRegistrations } = useRegistration();
  const [payStatus, setPayStatus] = useState<PayStatus>('idle');
  const [errorKey, setErrorKey] = useState<string | null>(null);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [registration, setRegistration] = useState<
    Pick<Registration, 'registrationNumber' | 'paymentStatus' | 'reviewStatus'> | null
  >(null);
  const pendingRef = useRef(false);

  const classes = getClassesByEvent(draft ? draft.eventId : '');
  const cls = classes.find((c) => c.id === draft?.classId);
  const event = getEventById(draft ? draft.eventId : '');
  const feeIDR = cls ? cls.feeIDR : 0;

  const confirm = useCallback(() => {
    if (!draft || !cls) return;
    if (!user) {
      login('user');
      return;
    }
    if (pendingRef.current || payStatus !== 'idle') return;

    const validation = validateEntryData(draft.data, cls);
    if (!validation.ok) {
      const messages = getEntryValidationMessages(validation.errors, tr);
      setErrorKey(null);
      setValidationError(
        messages.length > 0 ? messages.join(' ') : tr('validationError'),
      );
      return;
    }
    setValidationError(null);

    const myRegistrations = getUserRegistrations(user.id);
    if (
      isDuplicateRegistration(
        myRegistrations,
        user.id,
        draft.eventId,
        draft.classId,
      )
    ) {
      setErrorKey('duplicateRegistration');
      return;
    }

    pendingRef.current = true;
    setPayStatus('pending');
    setErrorKey(null);
    setRegistration(null);

    setTimeout(() => {
      pendingRef.current = false;
      const paymentOutcome: EntryPaymentOutcome =
        feeIDR > 0 && Math.random() <= 0.3 ? 'failed' : 'paid';

      const result = submitRegistration({
        userId: user.id,
        eventId: draft.eventId,
        classId: draft.classId,
        mode: draft.mode,
        feeIDR,
        capacity: cls.capacity,
        baseReserved: cls.reserved,
        paymentOutcome,
      });

      if (result.ok && result.registration) {
        setPayStatus('paid');
        setRegistration({
          registrationNumber: result.registration.registrationNumber,
          paymentStatus: result.registration.paymentStatus,
          reviewStatus: result.registration.reviewStatus,
        });
        return;
      }

      if (result.status === 'failed') {
        setPayStatus('failed');
        setErrorKey(result.errorCode ?? 'paymentFailed');
        return;
      }

      if (result.status === 'duplicate') {
        setPayStatus('idle');
        setErrorKey('duplicateRegistration');
        return;
      }

      if (result.status === 'full') {
        setPayStatus('idle');
        setErrorKey('classFull');
        return;
      }

      setPayStatus('idle');
      setErrorKey('general');
    }, 800);
  }, [
    user,
    login,
    draft,
    cls,
    feeIDR,
    payStatus,
    submitRegistration,
    getUserRegistrations,
    tr,
  ]);

  if (!draft) {
    return (
      <div className="mx-auto max-w-[1280px] px-4 py-12 md:px-6 xl:px-12">
        <h1 className="font-[Barlow_Condensed] text-3xl font-bold italic uppercase text-[#F5F5F5]">
          {t('entryTitle')}
        </h1>
        <div className="mt-6 max-w-md rounded border border-[#292929] bg-[#161616] p-6">
          <p className="text-[#A1A1AA]">{t('noDraft')}</p>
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

  const eventName = event ? event.title[locale] : draft.eventId;
  const className = cls ? cls.label[locale] : draft.classId;

  return (
    <div className="mx-auto max-w-[1280px] px-4 py-12 md:px-6 xl:px-12">
      <h1 className="text-3xl font-bold italic uppercase">{t('entryTitle')}</h1>
      <p className="mt-2 text-[#A1A1AA]">{t('demoDisclaimer')}</p>

      <div className="mt-6 space-y-2 text-sm text-[#A1A1AA]">
        <p>{tr('event')}: {eventName}</p>
        <p>{tr('class')}: {className}</p>
        <p>{tr('type')}: {tStatus(`mode.${draft.mode}`)}</p>
        <p>{tr('fee')}: {formatIDR(feeIDR, locale)}</p>
      </div>

      <div className="mt-6 space-y-3">
        {!registration && (
          !user ? (
            <Button onClick={() => login('user')}>{t('loginPrompt')}</Button>
          ) : (
            <Button
              onClick={confirm}
              disabled={payStatus !== 'idle'}
            >
              {payStatus === 'pending' ? t('processing') : t('confirm')}
            </Button>
          )
        )}
        {payStatus === 'failed' && (
          <button
            onClick={() => {
              setPayStatus('idle');
              setErrorKey(null);
              setValidationError(null);
            }}
            className="ml-3 rounded border border-white/40 px-4 py-2 text-white min-h-[44px]"
          >
            {t('retry')}
          </button>
        )}
        {validationError ? (
          <p className="text-sm text-red-400" role="alert">
            {validationError}
          </p>
        ) : errorKey ? (
          <p className="text-sm text-red-400" role="alert">
            {t(`error.${errorKey}`)}
          </p>
        ) : null}
      </div>

      {registration && (
        <div className="mt-6 rounded border border-[#292929] p-4">
          <h2 className="text-xl font-bold">{t('confirmationNumber')}</h2>
          <p className="font-mono text-lg">{registration.registrationNumber}</p>
          <p>{t('paymentStatus')}: {tStatus(`payment.${registration.paymentStatus}`)}</p>
          <p>{t('reviewStatus')}: {tStatus(`review.${registration.reviewStatus}`)}</p>
          <p className="mt-2 text-xs text-[#A1A1AA]">{t('reviewNote')}</p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link
              href="/account/entries"
              className="inline-flex min-h-[44px] items-center rounded-sm bg-[#09AA9E] px-4 py-2 text-xs font-bold uppercase tracking-wider text-black hover:bg-[#0B7269]"
            >
              {t('myRegistrations')}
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
  );
}
