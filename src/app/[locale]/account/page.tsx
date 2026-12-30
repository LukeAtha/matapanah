'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { useDemo } from '@/features/account/demo-provider';
import { useTicket } from '@/features/account/ticket-provider';
import { useRegistration } from '@/features/account/registration-provider';
import { useOrder } from '@/features/account/order-provider';

export default function AccountPage() {
  const { user, login, logout, reset } = useDemo();
  const { getUserTickets } = useTicket();
  const { getUserRegistrations } = useRegistration();
  const { getUserOrders } = useOrder();
  const t = useTranslations('Account') as (key: string) => string;
  const tReg = useTranslations('Register') as (key: string) => string;
  const [confirmReset, setConfirmReset] = useState(false);

  const ticketCount = user ? getUserTickets(user.id).length : 0;
  const entryCount = user ? getUserRegistrations(user.id).length : 0;
  const orderCount = user ? getUserOrders(user.id).length : 0;

  return (
    <div className="mx-auto max-w-[1280px] px-4 py-12 md:px-6 xl:px-12">
      <h1 className="font-[Barlow_Condensed] text-3xl font-bold italic uppercase text-[#F5F5F5] md:text-4xl">
        {t('title')}
      </h1>
      {user ? (
        <div className="mt-6 space-y-6">
          <div className="inline-flex items-center gap-2 rounded-none border border-[#292929] bg-[#161616] px-4 py-2 text-sm">
            <span className="h-2 w-2 rounded-full bg-[#09AA9E]" aria-hidden="true" />
            <span className="text-[#A1A1AA]">{t('role')}:</span>
            <span className="font-semibold text-[#09AA9E]">
              {user.role === 'admin' ? t('roleAdmin') : t('roleUser')}
            </span>
          </div>
          <nav aria-label={t('navigation')} className="grid gap-3 sm:grid-cols-3">
            <Link
              href="/account/tickets"
              className="inline-flex min-h-[44px] items-center justify-between rounded-none border border-[#292929] bg-[#161616] px-4 py-3 text-sm font-medium text-[#F5F5F5] transition-colors hover:border-[#09AA9E] hover:text-[#09AA9E]"
            >
              <span>{t('tickets')}</span>
              <span className="font-[Rajdhani] font-bold tabular-nums text-[#09AA9E]">({ticketCount})</span>
            </Link>
            <Link
              href="/account/entries"
              className="inline-flex min-h-[44px] items-center justify-between rounded-none border border-[#292929] bg-[#161616] px-4 py-3 text-sm font-medium text-[#F5F5F5] transition-colors hover:border-[#09AA9E] hover:text-[#09AA9E]"
            >
              <span>{t('entries')}</span>
              <span className="font-[Rajdhani] font-bold tabular-nums text-[#09AA9E]">({entryCount})</span>
            </Link>
            <Link
              href="/account/orders"
              className="inline-flex min-h-[44px] items-center justify-between rounded-none border border-[#292929] bg-[#161616] px-4 py-3 text-sm font-medium text-[#F5F5F5] transition-colors hover:border-[#09AA9E] hover:text-[#09AA9E]"
            >
              <span>{t('orders')}</span>
              <span className="font-[Rajdhani] font-bold tabular-nums text-[#09AA9E]">({orderCount})</span>
            </Link>
          </nav>
          <div className="flex flex-wrap items-center gap-3 border-t border-[#292929] pt-6">
            <button
              onClick={logout}
              className="min-h-[44px] rounded-sm border border-[#292929] bg-[#161616] px-4 py-2 text-sm font-medium text-[#F5F5F5] hover:border-[#09AA9E]"
            >
              {t('logout')}
            </button>
            <button
              onClick={() => setConfirmReset(true)}
              className="min-h-[44px] rounded-sm border border-[#292929] px-4 py-2 text-sm text-[#A1A1AA] hover:text-[#F5F5F5]"
            >
              {t('resetDemo')}
            </button>
          </div>
          {confirmReset && (
            <div role="alertdialog" className="max-w-md rounded-none border border-[#292929] bg-[#161616] p-4 text-sm">
              <p className="text-[#F5F5F5]">{t('resetConfirm')}</p>
              <div className="mt-3 flex gap-2">
                <button
                  type="button"
                  onClick={() => {
                    reset();
                    setConfirmReset(false);
                  }}
                  className="min-h-[44px] rounded-sm bg-[#09AA9E] px-4 py-2 text-xs font-bold uppercase tracking-wider text-black"
                >
                  {t('resetDemo')}
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="min-h-[44px] rounded-sm border border-[#292929] px-4 py-2 text-xs text-[#A1A1AA]"
                >
                  {tReg('back')}
                </button>
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="mt-6 max-w-lg rounded-none border border-[#292929] bg-[#161616] p-6">
          <p className="text-[#A1A1AA]">{t('loginRequired')}</p>
          <div className="mt-4 flex flex-wrap gap-3">
            <button
              onClick={() => login('user')}
              className="min-h-[44px] rounded-sm bg-[#09AA9E] px-4 py-2 text-sm font-semibold text-black hover:bg-[#0B7269]"
            >
              {t('loginUser')}
            </button>
            <button
              onClick={() => login('admin')}
              className="min-h-[44px] rounded-sm border border-[#292929] bg-[#050505] px-4 py-2 text-sm text-[#F5F5F5] hover:border-[#09AA9E]"
            >
              {t('loginAdmin')}
            </button>
          </div>
          <div className="mt-5 border-t border-[#292929] pt-4">
            <button
              onClick={() => setConfirmReset(true)}
              className="min-h-[44px] rounded-sm border border-[#292929] px-4 py-2 text-sm text-[#A1A1AA] hover:text-[#F5F5F5]"
            >
              {t('resetDemo')}
            </button>
            {confirmReset && (
              <div role="alertdialog" className="mt-3 rounded-none border border-[#292929] bg-[#0D0D0D] p-4 text-sm">
                <p className="text-[#F5F5F5]">{t('resetConfirm')}</p>
                <div className="mt-3 flex gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      reset();
                      setConfirmReset(false);
                    }}
                    className="min-h-[44px] rounded-sm bg-[#09AA9E] px-4 py-2 text-xs font-bold uppercase tracking-wider text-black"
                  >
                    {t('resetDemo')}
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmReset(false)}
                    className="min-h-[44px] rounded-sm border border-[#292929] px-4 py-2 text-xs text-[#A1A1AA]"
                  >
                    {tReg('back')}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
