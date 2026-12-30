import { notFound } from 'next/navigation';
import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { getProductBySlug } from '@/data/products';
import { formatIDR } from '@/domain/format';
import { ProductPurchase } from '@/components/shop/product-purchase';

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string; locale: string }>;
}) {
  const { slug, locale } = await params;
  const activeLocale = locale === 'en' ? 'en' : 'id';
  const ta = await getTranslations({ locale: activeLocale, namespace: 'Account' });
  const tShop = await getTranslations({ locale: activeLocale, namespace: 'Shop' });
  const product = getProductBySlug(slug);
  if (!product) notFound();
  return (
    <div className="mx-auto max-w-[1280px] px-4 py-12 md:px-6 xl:px-12">
      <Link href="/shop" className="inline-flex min-h-[44px] items-center text-sm text-[#09AA9E] hover:underline">
        ← {ta('backToShop')}
      </Link>
      <div className="mt-4 grid gap-6 md:grid-cols-2">
        <div className="flex min-h-[220px] items-center justify-center rounded border border-[#292929] bg-[#161616] p-8">
          <span className="font-[Barlow_Condensed] text-2xl font-bold italic uppercase tracking-wider text-[#A1A1AA]">
            {product.name[activeLocale]}
          </span>
        </div>
        <div className="rounded border border-[#292929] bg-[#161616] p-6">
          <h1 className="font-[Barlow_Condensed] text-3xl font-bold italic uppercase text-[#F5F5F5]">
            {product.name[activeLocale]}
          </h1>
          <p className="mt-2 font-[Rajdhani] text-2xl font-bold tabular-nums text-[#09AA9E]">
            {formatIDR(product.priceIDR, activeLocale)}
          </p>
          <p className="mt-3 text-sm text-[#A1A1AA]">{product.description[activeLocale]}</p>
          {product.sizeChart && (
            <p className="mt-2 border-l-2 border-[#09AA9E] pl-3 text-xs text-[#A1A1AA]">
              <span className="font-semibold text-[#F5F5F5]">{tShop('sizeChartLabel')}:</span>{' '}
              {product.sizeChart[activeLocale]}
            </p>
          )}
          <p className="mt-2 text-xs text-[#A1A1AA]">{tShop('pickupNote')}</p>
          <ProductPurchase
            slug={product.slug}
            productId={product.id}
            baseStock={product.stock}
            sizes={product.sizes}
          />
        </div>
      </div>
    </div>
  );
}
