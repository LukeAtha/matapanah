import { NextIntlClientProvider } from 'next-intl';
import { getMessages, getTranslations, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { Anton, Barlow_Condensed, Inter, Rajdhani } from 'next/font/google';
import { routing } from '@/i18n/routing';
import type { ReactNode } from 'react';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { DemoProvider } from '@/features/account/demo-provider';
import { RegistrationProvider } from '@/features/account/registration-provider';
import { TicketProvider } from '@/features/account/ticket-provider';
import { OrderProvider } from '@/features/account/order-provider';
import { CartProvider } from '@/features/account/cart-provider';
import '../globals.css';

const anton = Anton({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-anton',
  display: 'swap',
});

const barlowCondensed = Barlow_Condensed({
  weight: ['600', '700', '800'],
  style: ['normal', 'italic'],
  subsets: ['latin'],
  variable: '--font-barlow-condensed',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const rajdhani = Rajdhani({
  weight: ['600', '700'],
  subsets: ['latin'],
  variable: '--font-rajdhani',
  display: 'swap',
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!routing.locales.includes(locale as 'id' | 'en')) notFound();
  setRequestLocale(locale);
  const messages = await getMessages();
  const tCommon = await getTranslations({ locale, namespace: 'Common' });
  const fontVars = `${anton.variable} ${barlowCondensed.variable} ${inter.variable} ${rajdhani.variable}`;

  return (
    <html lang={locale} className={fontVars}>
      <body className="flex min-h-screen flex-col bg-[var(--mp-bg)] text-[var(--mp-text-primary)] antialiased">
        <NextIntlClientProvider messages={messages}>
          <DemoProvider>
            <RegistrationProvider>
              <TicketProvider>
                <OrderProvider>
                  <CartProvider>
                    <a
                      href="#main-content"
                      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-[var(--mp-accent)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-black"
                    >
                      {tCommon('skipToContent')}
                    </a>
                    <Header />
                    <main id="main-content" className="flex-1">{children}</main>
                    <Footer />
                  </CartProvider>
                </OrderProvider>
              </TicketProvider>
            </RegistrationProvider>
          </DemoProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}