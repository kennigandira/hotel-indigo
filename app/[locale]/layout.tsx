import type { Metadata } from 'next';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { routing } from '@/i18n/routing';
import { Locale } from '@/app/lib/types';
import NavBar from '@/app/components/NavBar';
import { Footer } from '@/app/components/Footer/Footer';
import { beausite } from '@/app/fonts/fonts';
import '@/app/globals.css';

const SUPPORTED_LOCALES: Locale[] = ['en', 'id', 'ru', 'ko', 'zh', 'ar'];

export async function generateStaticParams(): Promise<{ locale: string }[]> {
  return SUPPORTED_LOCALES.map((locale) => ({
    locale,
  }));
}

export const metadata: Metadata = {
  title: 'Hotel Indigo Bali Seminyak Beach',
  description: 'Boutique hotel steps from Seminyak beach front',
};

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  // Ensure that the incoming `locale` is valid
  if (!routing.locales.includes(locale as Locale)) {
    notFound();
  }

  // Enable static rendering
  setRequestLocale(locale);

  // Providing all messages to the client side is the easiest way to get started
  const messages = await getMessages();

  // Determine text direction for RTL support
  const direction = locale === 'ar' ? 'rtl' : 'ltr';

  return (
    <html lang={locale} dir={direction} className={beausite.variable}>
      <body suppressHydrationWarning>
        <NextIntlClientProvider messages={messages}>
          <NavBar />

          <main className="min-h-screen">{children}</main>

          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
