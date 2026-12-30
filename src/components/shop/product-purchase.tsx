'use client';

import { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { useOrder } from '@/features/account/order-provider';
import { useCart } from '@/features/account/cart-provider';

export function ProductPurchase({
  slug,
  productId,
  baseStock,
  sizes,
}: {
  slug: string;
  productId: string;
  baseStock: number;
  sizes?: string[];
}) {
  const tShop = useTranslations('Shop') as (key: string, opts?: Record<string, string | number>) => string;
  const tCheckout = useTranslations('Checkout') as (key: string) => string;
  const { orders } = useOrder();
  const { items: cartItems, addItem } = useCart();

  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const id = setTimeout(() => setMounted(true), 0);
    return () => clearTimeout(id);
  }, []);

  const purchased = mounted
    ? orders
        .filter((o) => o.productId === productId && o.status === 'paid')
        .reduce((sum, o) => sum + o.quantity, 0)
    : 0;
  const inCart = mounted
    ? cartItems
        .filter((it) => it.productId === productId)
        .reduce((sum, it) => sum + it.quantity, 0)
    : 0;
  const remainingStock = Math.max(0, baseStock - purchased - inCart);

  const [size, setSize] = useState<string>(sizes?.[0] ?? '');
  const [qty, setQty] = useState<number>(1);
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    if (remainingStock <= 0) return;
    addItem({
      productId,
      slug,
      size: size || undefined,
      quantity: qty,
    });
    setAdded(true);
  };

  return (
    <div className="mt-4 space-y-4">
      <p className="text-sm text-[#A1A1AA]">{tShop('stock', { count: remainingStock })}</p>

      {sizes && sizes.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {sizes.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => {
                setSize(s);
                setAdded(false);
              }}
              aria-pressed={size === s}
              className={`min-h-[44px] min-w-[44px] rounded border px-3 py-2 text-sm font-medium transition-colors ${
                size === s
                  ? 'border-[#09AA9E] bg-[#09AA9E] text-black'
                  : 'border-[#292929] bg-[#050505] text-[#F5F5F5] hover:border-[#09AA9E]'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      )}

      <label className="flex items-center gap-3 text-sm text-[#A1A1AA]">
        <span>{tCheckout('quantityLabel')}</span>
        <input
          type="number"
          min={1}
          max={Math.max(1, remainingStock)}
          value={qty}
          disabled={remainingStock === 0}
          onChange={(e) => {
            setQty(Math.max(1, Math.min(Math.max(1, remainingStock), Math.floor(Number(e.target.value) || 1))));
            setAdded(false);
          }}
          className="min-h-[44px] w-20 rounded border border-[#292929] bg-[#050505] px-3 py-2 text-sm text-[#F5F5F5]"
        />
      </label>

      {remainingStock > 0 && (
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleAdd}
            className="inline-flex min-h-[44px] items-center justify-center rounded bg-[#09AA9E] px-5 py-2.5 text-sm font-semibold text-black hover:bg-[#0B7269]"
          >
            {tShop('addToCart')}
          </button>
          {added && (
            <Link
              href="/checkout/merch"
              className="inline-flex min-h-[44px] items-center justify-center rounded border border-[#09AA9E] px-4 py-2 text-sm font-medium text-[#09AA9E] hover:bg-[#09AA9E]/10"
            >
              {tShop('viewCart')}
            </Link>
          )}
        </div>
      )}

      {added && (
        <p className="text-sm text-[#09AA9E]" role="status">
          {tShop('addedToCart')}
        </p>
      )}
    </div>
  );
}
