'use client';

import { useDemo } from '@/features/account/demo-provider';
import { useTranslations } from 'next-intl';
import { useEffect } from 'react';
import { Link, usePathname, useRouter } from '@/i18n/navigation';

const ADMIN_ROUTES = [
  { href: '/admin/events', key: 'nav.events' },
  { href: '/admin/tickets', key: 'nav.tickets' },
  { href: '/admin/entries', key: 'nav.entries' },
  { href: '/admin/results', key: 'nav.results' },
  { href: '/admin/products', key: 'nav.products' },
  { href: '/admin/orders', key: 'nav.orders' },
] as const;

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { user, ready } = useDemo();
  const router = useRouter();
  const pathname = usePathname();
  const t = useTranslations('Admin') as (key: string) => string;

  useEffect(() => {
    if (ready && (!user || user.role !== 'admin')) {
      router.replace('/');
    }
  }, [ready, user, router]);

  if (!ready || !user || user.role !== 'admin') {
    return <div className="p-6 text-[#A1A1AA]">{t('accessChecking')}</div>;
  }

  return (
    <div className="mx-auto flex w-full max-w-[1280px] flex-col md:flex-row">
      <aside className="w-full border-b border-[#292929] bg-[#0D0D0D] p-4 md:w-56 md:border-b-0 md:border-r">
        <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#A1A1AA]">{t('badge')}</p>
        <nav className="flex flex-wrap gap-2 text-sm md:flex-col" aria-label={t('navigation')}>
          {ADMIN_ROUTES.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`inline-flex min-h-[44px] items-center rounded border px-3 py-2 transition-colors ${
                  active
                    ? 'border-[#09AA9E] bg-[#161616] font-semibold text-[#09AA9E]'
                    : 'border-transparent text-[#A1A1AA] hover:border-[#292929] hover:text-[#F5F5F5]'
                }`}
              >
                {t(item.key)}
              </Link>
            );
          })}
        </nav>
      </aside>
      <div className="flex-1 p-4 md:p-6">{children}</div>
    </div>
  );
}
