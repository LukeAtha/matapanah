'use client';

import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { useDemo } from '@/features/account/demo-provider';

export default function AccountPage() {
  const { user, login, logout } = useDemo();
  const t = useTranslations('Account') as (key: string) => string;
  return (
    <main className="mx-auto max-w-[1280px] px-4 py-12 md:px-6 xl:px-12">
      <h1 className="text-3xl font-bold italic uppercase">{t('title')}</h1>
      {user ? (
        <div className="mt-4 space-y-2">
          <p>{t('role')}: {user.role === 'admin' ? t('roleAdmin') : t('roleUser')}</p>
          <nav aria-label={t('navigation')} className="mt-4 flex flex-wrap gap-3">
            <Link href="/account/tickets" className="inline-flex min-h-[44px] items-center rounded border border-[#303030] px-4 py-2 text-white hover:border-[#39FF14]">
              {t('tickets')}
            </Link>
            <Link href="/account/entries" className="inline-flex min-h-[44px] items-center rounded border border-[#303030] px-4 py-2 text-white hover:border-[#39FF14]">
              {t('entries')}
            </Link>
            <Link href="/account/orders" className="inline-flex min-h-[44px] items-center rounded border border-[#303030] px-4 py-2 text-white hover:border-[#39FF14]">
              {t('orders')}
            </Link>
          </nav>
          <button onClick={logout} className="mt-4 rounded bg-[#39FF14] px-4 py-2 text-black min-h-[44px]">
            {t('logout')}
          </button>
        </div>
      ) : (
        <div className="mt-4">
          <p className="text-[#B3B3B3]">{t('loginRequired')}</p>
          <div className="mt-4 flex flex-wrap gap-3">
            <button onClick={() => login('user')} className="rounded border border-white/40 px-4 py-2 text-white min-h-[44px]">
              {t('loginUser')}
            </button>
            <button onClick={() => login('admin')} className="rounded border border-white/40 px-4 py-2 text-white min-h-[44px]">
              {t('loginAdmin')}
            </button>
          </div>
        </div>
      )}
    </main>
  );
}
