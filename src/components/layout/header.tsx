'use client';

import { useTranslations, useLocale } from 'next-intl';
import { Link, usePathname, useRouter } from '@/i18n/navigation';
import { routing } from '@/i18n/routing';
import { useState, useRef, useEffect } from 'react';

export function Header() {
  const t = useTranslations('Nav');
  const tCommon = useTranslations('Common');
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const switchLocale = (nextLocale: string) => {
    const search = typeof window !== 'undefined' ? window.location.search : '';
    router.replace(`${pathname}${search}`, { locale: nextLocale });
    setOpen(false);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  return (
    <header className="border-b border-[#292929] bg-[#050505]">
      <div className="mx-auto flex max-w-[1280px] items-center justify-between px-4 py-3 md:px-6 xl:px-12">
        <Link href="/" className="text-xl font-black italic uppercase tracking-tight text-[#F5F5F5]">
          MATAPANAH
        </Link>
        <nav className="hidden items-center gap-6 md:flex" aria-label={t('mainNavigation')}>
          <Link href="/" className="text-sm text-[#A1A1AA] hover:text-[#F5F5F5]">{t('home')}</Link>
          <Link href="/events" className="text-sm text-[#A1A1AA] hover:text-[#F5F5F5]">{t('events')}</Link>
          <Link href="/ranking" className="text-sm text-[#A1A1AA] hover:text-[#F5F5F5]">{t('ranking')}</Link>
          <Link href="/shop" className="text-sm text-[#A1A1AA] hover:text-[#F5F5F5]">{t('shop')}</Link>
        </nav>
        <div className="hidden items-center gap-3 md:flex">
          <select
            aria-label={tCommon('language')}
            defaultValue={locale}
            onChange={(e) => switchLocale(e.target.value)}
            className="rounded border border-[#292929] bg-[#161616] px-2 py-1 text-sm text-[#F5F5F5]"
          >
            {routing.locales.map((l) => (
              <option key={l} value={l}>{l.toUpperCase()}</option>
            ))}
          </select>
          <Link href="/account" className="text-sm text-[#A1A1AA] hover:text-[#F5F5F5]">{t('account')}</Link>
          <Link href="/events" className="rounded bg-[#39FF14] px-3 py-1.5 text-sm font-medium text-black">
            {t('buyTickets')}
          </Link>
        </div>
        <button
          className="md:hidden min-h-[44px] min-w-[44px] text-white"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? t('closeMenu') : t('openMenu')}
          aria-expanded={open}
          aria-controls="mobile-menu"
        >
          ☰
        </button>
      </div>
      {open && (
        <div id="mobile-menu" ref={menuRef} className="border-t border-[#292929] bg-[#161616] px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-3" aria-label={t('mobileNavigation')}>
            <Link href="/" onClick={() => setOpen(false)} className="inline-flex min-h-[44px] items-center px-3 py-2 text-sm text-white">{t('home')}</Link>
            <Link href="/events" onClick={() => setOpen(false)} className="inline-flex min-h-[44px] items-center px-3 py-2 text-sm text-white">{t('events')}</Link>
            <Link href="/ranking" onClick={() => setOpen(false)} className="inline-flex min-h-[44px] items-center px-3 py-2 text-sm text-white">{t('ranking')}</Link>
            <Link href="/shop" onClick={() => setOpen(false)} className="inline-flex min-h-[44px] items-center px-3 py-2 text-sm text-white">{t('shop')}</Link>
            <Link href="/account" onClick={() => setOpen(false)} className="inline-flex min-h-[44px] items-center px-3 py-2 text-sm text-white">{t('account')}</Link>
          </nav>
          <div className="mt-4 flex gap-2">
            {routing.locales.map((l) => (
              <button key={l} onClick={() => switchLocale(l)} className="rounded border border-[#292929] inline-flex min-h-[44px] items-center justify-center px-3 py-2 text-sm text-[#F5F5F5]">
                {l.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}