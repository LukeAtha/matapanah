'use client';

import { useState } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { useDemo } from '@/features/account/demo-provider';
import { useOrder } from '@/features/account/order-provider';
import { getProductById } from '@/data/products';
import { type Order } from '@/domain/types';
import { Button } from '@/components/ui/button';

export default function CheckoutMerchPage() {
  const { user, login } = useDemo();
  const { addOrder } = useOrder();
  const t = useTranslations('Checkout') as (key: string) => string;
  const tr = useTranslations('Account') as (key: string) => string;
  const locale = useLocale() as 'id' | 'en';
  const [status, setStatus] = useState<'idle' | 'pending' | 'success' | 'failed'>('idle');
  const [order, setOrder] = useState<Order | null>(null);

  const confirm = () => {
    if (!user) {
      login('user');
      return;
    }
    setStatus('pending');
    setOrder(null);
    setTimeout(() => {
      if (Math.random() > 0.3) {
        const product = getProductById('p1');
        const totalIDR = product ? product.priceIDR : 150000;
        const o = addOrder({
          productId: 'p1',
          userId: user.id,
          quantity: 1,
          totalIDR,
          status: 'paid',
        });
        setOrder(o);
        setStatus('success');
      } else {
        setStatus('failed');
      }
    }, 800);
  };

  return (
    <main className="mx-auto max-w-[1280px] px-4 py-12 md:px-6 xl:px-12">
      <h1 className="text-3xl font-bold italic uppercase">{t('merchTitle')}</h1>
      <p className="mt-2 text-[#B3B3B3]">{t('merchPickupNote')}</p>
      <div className="mt-6 space-y-3">
        <Button onClick={confirm} disabled={status === 'pending'}>
          {status === 'pending' ? t('processing') : t('confirm')}
        </Button>
        {status === 'failed' && (
          <>
            <button
              onClick={() => setStatus('idle')}
              className="ml-3 rounded border border-white/40 px-4 py-2 text-white min-h-[44px]"
            >
              {t('retry')}
            </button>
            <p className="text-sm text-red-400" role="alert">
              {t('error.paymentFailed')}
            </p>
          </>
        )}
        {status === 'success' && order && (
          <div className="text-[#39FF14]" role="status">
            <p>{t('merchSuccess')}</p>
            <p className="mt-1 font-mono text-white">
              {tr('orderNumber')}: {order.orderNumber}
            </p>
            <p className="mt-1">
              <Link href="/account/orders" className="underline">
                {tr('myOrders')}
              </Link>
            </p>
          </div>
        )}
      </div>
    </main>
  );
}
