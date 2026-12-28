'use client';

import { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useTranslations, useLocale } from 'next-intl';
import { getEventBySlug, getClassesByEvent } from '@/data/events';
import { entryAvailability } from '@/domain/availability';
import { formatIDR } from '@/domain/format';
import { validateEntryData, isDuplicateRegistration } from '@/domain/registration';
import { getEntryValidationMessages } from '@/i18n/entry-validation';
import { useDemo } from '@/features/account/demo-provider';
import { useRegistration } from '@/features/account/registration-provider';
import { Button } from '@/components/ui/button';

type Step = 'select' | 'form' | 'review';

export default function RegisterPage() {
  const params = useParams<{ slug: string }>();
  const router = useRouter();
  const t = useTranslations('Register') as (key: string) => string;
  const ta = useTranslations('Availability') as (key: string) => string;
  const locale = useLocale() as 'id' | 'en';
  const { user } = useDemo();
  const { setDraft, getUserRegistrations } = useRegistration();
  const [step, setStep] = useState<Step>('select');
  const [classId, setClassId] = useState<string | null>(null);
  const [data, setData] = useState({ name: '', teamName: '', memberCount: '' });
  const [error, setError] = useState<string | null>(null);

  const event = getEventBySlug(params.slug);
  const classes = event ? getClassesByEvent(event.id) : [];

  const myRegistrations = user ? getUserRegistrations(user.id) : [];

  const selected = classes.find((c) => c.id === classId);

  const handleSelect = (cls: (typeof classes)[number]) => {
    if (!event) return;
    const avail = entryAvailability(
      cls,
      event.publicationStatus === 'cancelled',
      new Date(),
    );
    if (avail !== 'open') {
      setError(t('classNotAvailable'));
      return;
    }
    if (
      user &&
      isDuplicateRegistration(myRegistrations, user.id, event.id, cls.id)
    ) {
      setError(t('duplicateRegistration'));
      return;
    }
    setClassId(cls.id);
    setStep('form');
    setError(null);
  };

  const handleFieldChange = (key: string, value: string) => {
    setData((prev) => ({ ...prev, [key]: value }));
    setError(null);
  };

  const goToReview = () => {
    if (!selected) return;
    const memberCount =
      selected.mode === 'team' ? Number(data.memberCount) || 1 : undefined;
    const formData = {
      name: data.name,
      teamName: data.teamName || undefined,
      memberCount,
    };
    const validation = validateEntryData(formData, selected);
    if (!validation.ok) {
      const messages = getEntryValidationMessages(validation.errors, t);
      setError(messages.length > 0 ? messages.join(' ') : t('validationError'));
      return;
    }
    setStep('review');
    setError(null);
  };

  const proceedToCheckout = () => {
    if (!event || !selected || !user) return;
    if (
      isDuplicateRegistration(myRegistrations, user.id, event.id, selected.id)
    ) {
      setError(t('duplicateRegistration'));
      return;
    }
    const memberCount =
      selected.mode === 'team' ? Number(data.memberCount) || 1 : undefined;
    setDraft({
      eventId: event.id,
      classId: selected.id,
      mode: selected.mode,
      data: {
        name: data.name,
        teamName: data.teamName || undefined,
        memberCount,
      },
    });
    router.replace('/checkout/entry');
  };

  const back = () => {
    if (step === 'form') setStep('select');
    if (step === 'review') setStep('form');
    setError(null);
  };

  if (!event) return <main className="p-6">{t('eventNotFound')}</main>;

  return (
    <main className="mx-auto max-w-[1280px] px-4 py-12 md:px-6 xl:px-12">
      <h1 className="text-3xl font-bold italic uppercase">
        {t('title')} • {event.title[locale]}
      </h1>
      <p className="mt-2 text-[#B3B3B3]">{event.venue}, {event.city}</p>

      {error && (
        <p className="mt-4 text-sm text-red-400" role="alert">
          {error}
        </p>
      )}

      {step === 'select' && (
        <section className="mt-6">
          <h2 className="text-xl font-bold">{t('selectClass')}</h2>
          {classes.length === 0 ? (
            <p className="mt-3 text-[#B3B3B3]">{t('noClasses')}</p>
          ) : (
            <ul className="mt-3 space-y-2">
              {classes.map((cls) => {
                const avail = entryAvailability(
                  cls,
                  event.publicationStatus === 'cancelled',
                  new Date(),
                );
                const disabled = avail !== 'open';
                const already =
                  user &&
                  isDuplicateRegistration(
                    myRegistrations,
                    user.id,
                    event.id,
                    cls.id,
                  );
                return (
                  <li key={cls.id}>
                    <button
                      onClick={() => handleSelect(cls)}
                      disabled={Boolean(disabled || already)}
                      className={`block w-full rounded border p-4 text-left ${
                        disabled || already ? 'opacity-50' : 'border-[#303030]'
                      }`}
                    >
                      <div className="flex justify-between">
                        <span className="font-medium">{cls.label[locale]}</span>
                        <span>{formatIDR(cls.feeIDR, locale)}</span>
                      </div>
                      <p className="text-sm text-[#B3B3B3]">
                        {ta(avail)} • {cls.requirements[locale]}
                      </p>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      )}

      {step === 'form' && selected && (
        <section className="mt-6">
          <h2 className="text-xl font-bold">{t('registrationForm')}</h2>
          <form onSubmit={(e) => { e.preventDefault(); goToReview(); }} className="space-y-4">
            <label className="block">
              <span className="font-medium">{t('name')}</span>
              <input
                value={data.name}
                onChange={(e) => handleFieldChange('name', e.target.value)}
                required
                className="mt-1 w-full rounded border border-[#303030] bg-[#121212] px-3 py-2 text-white"
              />
            </label>
            {selected.mode === 'team' && (
              <>
                <label className="block">
                  <span className="font-medium">{t('teamName')}</span>
                  <input
                    value={data.teamName}
                    onChange={(e) =>
                      handleFieldChange('teamName', e.target.value)
                    }
                    required
                    className="mt-1 w-full rounded border border-[#303030] bg-[#121212] px-3 py-2 text-white"
                  />
                </label>
                <label className="block">
                  <span className="font-medium">{t('memberCount')}</span>
                  <input
                    type="number"
                    min="1"
                    value={data.memberCount}
                    onChange={(e) =>
                      handleFieldChange('memberCount', e.target.value)
                    }
                    className="mt-1 w-full rounded border border-[#303030] bg-[#121212] px-3 py-2 text-white"
                  />
                </label>
              </>
            )}
            <p className="text-sm text-[#B3B3B3]">
              {selected.requirements[locale]}
            </p>
            <div className="flex gap-3 mt-2">
              <button
                type="button"
                onClick={back}
                className="rounded border border-white/40 px-4 py-2 text-white min-h-[44px]"
              >
                {t('back')}
              </button>
              <Button type="submit">{t('next')}</Button>
            </div>
          </form>
        </section>
      )}

      {step === 'review' && selected && (
        <section className="mt-6">
          <h2 className="text-xl font-bold">{t('review')}</h2>
          <ul className="mt-3 space-y-2 text-sm">
            <li>{t('event')}: {event.title[locale]}</li>
            <li>{t('class')}: {selected.label[locale]}</li>
            <li>{t('type')}: {selected.mode === 'team' ? t('team') : t('solo')}</li>
            <li>{t('name')}: {data.name}</li>
            {selected.mode === 'team' && (
              <>
                <li>{t('teamName')}: {data.teamName}</li>
                <li>{t('memberCount')}: {data.memberCount}</li>
              </>
            )}
            <li>{t('fee')}: {formatIDR(selected.feeIDR, locale)}</li>
          </ul>
          <div className="flex gap-3 mt-4">
            <button
              onClick={back}
              className="rounded border border-white/40 px-4 py-2 text-white min-h-[44px]"
            >
              {t('back')}
            </button>
            <Button onClick={proceedToCheckout}>
              {selected.feeIDR === 0 ? t('submitFree') : t('submitPay')}
            </Button>
          </div>
        </section>
      )}
    </main>
  );
}
