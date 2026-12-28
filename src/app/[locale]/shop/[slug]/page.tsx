import { notFound } from 'next/navigation';
import { getTranslations } from 'next-intl/server';
import { getProductBySlug } from '@/data/products';
import { formatIDR } from '@/domain/format';

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string; locale: string }>;
}) {
  const { slug, locale } = await params;
  const activeLocale = locale === 'en' ? 'en' : 'id';
  const t = await getTranslations({ locale: activeLocale, namespace: 'Shop' });
  const product = getProductBySlug(slug);
  if (!product) notFound();
  return (
    <main className="mx-auto max-w-[1280px] px-4 py-12 md:px-6 xl:px-12">
      <h1 className="text-3xl font-bold italic uppercase">{product.name[activeLocale]}</h1>
      <p className="mt-2 text-[#B3B3B3]">{formatIDR(product.priceIDR, activeLocale)}</p>
      <p className="text-sm text-[#B3B3B3]">{t('stock', { count: product.stock })}</p>
      {product.sizes && (
        <p className="mt-2 text-sm text-[#B3B3B3]">{t('sizes', { sizes: product.sizes.join(', ') })}</p>
      )}
      <button className="mt-6 rounded bg-[#39FF14] px-5 py-2.5 text-sm font-medium text-black min-h-[44px]">
        {t('addToCart')}
      </button>
    </main>
  );
}
