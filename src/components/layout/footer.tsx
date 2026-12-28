import { useTranslations } from 'next-intl';

export function Footer() {
  const t = useTranslations('Common');
  return (
    <footer className="border-t border-[#303030] px-4 py-6 text-center text-sm text-[#B3B3B3] md:px-6 xl:px-12">
      {t('demo')}
    </footer>
  );
}