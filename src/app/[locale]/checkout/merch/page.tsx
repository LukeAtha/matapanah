'use client';

import { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { useTranslations, useLocale } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { useDemo } from '@/features/account/demo-provider';
import { useOrder } from '@/features/account/order-provider';
import { useCart, type CartItem } from '@/features/account/cart-provider';
import { getProductById, getProductBySlug } from '@/data/products';
import { formatIDR } from '@/domain/format';
import { type Order } from '@/domain/types';
import { Button } from '@/components/ui/button';

function CheckoutMerchContent() {
  const { user, login } = useDemo();
  const { orders, addOrder } = useOrder();
  const { items: cartItems, updateQuantity, removeItem, clearCart } = useCart();
  const t = useTranslations('Checkout') as (key: string) => string;
  const tr = useTranslations('Account') as (key: string) => string;
  const tShop = useTranslations('Shop') as (key: string) => string;
  const locale = useLocale() as 'id' | 'en';
  const searchParams = useSearchParams();

  const slugParam = searchParams.get('product');
  const sizeParam = searchParams.get('size') || undefined;
  const qtyParam = Number(searchParams.get('qty') || '1');
  const directQty = Number.isFinite(qtyParam) ? Math.max(1, Math.floor(qtyParam)) : 1;

  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const id = setTimeout(() => setMounted(true), 0);
    return () => clearTimeout(id);
  }, []);

  const effectiveCartItems = mounted ? cartItems : [];

  const directProduct = slugParam ? getProductBySlug(slugParam) : undefined;
  const activeItems: CartItem[] =
    effectiveCartItems.length > 0
      ? effectiveCartItems
      : directProduct
        ? [{ productId: directProduct.id, slug: directProduct.slug, size: sizeParam, quantity: directQty }]
        : [];

  const totalIDR = activeItems.reduce((sum, it) => {
    const prod = getProductById(it.productId);
    return sum + (prod ? prod.priceIDR * it.quantity : 0);
  }, 0);

  const [status, setStatus] = useState<'idle' | 'pending' | 'success' | 'failed'>('idle');
  const [createdOrders, setCreatedOrders] = useState<Order[]>([]);

  const hasInsufficientStock = activeItems.some((it) => {
    const prod = getProductById(it.productId);
    if (!prod) return true;
    const purchased = orders
      .filter((o) => o.productId === it.productId && o.status === 'paid')
      .reduce((s, o) => s + o.quantity, 0);
    return it.quantity > Math.max(0, prod.stock - purchased);
  });

  const confirm = () => {
    if (!user) {
      login('user');
      return;
    }
    if (status === 'pending' || activeItems.length === 0) return;
    if (hasInsufficientStock) {
      setStatus('failed');
      return;
    }
    setStatus('pending');
    setCreatedOrders([]);
    setTimeout(() => {
      const created = activeItems.map((it) => {
        const prod = getProductById(it.productId);
        const unit = prod ? prod.priceIDR : 0;
        return addOrder({
          productId: it.productId,
          userId: user.id,
          quantity: it.quantity,
          size: it.size,
          totalIDR: unit * it.quantity,
          status: 'paid',
        });
      });
      setCreatedOrders(created);
      if (cartItems.length > 0) clearCart();
      setStatus('success');
    }, 300);
  };

  return (
    <div className="mx-auto max-w-[1280px] px-4 py-12 md:px-6 xl:px-12">
      <Link href="/shop" className="inline-flex min-h-[44px] items-center text-sm text-[#09AA9E] hover:underline">
        ← {tr('backToShop')}
      </Link>
      <h1 className="mt-2 font-[Barlow_Condensed] text-3xl font-bold italic uppercase text-[#F5F5F5]">
        {t('merchTitle')}
      </h1>
      <p className="mt-2 text-[#A1A1AA]">{t('merchPickupNote')}</p>

      {activeItems.length === 0 && status !== 'success' ? (
        <div className="mt-6 max-w-md rounded border border-[#292929] bg-[#161616] p-6">
          <p className="text-[#A1A1AA]">{tShop('emptyCart')}</p>
          <Link
            href="/shop"
            className="mt-4 inline-flex min-h-[44px] items-center rounded bg-[#09AA9E] px-4 py-2 text-sm font-semibold text-black hover:bg-[#0B7269]"
          >
            {tr('backToShop')}
          </Link>
        </div>
      ) : (
        <div className="mt-6 max-w-lg rounded border border-[#292929] bg-[#161616] p-6">
          {activeItems.length > 0 && (
            <ul className="space-y-4 border-b border-[#292929] pb-4">
              {activeItems.map((it) => {
                const prod = getProductById(it.productId);
                const lineTotal = prod ? prod.priceIDR * it.quantity : 0;
                return (
                  <li key={`${it.productId}-${it.size ?? ''}`} className="flex items-center justify-between gap-4">
                    <div>
                      <p className="font-medium text-[#F5F5F5]">
                        {prod ? prod.name[locale] : it.productId}
                        {it.size ? ` (${it.size})` : ''}
                      </p>
                      <p className="text-sm text-[#A1A1AA]">{t('quantityLabel')}: {it.quantity}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      {cartItems.length > 0 && status === 'idle' && (
                        <div className="flex items-center border border-[#292929] bg-[#050505]">
                          <button
                            type="button"
                            onClick={() => updateQuantity(it.productId, it.size, it.quantity - 1)}
                            aria-label="-"
                            className="min-h-[44px] min-w-[36px] text-sm text-[#F5F5F5] hover:text-[#09AA9E]"
                          >
                            −
                          </button>
                          <span className="px-2 font-[Rajdhani] text-sm font-bold tabular-nums text-[#F5F5F5]">
                            {it.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(it.productId, it.size, it.quantity + 1)}
                            aria-label="+"
                            className="min-h-[44px] min-w-[36px] text-sm text-[#F5F5F5] hover:text-[#09AA9E]"
                          >
                            +
                          </button>
                        </div>
                      )}
                      <p className="font-[Rajdhani] text-lg font-bold tabular-nums text-[#09AA9E]">
                        {formatIDR(lineTotal, locale)}
                      </p>
                      {cartItems.length > 0 && status === 'idle' && (
                        <button
                          type="button"
                          onClick={() => removeItem(it.productId, it.size)}
                          className="min-h-[44px] rounded-sm border border-[#292929] px-2.5 text-xs text-[#A1A1AA] hover:border-red-400 hover:text-red-400"
                        >
                          {tShop('removeItem')}
                        </button>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          )}

          {activeItems.length > 0 && (
            <div className="mt-4 flex items-center justify-between">
              <span className="text-sm text-[#A1A1AA]">{t('totalLabel')}</span>
              <span className="font-[Rajdhani] text-2xl font-bold tabular-nums text-[#09AA9E]">
                {formatIDR(totalIDR, locale)}
              </span>
            </div>
          )}

          <div className="mt-5 space-y-3">
            {status !== 'success' && (
              !user ? (
                <Button onClick={() => login('user')}>{t('loginPrompt')}</Button>
              ) : (
                <Button onClick={confirm} disabled={status === 'pending' || activeItems.length === 0}>
                  {status === 'pending' ? t('processing') : t('confirm')}
                </Button>
              )
            )}
            {status === 'failed' && (
              <>
                <button
                  onClick={() => setStatus('idle')}
                  className="ml-3 rounded border border-white/40 px-4 py-2 text-white min-h-[44px]"
                >
                  {t('retry')}
                </button>
                <p className="text-sm text-red-400" role="alert">
                  {t('error.insufficient')}
                </p>
              </>
            )}
            {status === 'success' && createdOrders.length > 0 && (
              <div className="text-[#09AA9E]" role="status">
                <p>{t('merchSuccess')}</p>
                <ul className="mt-2 space-y-1">
                  {createdOrders.map((o) => (
                    <li key={o.orderNumber} className="font-mono text-sm text-white">
                      {tr('orderNumber')}: {o.orderNumber}
                    </li>
                  ))}
                </ul>
                <div className="mt-4 flex flex-wrap gap-3">
                  <Link
                    href="/account/orders"
                    className="inline-flex min-h-[44px] items-center rounded-sm bg-[#09AA9E] px-4 py-2 text-xs font-bold uppercase tracking-wider text-black hover:bg-[#0B7269]"
                  >
                    {tr('myOrders')}
                  </Link>
                  <Link
                    href="/shop"
                    className="inline-flex min-h-[44px] items-center rounded-sm border border-[#292929] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#F5F5F5] hover:border-[#09AA9E]"
                  >
                    {t('continueShopping')}
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default function CheckoutMerchPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-[1280px] px-4 py-12 text-[#A1A1AA]">…</div>}>
      <CheckoutMerchContent />
    </Suspense>
  );
}
