import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { Link } from '@/i18n/navigation';
import { Container } from '@/components/ui/container';

export function Footer() {
  const t = useTranslations('Common');
  const tNav = useTranslations('Nav');

  return (
    <footer className="border-t border-[#292929] bg-[#050505] py-12 text-sm text-[#A1A1AA]">
      <Container>
        <div className="grid gap-8 md:grid-cols-4">
          <div className="space-y-3">
            <Image
              src="/logo%20matapanah.png"
              alt="Matapanah"
              width={160}
              height={36}
              className="h-8 w-auto object-contain"
            />
            <p className="max-w-xs text-xs leading-relaxed text-[#A1A1AA]">
              {t('footerTagline')}
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#F5F5F5]">
              {t('footerPages')}
            </p>
            <ul className="mt-3 space-y-1">
              <li>
                <Link href="/events" className="inline-flex min-h-[44px] items-center hover:text-[#09AA9E]">
                  {tNav('events')}
                </Link>
              </li>
              <li>
                <Link href="/ranking" className="inline-flex min-h-[44px] items-center hover:text-[#09AA9E]">
                  {tNav('ranking')}
                </Link>
              </li>
              <li>
                <Link href="/shop" className="inline-flex min-h-[44px] items-center hover:text-[#09AA9E]">
                  {tNav('shop')}
                </Link>
              </li>
              <li>
                <Link href="/account" className="inline-flex min-h-[44px] items-center hover:text-[#09AA9E]">
                  {tNav('account')}
                </Link>
              </li>
              <li>
                <Link href="/admin/events" className="inline-flex min-h-[44px] items-center hover:text-[#09AA9E]">
                  {t('adminLink')}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#F5F5F5]">
              {t('footerDisciplines')}
            </p>
            <ul className="mt-3 space-y-1">
              <li>
                <Link href="/events?discipline=road-race" className="inline-flex min-h-[44px] items-center hover:text-[#09AA9E]">
                  Road Race
                </Link>
              </li>
              <li>
                <Link href="/events?discipline=drag-bike" className="inline-flex min-h-[44px] items-center hover:text-[#09AA9E]">
                  Drag Bike
                </Link>
              </li>
              <li>
                <Link href="/events?discipline=motocross" className="inline-flex min-h-[44px] items-center hover:text-[#09AA9E]">
                  Motocross
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#F5F5F5]">
              {t('footerContact')}
            </p>
            <div className="mt-3 space-y-2 text-xs">
              <p className="text-[#F5F5F5]">{t('eoContact')}</p>
              <p>{t('eoLocation')}</p>
            </div>
            <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-[#F5F5F5]">
              {t('footerSocial')}
            </p>
            <ul className="mt-2 flex flex-wrap gap-3 text-xs uppercase tracking-wider">
              <li>
                <a href="https://instagram.com" target="_blank" rel="noreferrer" className="inline-flex min-h-[44px] items-center hover:text-[#09AA9E]">
                  Instagram
                </a>
              </li>
              <li>
                <a href="https://youtube.com" target="_blank" rel="noreferrer" className="inline-flex min-h-[44px] items-center hover:text-[#09AA9E]">
                  YouTube
                </a>
              </li>
              <li>
                <a href="https://tiktok.com" target="_blank" rel="noreferrer" className="inline-flex min-h-[44px] items-center hover:text-[#09AA9E]">
                  TikTok
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-[#292929] pt-6 text-xs text-[#A1A1AA]">
          <p>{t('copyright')}</p>
        </div>
      </Container>
    </footer>
  );
}
