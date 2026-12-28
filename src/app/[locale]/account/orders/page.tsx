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
      <main className="mx-auto max-w-[1280px] px-4 py-12 md:px-6 xl:px-12">
        <h1 className="text-3xl font-bold italic uppercase">{t('orders')}</h1>
        <p className="mt-2 text-[#B3B3B3]">{t('loginRequired')}</p>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-[1280px] px-4 py-12 md:px-6 xl:px-12">
      <h1 className="text-3xl font-bold italic uppercase">{t('orders')}</h1>
      <p className="mt-2 text-[#B3B3B3]">{t('modeDemo')}</p>

      {orders.length === 0 ? (
        <p className="mt-6 text-[#B3B3B3]">{t('noOrders')}</p>
      ) : (
        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[720px] text-left border-collapse border border-[#303030]">
            <thead>
              <tr className="border-b border-[#303030]">
                <th className="p-3 text-[#B3B3B3]">{t('orderNumber')}</th>
                <th className="p-3 text-[#B3B3B3]">{t('product')}</th>
                <th className="p-3 text-[#B3B3B3]">{t('quantity')}</th>
                <th className="p-3 text-[#B3B3B3]">{t('total')}</th>
                <th className="p-3 text-[#B3B3B3]">{t('paymentStatus')}</th>
                <th className="p-3 text-[#B3B3B3]">{t('date')}</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o.orderNumber} className="border-b border-[#303030]">
                  <td className="p-3 font-mono">{o.orderNumber}</td>
                  <td className="p-3">
                    {getProductById(o.productId)?.name[locale] ?? o.productId}
                  </td>
                  <td className="p-3">{o.quantity}</td>
                  <td className="p-3">{formatIDR(o.totalIDR, locale)}</td>
                  <td className="p-3">{tStatus(`payment.${o.status}`)}</td>
                  <td className="p-3">
                    {formatDateTime(o.createdAt, 'Asia/Jakarta', locale)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <p className="mt-6">
        <Link href="/shop" className="text-[#39FF14]">
          {t('backToShop')}
        </Link>
      </p>
    </main>
  );
}
