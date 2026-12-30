'use client';

import { Suspense, useState } from 'react';
import { useParams, useRouter, useSearchParams } from 'next/navigation';
import { useTranslations, useLocale } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { getEventBySlug, getClassesByEvent } from '@/data/events';
import { entryAvailability } from '@/domain/availability';
import { formatIDR } from '@/domain/format';
import { validateEntryData, isDuplicateRegistration } from '@/domain/registration';
import { getEntryValidationMessages } from '@/i18n/entry-validation';
import { useDemo } from '@/features/account/demo-provider';
import { useRegistration } from '@/features/account/registration-provider';
import { Button } from '@/components/ui/button';

type Step = 'select' | 'form' | 'review';

function RegisterContent() {
  const params = useParams<{ slug: string }>();
  const searchParams = useSearchParams();
  const router = useRouter();
  const t = useTranslations('Register') as (key: string) => string;
  const ta = useTranslations('Availability') as (key: string) => string;
  const tStatus = useTranslations('Status') as (key: string) => string;
  const locale = useLocale() as 'id' | 'en';
  const { user } = useDemo();
  const { setDraft, getUserRegistrations } = useRegistration();

  const event = getEventBySlug(params.slug);
  const classes = event ? getClassesByEvent(event.id) : [];
  const preselectedClass = searchParams.get('class');
  const initialSelected = preselectedClass ? classes.find((c) => c.id === preselectedClass) : undefined;

  const [step, setStep] = useState<Step>(initialSelected ? 'form' : 'select');
  const [classId, setClassId] = useState<string | null>(initialSelected ? initialSelected.id : null);
  const [data, setData] = useState({ name: '', teamName: '', memberCount: '', startNumber: '', vehicle: '' });
  const [agreed, setAgreed] = useState(false);
  const [error, setError] = useState<string | null>(null);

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
    if (!agreed) {
      setError(t('prerequisiteRequired'));
      return;
    }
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
    if (!event || !selected) return;
    if (
      user &&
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

  if (!event) {
    return (
      <div className="mx-auto max-w-[1280px] px-4 py-12 md:px-6 xl:px-12">
        <div className="max-w-md rounded border border-[#292929] bg-[#161616] p-6">
          <p className="text-[#A1A1AA]">{t('eventNotFound')}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1280px] px-4 py-12 md:px-6 xl:px-12">
      <Link href={`/events/${event.slug}`} className="inline-flex min-h-[44px] items-center text-sm text-[#09AA9E] hover:underline">
        ← {event.title[locale]}
      </Link>
      <h1 className="mt-2 font-[Barlow_Condensed] text-3xl font-bold italic uppercase text-[#F5F5F5]">
        {t('title')} • {event.title[locale]}
      </h1>
      <p className="mt-2 text-[#A1A1AA]">{event.venue}, {event.city}</p>

      <div className="mt-6 grid grid-cols-3 gap-2 border-y border-[#292929] py-3 text-xs font-semibold uppercase tracking-wider">
        <span className={step === 'select' ? 'text-[#09AA9E]' : 'text-[#A1A1AA]'}>{t('stepSelect')}</span>
        <span className={step === 'form' ? 'text-[#09AA9E]' : 'text-[#A1A1AA]'}>{t('stepForm')}</span>
        <span className={step === 'review' ? 'text-[#09AA9E]' : 'text-[#A1A1AA]'}>{t('stepReview')}</span>
      </div>

      {error && (
        <p className="mt-4 text-sm text-red-400" role="alert">
          {error}
        </p>
      )}

      {step === 'select' && (
        <section className="mt-6">
          <h2 className="text-xl font-bold">{t('selectClass')}</h2>
          {classes.length === 0 ? (
            <p className="mt-3 text-[#A1A1AA]">{t('noClasses')}</p>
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
                      className={`block w-full rounded border border-[#292929] bg-[#161616] p-4 text-left ${
                        disabled || already ? 'opacity-60' : 'hover:border-[#09AA9E]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-4">
                        <span className="font-medium text-[#F5F5F5]">{cls.label[locale]}</span>
                        <span className="font-[Rajdhani] text-lg font-bold tabular-nums text-[#09AA9E]">
                          {cls.feeIDR === 0 ? tStatus('payment.free') : formatIDR(cls.feeIDR, locale)}
                        </span>
                      </div>
                      <p className="text-sm text-[#A1A1AA]">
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
                className="mt-1 w-full rounded border border-[#292929] bg-[#121212] px-3 py-2 text-white"
              />
            </label>
            {selected.mode === 'solo' && selected.fields.includes('startNumber') && (
              <label className="block">
                <span className="font-medium">{t('startNumber')}</span>
                <input
                  value={data.startNumber}
                  onChange={(e) => handleFieldChange('startNumber', e.target.value)}
                  className="mt-1 w-full rounded-sm border border-[#292929] bg-[#161616] px-3 py-2 text-white"
                />
              </label>
            )}
            {selected.mode === 'solo' && selected.fields.includes('vehicle') && (
              <label className="block">
                <span className="font-medium">{t('vehicle')}</span>
                <input
                  value={data.vehicle}
                  onChange={(e) => handleFieldChange('vehicle', e.target.value)}
                  className="mt-1 w-full rounded-sm border border-[#292929] bg-[#161616] px-3 py-2 text-white"
                />
              </label>
            )}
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
                    className="mt-1 w-full rounded border border-[#292929] bg-[#121212] px-3 py-2 text-white"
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
                    className="mt-1 w-full rounded border border-[#292929] bg-[#121212] px-3 py-2 text-white"
                  />
                </label>
              </>
            )}
            <p className="text-sm text-[#A1A1AA]">
              {selected.requirements[locale]}
            </p>
            <label className="flex min-h-[44px] cursor-pointer items-center gap-3 text-sm text-[#F5F5F5]">
              <input
                type="checkbox"
                checked={agreed}
                onChange={(e) => {
                  setAgreed(e.target.checked);
                  if (e.target.checked && error === t('prerequisiteRequired')) setError(null);
                }}
                className="h-4 w-4 accent-[#09AA9E]"
              />
              <span>{t('prerequisiteConfirm')}</span>
            </label>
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
            {selected.mode === 'solo' && selected.fields.includes('startNumber') && (
              <label className="block">
                <span className="font-medium">{t('startNumber')}</span>
                <input
                  value={data.startNumber}
                  onChange={(e) => handleFieldChange('startNumber', e.target.value)}
                  className="mt-1 w-full rounded-sm border border-[#292929] bg-[#161616] px-3 py-2 text-white"
                />
              </label>
            )}
            {selected.mode === 'solo' && selected.fields.includes('vehicle') && (
              <label className="block">
                <span className="font-medium">{t('vehicle')}</span>
                <input
                  value={data.vehicle}
                  onChange={(e) => handleFieldChange('vehicle', e.target.value)}
                  className="mt-1 w-full rounded-sm border border-[#292929] bg-[#161616] px-3 py-2 text-white"
                />
              </label>
            )}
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
    </div>
  );
}

export default function RegisterPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-[1280px] px-4 py-12 text-[#A1A1AA]">…</div>}>
      <RegisterContent />
    </Suspense>
  );
}
