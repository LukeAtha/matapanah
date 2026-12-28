'use client';

import { useTranslations, useLocale } from 'next-intl';
import { products } from '@/data/products';
import { formatIDR } from '@/domain/format';

export default function AdminProductsPage() {
  const t = useTranslations('Admin') as (key: string, values?: Record<string, string | number>) => string;
  const locale = useLocale() as 'id' | 'en';
  return (
    <div>
      <h1 className="text-2xl font-bold italic uppercase">{t('products.title')}</h1>
      <p className="mt-2 text-[#B3B3B3]">{t('products.description')}</p>
      <ul className="mt-4 space-y-2">
        {products.map((p) => (
          <li key={p.id} className="border-b border-[#303030] py-2">
            {t('products.productLine', {
              name: p.name[locale],
              price: formatIDR(p.priceIDR, locale),
              count: p.stock,
            })}
          </li>
        ))}
      </ul>
    </div>
  );
}
