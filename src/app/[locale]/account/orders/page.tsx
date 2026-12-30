'use client';

import { useTranslations, useLocale } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { useDemo } from '@/features/account/demo-provider';
import { useOrder } from '@/features/account/order-provider';
import { getProductById } from '@/data/products';
import { formatIDR, formatDateTime } from '@/domain/format';

export default function AccountOrdersPage() {
  const t = useTranslations('Account') as (key: string) => string;
  const tStatus = useTranslations('Status') as (key: string) => string;
  const locale = useLocale() as 'id' | 'en';
  const { user } = useDemo();
  const { getUserOrders } = useOrder();
  const orders = user ? getUserOrders(user.id) : [];

  if (!user) {
    return (
      <div className="mx-auto max-w-[1280px] px-4 py-12 md:px-6 xl:px-12">
        <h1 className="text-3xl font-bold italic uppercase">{t('orders')}</h1>
        <p className="mt-2 text-[#A1A1AA]">{t('loginRequired')}</p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1280px] px-4 py-12 md:px-6 xl:px-12">
      <Link href="/account" className="inline-flex min-h-[44px] items-center text-sm text-[#09AA9E] hover:underline">
        ← {t('title')}
      </Link>
      <h1 className="mt-2 font-[Barlow_Condensed] text-3xl font-bold italic uppercase text-[#F5F5F5]">
        {t('orders')}
      </h1>

      {orders.length === 0 ? (
        <div className="mt-6 max-w-md rounded border border-[#292929] bg-[#161616] p-6">
          <p className="text-[#A1A1AA]">{t('noOrders')}</p>
          <Link href="/shop" className="mt-4 inline-flex min-h-[44px] items-center text-sm text-[#09AA9E] hover:underline">
            {t('backToShop')}
          </Link>
        </div>
      ) : (
        <>
          <div className="mt-6 grid gap-4 md:hidden">
            {orders.map((o) => (
              <article key={o.orderNumber} className="rounded-none border border-[#292929] bg-[#161616] p-4 text-sm">
                <div className="flex items-center justify-between gap-2 border-b border-[#292929] pb-3">
                  <span className="font-mono text-xs text-[#F5F5F5]">{o.orderNumber}</span>
                  <span className="rounded-sm border border-[#09AA9E] bg-[#050505] px-2 py-0.5 text-xs font-medium text-[#09AA9E]">
                    {tStatus(`payment.${o.status}`)}
                  </span>
                </div>
                <p className="mt-3 font-medium text-[#F5F5F5]">
                  {getProductById(o.productId)?.name[locale] ?? o.productId}
                  {o.size ? ` (${o.size})` : ''} × {o.quantity}
                </p>
                <div className="mt-2 flex items-center justify-between text-xs text-[#A1A1AA]">
                  <span>{formatDateTime(o.createdAt, 'Asia/Jakarta', locale)}</span>
                  <span className="font-[Rajdhani] text-base font-bold tabular-nums text-[#09AA9E]">
                    {formatIDR(o.totalIDR, locale)}
                  </span>
                </div>
              </article>
            ))}
          </div>
          <div className="mt-6 hidden overflow-x-auto rounded-none border border-[#292929] md:block">
            <table className="w-full min-w-[720px] border-collapse text-left">
              <thead>
                <tr className="border-b border-[#292929] bg-[#0D0D0D]">
                  <th className="whitespace-nowrap p-3 text-xs uppercase tracking-wider text-[#A1A1AA]">{t('orderNumber')}</th>
                  <th className="whitespace-nowrap p-3 text-xs uppercase tracking-wider text-[#A1A1AA]">{t('product')}</th>
                  <th className="whitespace-nowrap p-3 text-xs uppercase tracking-wider text-[#A1A1AA]">{t('quantity')}</th>
                  <th className="whitespace-nowrap p-3 text-xs uppercase tracking-wider text-[#A1A1AA]">{t('total')}</th>
                  <th className="whitespace-nowrap p-3 text-xs uppercase tracking-wider text-[#A1A1AA]">{t('paymentStatus')}</th>
                  <th className="whitespace-nowrap p-3 text-xs uppercase tracking-wider text-[#A1A1AA]">{t('date')}</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((o) => (
                  <tr key={o.orderNumber} className="border-b border-[#292929] bg-[#161616]">
                    <td className="whitespace-nowrap p-3 font-mono text-sm">{o.orderNumber}</td>
                    <td className="whitespace-nowrap p-3">
                      {getProductById(o.productId)?.name[locale] ?? o.productId}
                      {o.size ? ` (${o.size})` : ''}
                    </td>
                    <td className="whitespace-nowrap p-3 font-[Rajdhani] tabular-nums">{o.quantity}</td>
                    <td className="whitespace-nowrap p-3 font-[Rajdhani] font-bold tabular-nums text-[#09AA9E]">
                      {formatIDR(o.totalIDR, locale)}
                    </td>
                    <td className="whitespace-nowrap p-3">
                      <span className="rounded-sm border border-[#09AA9E] bg-[#050505] px-2.5 py-0.5 text-xs font-medium text-[#09AA9E]">
                        {tStatus(`payment.${o.status}`)}
                      </span>
                    </td>
                    <td className="whitespace-nowrap p-3 text-sm text-[#A1A1AA]">
                      {formatDateTime(o.createdAt, 'Asia/Jakarta', locale)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
}
