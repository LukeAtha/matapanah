import { getTranslations } from 'next-intl/server';
import Image from 'next/image';
import { Hero } from '@/components/home/hero';
import { RaceScheduleTabs } from '@/components/home/race-schedule-tabs';
import { Container } from '@/components/ui/container';
import { Link } from '@/i18n/navigation';
import { getPublicEvents, disciplines } from '@/data/events';
import { demoStandings, featuredRiders } from '@/data/standings';
import { products } from '@/data/products';
import { formatIDR } from '@/domain/format';

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const activeLocale = locale === 'en' ? 'en' : 'id';
  const t = await getTranslations({ locale: activeLocale, namespace: 'Home' });
  const tShop = await getTranslations({ locale: activeLocale, namespace: 'Shop' });
  const publicEvents = getPublicEvents();
  const showcaseProducts = products.slice(0, 3);

  return (
    <div>
      <Hero />

      <section className="border-b border-[#292929] bg-[#0D0D0D] py-14 md:py-20">
        <Container>
          <RaceScheduleTabs events={publicEvents} disciplines={disciplines} />
        </Container>
      </section>

      <section className="border-b border-[#292929] bg-[#050505] py-14 md:py-20">
        <Container>
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <h2 className="font-[Barlow_Condensed] text-2xl font-bold italic uppercase text-[#F5F5F5] md:text-3xl">
              {t('featuredRiders')}
            </h2>
            <Link
              href="/ranking"
              className="inline-flex min-h-[44px] items-center text-sm font-medium text-[#09AA9E] hover:underline"
            >
              {t('standingsViewAll')}
            </Link>
          </div>
          <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-5">
            {featuredRiders.map((rider) => (
              <Link
                key={rider.id}
                href="/ranking"
                className="group relative flex aspect-[3/4] flex-col justify-between overflow-hidden rounded-sm border border-[#292929] bg-[#161616] p-4 transition-colors hover:border-[#09AA9E]"
              >
                <Image
                  src={rider.image}
                  alt={rider.name}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover object-top transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/35 to-[#050505]/20" />
                <div className="relative z-10 flex items-center justify-between gap-2">
                  <span className="font-[Rajdhani] text-2xl font-black tabular-nums text-[#09AA9E] md:text-3xl">
                    #{rider.number}
                  </span>
                  <span className="rounded-sm bg-[#050505]/80 px-1.5 py-0.5 text-xs font-semibold uppercase tracking-wider text-[#F5F5F5]">
                    {rider.discipline[activeLocale]}
                  </span>
                </div>
                <div className="relative z-10">
                  <p className="font-[Barlow_Condensed] text-lg font-bold italic uppercase text-[#F5F5F5] group-hover:text-[#09AA9E] md:text-xl">
                    {rider.name}
                  </p>
                  <p className="mt-0.5 text-xs text-[#A1A1AA]">{rider.team}</p>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-b border-[#292929] bg-[#0D0D0D] py-14 md:py-20">
        <Container>
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <div>
              <h2 className="font-[Barlow_Condensed] text-2xl font-bold italic uppercase text-[#F5F5F5] md:text-3xl">
                {t('standingsTitle')}
              </h2>
              <p className="mt-1 text-sm text-[#A1A1AA]">
                {demoStandings.competition[activeLocale]}
              </p>
            </div>
            <Link
              href="/ranking"
              className="inline-flex min-h-[44px] items-center text-sm font-medium text-[#09AA9E] hover:underline"
            >
              {t('standingsViewAll')}
            </Link>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {demoStandings.entries.map((entry) => (
              <div
                key={entry.position}
                className="flex items-center justify-between rounded border border-[#292929] bg-[#161616] p-6"
              >
                <div className="flex items-center gap-4">
                  <span className="font-[Rajdhani] text-3xl font-black tabular-nums text-[#09AA9E]">
                    #{entry.position}
                  </span>
                  <div>
                    <p className="font-semibold text-[#F5F5F5]">{entry.racer[activeLocale]}</p>
                    <p className="text-sm text-[#A1A1AA]">{entry.team}</p>
                  </div>
                </div>
                <span className="font-[Rajdhani] text-lg font-bold tabular-nums text-[#F5F5F5]">
                  {t('standingsPoints', { points: entry.points })}
                </span>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-[#050505] py-14 md:py-20">
        <Container>
          <div className="grid items-center gap-8 rounded border border-[#292929] bg-[#0D0D0D] p-6 md:grid-cols-12 md:p-10">
            <div className="md:col-span-4">
              <h2 className="font-anton text-3xl uppercase leading-tight text-[#F5F5F5] md:text-4xl">
                {t('merchTitle')}
              </h2>
              <Link
                href="/shop"
                className="mt-6 inline-flex min-h-[44px] items-center justify-center rounded bg-[#09AA9E] px-5 py-2.5 text-sm font-bold uppercase tracking-wider text-black transition-colors hover:bg-[#0B7269]"
              >
                {t('merchViewAll')}
              </Link>
            </div>
            <div className="grid gap-4 sm:grid-cols-3 md:col-span-8">
              {showcaseProducts.map((p) => (
                <div
                  key={p.id}
                  className="flex flex-col justify-between rounded border border-[#292929] bg-[#161616] p-5 transition-colors hover:border-[#09AA9E]"
                >
                  <div>
                    <h3 className="font-[Barlow_Condensed] text-lg font-bold italic uppercase text-[#F5F5F5]">
                      {p.name[activeLocale]}
                    </h3>
                    <p className="mt-2 font-[Rajdhani] text-xl font-bold tabular-nums text-[#09AA9E]">
                      {formatIDR(p.priceIDR, activeLocale)}
                    </p>
                    <p className="mt-2 text-xs text-[#A1A1AA]">{tShop('stock', { count: p.stock })}</p>
                    {p.sizes && (
                      <p className="mt-1 text-xs text-[#A1A1AA]">
                        {tShop('sizes', { sizes: p.sizes.join(', ') })}
                      </p>
                    )}
                  </div>
                  <Link
                    href={`/shop/${p.slug}`}
                    className="mt-5 inline-flex min-h-[44px] items-center justify-center rounded border border-[#292929] bg-[#050505] px-3 py-2 text-xs font-semibold uppercase tracking-wider text-[#F5F5F5] transition-colors hover:border-[#09AA9E] hover:text-[#09AA9E]"
                  >
                    {t('viewProduct')}
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
