'use client';

import { useState } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { Link } from '@/i18n/navigation';
import type { Product } from '@/data/products';
import { formatIDR } from '@/domain/format';

export function ShopCatalog({ products }: { products: Product[] }) {
  const t = useTranslations('Shop') as (key: string, opts?: Record<string, string | number>) => string;
  const tHome = useTranslations('Home') as (key: string) => string;
  const locale = useLocale() as 'id' | 'en';
  const [query, setQuery] = useState('');

  const q = query.trim().toLowerCase();
  const filtered = q
    ? products.filter((p) => p.name[locale].toLowerCase().includes(q))
    : products;

  return (
    <div>
      <div className="mt-6 max-w-sm">
        <input
          type="search"
          aria-label={t('searchPlaceholder')}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t('searchPlaceholder')}
          className="min-h-[44px] w-full rounded border border-[#292929] bg-[#161616] px-3 py-2 text-sm text-[#F5F5F5] placeholder:text-[#A1A1AA]"
        />
      </div>

      {filtered.length === 0 ? (
        <p className="mt-6 rounded border border-[#292929] bg-[#161616] p-6 text-[#A1A1AA]">
          {t('noProducts')}
        </p>
      ) : (
        <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p) => (
            <li key={p.id} className="flex flex-col justify-between rounded border border-[#292929] bg-[#161616] p-6 transition-colors hover:border-[#09AA9E]">
              <div>
                <h2 className="font-[Barlow_Condensed] text-xl font-bold italic uppercase text-[#F5F5F5]">
                  {p.name[locale]}
                </h2>
                <p className="mt-2 font-[Rajdhani] text-2xl font-bold tabular-nums text-[#09AA9E]">
                  {formatIDR(p.priceIDR, locale)}
                </p>
                <p className="mt-2 text-sm text-[#A1A1AA]">{t('stock', { count: p.stock })}</p>
                {p.sizes && (
                  <p className="mt-1 text-sm text-[#A1A1AA]">{t('sizes', { sizes: p.sizes.join(', ') })}</p>
                )}
              </div>
              <Link
                href={`/shop/${p.slug}`}
                className="mt-6 inline-flex min-h-[44px] items-center justify-center rounded border border-[#292929] bg-[#050505] px-4 py-2 text-sm font-medium text-[#F5F5F5] transition-colors hover:border-[#09AA9E] hover:text-[#09AA9E]"
              >
                {tHome('viewProduct')}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
