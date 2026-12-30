'use client';

import { useTranslations, useLocale } from 'next-intl';
import { useOrder } from '@/features/account/order-provider';
import { getProductById } from '@/data/products';
import { formatIDR, formatDateTime } from '@/domain/format';

export default function AdminOrdersPage() {
  const t = useTranslations('Admin') as (key: string) => string;
  const tAcc = useTranslations('Account') as (key: string) => string;
  const tStatus = useTranslations('Status') as (key: string) => string;
  const locale = useLocale() as 'id' | 'en';
  const { orders } = useOrder();

  return (
    <div>
      <h1 className="font-[Barlow_Condensed] text-2xl font-bold italic uppercase text-[#F5F5F5] md:text-3xl">
        {t('orders.title')}
      </h1>
      <p className="mt-2 text-[#A1A1AA]">{t('orders.description')}</p>

      {orders.length === 0 ? (
        <p className="mt-6 rounded border border-[#292929] bg-[#161616] p-4 text-sm text-[#A1A1AA]">
          {t('orders.empty')}
        </p>
      ) : (
        <div className="mt-6 overflow-x-auto rounded border border-[#292929]">
          <table className="w-full min-w-[640px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#292929] bg-[#0D0D0D]">
                <th className="whitespace-nowrap p-3 text-xs uppercase tracking-wider text-[#A1A1AA]">{tAcc('orderNumber')}</th>
                <th className="whitespace-nowrap p-3 text-xs uppercase tracking-wider text-[#A1A1AA]">{tAcc('product')}</th>
                <th className="whitespace-nowrap p-3 text-xs uppercase tracking-wider text-[#A1A1AA]">{tAcc('quantity')}</th>
                <th className="whitespace-nowrap p-3 text-xs uppercase tracking-wider text-[#A1A1AA]">{tAcc('total')}</th>
                <th className="whitespace-nowrap p-3 text-xs uppercase tracking-wider text-[#A1A1AA]">{tAcc('paymentStatus')}</th>
                <th className="whitespace-nowrap p-3 text-xs uppercase tracking-wider text-[#A1A1AA]">{tAcc('date')}</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o.orderNumber} className="border-b border-[#292929] bg-[#161616]">
                  <td className="whitespace-nowrap p-3 font-mono">{o.orderNumber}</td>
                  <td className="whitespace-nowrap p-3">
                    {getProductById(o.productId)?.name[locale] ?? o.productId}
                    {o.size ? ` (${o.size})` : ''}
                  </td>
                  <td className="whitespace-nowrap p-3">{o.quantity}</td>
                  <td className="whitespace-nowrap p-3 font-[Rajdhani] font-bold tabular-nums text-[#09AA9E]">
                    {formatIDR(o.totalIDR, locale)}
                  </td>
                  <td className="whitespace-nowrap p-3">{tStatus(`payment.${o.status}`)}</td>
                  <td className="whitespace-nowrap p-3 text-[#A1A1AA]">
                    {formatDateTime(o.createdAt, 'Asia/Jakarta', locale)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
