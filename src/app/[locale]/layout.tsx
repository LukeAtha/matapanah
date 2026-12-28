import { NextIntlClientProvider } from 'next-intl';
import { getMessages, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { routing } from '@/i18n/routing';
import type { ReactNode } from 'react';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { DemoProvider } from '@/features/account/demo-provider';
import { RegistrationProvider } from '@/features/account/registration-provider';
import { TicketProvider } from '@/features/account/ticket-provider';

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
  return (
    <html lang={locale}>
      <body className="bg-[#050505] text-[#FAFAFA] antialiased">
        <NextIntlClientProvider messages={messages}>
          <DemoProvider>
            <RegistrationProvider>
              <TicketProvider>
                <Header />
                <main>{children}</main>
                <Footer />
              </TicketProvider>
            </RegistrationProvider>
          </DemoProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}