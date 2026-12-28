import { getTranslations } from 'next-intl/server';
import { products } from '@/data/products';
import { Link } from '@/i18n/navigation';
import { formatIDR } from '@/domain/format';

export default async function ShopPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const activeLocale = locale === 'en' ? 'en' : 'id';
  const t = await getTranslations({ locale: activeLocale, namespace: 'Shop' });
  return (
    <main className="mx-auto max-w-[1280px] px-4 py-12 md:px-6 xl:px-12">
      <h1 className="text-3xl font-bold italic uppercase">{t('title')}</h1>
      <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((p) => (
          <li key={p.id} className="rounded border border-[#303030] p-4">
            <Link href={`/shop/${p.slug}`} className="text-lg font-medium text-white hover:text-[#39FF14]">
              {p.name[activeLocale]}
            </Link>
            <p className="mt-1 text-[#B3B3B3]">{formatIDR(p.priceIDR, activeLocale)}</p>
            <p className="text-sm text-[#B3B3B3]">{t('stock', { count: p.stock })}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}
