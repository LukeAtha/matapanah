'use client';

import { useState } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { products as initialProducts } from '@/data/products';
import { formatIDR } from '@/domain/format';

export default function AdminProductsPage() {
  const t = useTranslations('Admin') as (key: string, values?: Record<string, string | number>) => string;
  const locale = useLocale() as 'id' | 'en';
  const [items, setItems] = useState(() => initialProducts);

  const adjustStock = (id: string, delta: number) => {
    setItems((prev) =>
      prev.map((p) => (p.id === id ? { ...p, stock: Math.max(0, p.stock + delta) } : p)),
    );
  };

  return (
    <div>
      <h1 className="font-[Barlow_Condensed] text-2xl font-bold italic uppercase text-[#F5F5F5] md:text-3xl">
        {t('products.title')}
      </h1>
      <p className="mt-2 text-[#A1A1AA]">{t('products.description')}</p>
      <ul className="mt-6 space-y-3">
        {items.map((p) => (
          <li
            key={p.id}
            className="flex flex-wrap items-center justify-between gap-3 rounded-none border border-[#292929] bg-[#161616] p-4"
          >
            <div>
              <p className="font-medium text-[#F5F5F5]">{p.name[locale]}</p>
              <p className="font-[Rajdhani] text-sm font-bold tabular-nums text-[#09AA9E]">
                {formatIDR(p.priceIDR, locale)}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs uppercase tracking-wider text-[#A1A1AA]">
                {t('products.stockLabel')}:
              </span>
              <button
                type="button"
                onClick={() => adjustStock(p.id, -1)}
                aria-label="-"
                className="min-h-[44px] min-w-[44px] rounded-sm border border-[#292929] bg-[#050505] text-sm text-[#F5F5F5] hover:border-[#09AA9E]"
              >
                −
              </button>
              <span className="w-10 text-center font-[Rajdhani] text-base font-bold tabular-nums text-[#F5F5F5]">
                {p.stock}
              </span>
              <button
                type="button"
                onClick={() => adjustStock(p.id, 1)}
                aria-label="+"
                className="min-h-[44px] min-w-[44px] rounded-sm border border-[#292929] bg-[#050505] text-sm text-[#F5F5F5] hover:border-[#09AA9E]"
              >
                +
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
