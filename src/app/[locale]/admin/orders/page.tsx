'use client';

import { useTranslations } from 'next-intl';

export default function AdminOrdersPage() {
  const t = useTranslations('Admin') as (key: string) => string;
  return (
    <div>
      <h1 className="text-2xl font-bold italic uppercase">{t('orders.title')}</h1>
      <p className="mt-2 text-[#B3B3B3]">{t('orders.description')}</p>
      <p className="mt-4 text-sm text-[#B3B3B3]">{t('orders.empty')}</p>
    </div>
  );
}
