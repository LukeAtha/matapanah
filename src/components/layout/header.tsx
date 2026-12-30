'use client';

import { useTranslations, useLocale } from 'next-intl';
import Image from 'next/image';
import { Link, usePathname, useRouter } from '@/i18n/navigation';
import { routing } from '@/i18n/routing';
import { useState, useRef, useEffect } from 'react';
import { useCart } from '@/features/account/cart-provider';
import { useDemo } from '@/features/account/demo-provider';

export function Header() {
  const t = useTranslations('Nav');
  const tCommon = useTranslations('Common');
  const tAccount = useTranslations('Account');
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const { totalItems } = useCart();
  const { user } = useDemo();

  useEffect(() => {
    const id = setTimeout(() => setMounted(true), 0);
    return () => clearTimeout(id);
  }, []);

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

  const navLinks = [
    { href: '/', label: t('home') },
    { href: '/events', label: t('events') },
    { href: '/ranking', label: t('ranking') },
    { href: '/shop', label: t('shop') },
  ] as const;

  return (
    <>
      <header className="sticky top-0 z-40 h-[72px] border-b border-[var(--mp-border)] bg-[#050505]">
      <div className="mx-auto flex h-full max-w-[1280px] items-center justify-between gap-4 px-4 md:px-6 xl:px-12">
        <Link href="/" className="inline-flex min-h-[44px] shrink-0 items-center">
          <Image
            src="/logo%20matapanah.png"
            alt="Matapanah"
            width={180}
            height={40}
            priority
            className="h-8 w-auto object-contain md:h-9"
          />
        </Link>

        <nav className="hidden items-center gap-6 md:flex" aria-label={t('mainNavigation')}>
          {navLinks.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`inline-flex min-h-[44px] items-center px-1 text-xs font-semibold uppercase tracking-wider transition-colors ${
                  active
                    ? 'text-[var(--mp-accent)]'
                    : 'text-[var(--mp-text-secondary)] hover:text-[var(--mp-text-primary)]'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <div
            role="radiogroup"
            aria-label={tCommon('language')}
            className="inline-flex rounded border border-[var(--mp-border)] bg-[var(--mp-surface)] p-0.5"
          >
            {routing.locales.map((l) => {
              const active = locale === l;
              return (
                <button
                  key={l}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => switchLocale(l)}
                  className={`inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded px-2.5 text-xs font-semibold uppercase transition-colors ${
                    active
                      ? 'bg-[var(--mp-accent)] text-black'
                      : 'text-[var(--mp-text-secondary)] hover:text-[var(--mp-text-primary)]'
                  }`}
                >
                  {l.toUpperCase()}
                </button>
              );
            })}
          </div>
          <Link
            href="/checkout/merch"
            className="inline-flex min-h-[44px] items-center gap-1.5 px-2 text-xs font-semibold uppercase tracking-wider text-[var(--mp-text-secondary)] hover:text-[var(--mp-text-primary)]"
          >
            <span>{t('cart')}</span>
            {mounted && totalItems > 0 && (
              <span className="rounded bg-[var(--mp-accent)] px-1.5 py-0.5 font-[Rajdhani] text-xs font-bold tabular-nums text-black">
                {totalItems}
              </span>
            )}
          </Link>
          <Link
            href="/account"
            className="inline-flex min-h-[44px] items-center gap-1.5 px-2 text-xs font-semibold uppercase tracking-wider text-[var(--mp-text-secondary)] hover:text-[var(--mp-text-primary)]"
          >
            {mounted && user && (
              <span className="h-2 w-2 rounded-full bg-[var(--mp-accent)]" aria-hidden="true" />
            )}
            <span>{t('account')}</span>
            {mounted && user && (
              <span className="rounded-sm border border-[var(--mp-accent)] px-1.5 py-0.5 text-xs font-bold text-[var(--mp-accent)]">
                {user.role === 'admin' ? tAccount('roleAdmin') : tAccount('roleUser')}
              </span>
            )}
          </Link>
          <Link
            href="/events/seri-pembuka-road-race-2026/tickets"
            className="inline-flex min-h-[44px] items-center rounded-sm bg-[var(--mp-accent)] px-4 py-2 text-xs font-bold uppercase tracking-wider text-black transition-colors hover:bg-[var(--mp-accent-hover)]"
          >
            {t('buyTickets')}
          </Link>
        </div>

        <button
          className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded border border-[var(--mp-border)] bg-[var(--mp-surface)] text-white md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? t('closeMenu') : t('openMenu')}
          aria-expanded={open}
          aria-controls="mobile-menu"
        >
          {open ? '✕' : '☰'}
        </button>
      </div>
      </header>

      {open && (
        <div
          id="mobile-menu"
          ref={menuRef}
          role="dialog"
          aria-label={t('mobileNavigation')}
          className="fixed inset-x-0 top-[72px] bottom-0 z-50 flex flex-col justify-between overflow-y-auto border-t border-[var(--mp-border)] bg-[#050505] px-4 py-6 md:hidden"
        >
          <nav className="flex flex-col divide-y divide-[var(--mp-border)]" aria-label={t('mobileNavigation')}>
            {navLinks.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`inline-flex min-h-[52px] items-center font-[Barlow_Condensed] text-2xl font-bold italic uppercase tracking-wide ${
                    active ? 'text-[var(--mp-accent)]' : 'text-[var(--mp-text-primary)]'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              href="/checkout/merch"
              onClick={() => setOpen(false)}
              className="inline-flex min-h-[52px] items-center justify-between font-[Barlow_Condensed] text-2xl font-bold italic uppercase tracking-wide text-[var(--mp-text-primary)]"
            >
              <span>{t('cart')}</span>
              {mounted && totalItems > 0 && (
                <span className="rounded bg-[var(--mp-accent)] px-2 py-0.5 font-[Rajdhani] text-base font-bold tabular-nums text-black">
                  {totalItems}
                </span>
              )}
            </Link>
            <Link
              href="/account"
              onClick={() => setOpen(false)}
              className="inline-flex min-h-[52px] items-center justify-between font-[Barlow_Condensed] text-2xl font-bold italic uppercase tracking-wide text-[var(--mp-text-primary)]"
            >
              <span className="inline-flex items-center gap-2">
                {mounted && user && (
                  <span className="h-2.5 w-2.5 rounded-full bg-[var(--mp-accent)]" aria-hidden="true" />
                )}
                <span>{t('account')}</span>
              </span>
              {mounted && user && (
                <span className="rounded-sm border border-[var(--mp-accent)] px-2 py-0.5 text-xs font-bold text-[var(--mp-accent)]">
                  {user.role === 'admin' ? tAccount('roleAdmin') : tAccount('roleUser')}
                </span>
              )}
            </Link>
          </nav>

          <div className="mt-8 space-y-4 border-t border-[var(--mp-border)] pt-6">
            <div className="flex gap-2">
              {routing.locales.map((l) => (
                <button
                  key={l}
                  type="button"
                  onClick={() => switchLocale(l)}
                  className={`inline-flex min-h-[44px] flex-1 items-center justify-center rounded border text-sm font-semibold uppercase ${
                    locale === l
                      ? 'border-[var(--mp-accent)] bg-[var(--mp-accent)] text-black'
                      : 'border-[var(--mp-border)] bg-[var(--mp-surface)] text-[var(--mp-text-primary)]'
                  }`}
                >
                  {l.toUpperCase()}
                </button>
              ))}
            </div>
            <Link
              href="/events/seri-pembuka-road-race-2026/tickets"
              onClick={() => setOpen(false)}
              className="inline-flex min-h-[44px] w-full items-center justify-center rounded-sm bg-[var(--mp-accent)] px-4 py-3 text-sm font-bold uppercase tracking-wider text-black"
            >
              {t('buyTickets')}
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
