import { getTranslations } from 'next-intl/server';
import { products } from '@/data/products';
import { ShopCatalog } from '@/components/shop/shop-catalog';

export default async function ShopPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const activeLocale = locale === 'en' ? 'en' : 'id';
  const t = await getTranslations({ locale: activeLocale, namespace: 'Shop' });
  return (
    <div className="mx-auto max-w-[1280px] px-4 py-12 md:px-6 xl:px-12">
      <h1 className="font-[Barlow_Condensed] text-3xl font-bold italic uppercase text-[#F5F5F5] md:text-4xl">
        {t('title')}
      </h1>
      <ShopCatalog products={products} />
    </div>
  );
}
