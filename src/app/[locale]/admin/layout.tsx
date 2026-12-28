'use client';

import { useDemo } from '@/features/account/demo-provider';
import { useTranslations } from 'next-intl';
import { useEffect } from 'react';
import { Link, useRouter } from '@/i18n/navigation';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { user } = useDemo();
  const router = useRouter();
  const t = useTranslations('Admin') as (key: string) => string;

  useEffect(() => {
    if (!user || user.role !== 'admin') {
      router.replace('/');
    }
  }, [user, router]);

  if (!user || user.role !== 'admin') {
    return <div className="p-6 text-[#B3B3B3]">{t('accessChecking')}</div>;
  }

  return (
    <div className="flex min-h-screen">
      <aside className="w-56 border-r border-[#303030] bg-[#121212] p-4">
        <p className="mb-4 text-xs uppercase tracking-widest text-[#B3B3B3]">{t('badge')}</p>
        <nav className="flex flex-col gap-2 text-sm" aria-label={t('navigation')}>
          <Link href="/admin/events" className="text-white hover:text-[#39FF14]">{t('nav.events')}</Link>
          <Link href="/admin/tickets" className="text-white hover:text-[#39FF14]">{t('nav.tickets')}</Link>
          <Link href="/admin/entries" className="text-white hover:text-[#39FF14]">{t('nav.entries')}</Link>
          <Link href="/admin/results" className="text-white hover:text-[#39FF14]">{t('nav.results')}</Link>
          <Link href="/admin/products" className="text-white hover:text-[#39FF14]">{t('nav.products')}</Link>
          <Link href="/admin/orders" className="text-white hover:text-[#39FF14]">{t('nav.orders')}</Link>
        </nav>
      </aside>
      <main className="flex-1 p-6">{children}</main>
    </div>
  );
}
