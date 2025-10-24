import type { Metadata } from 'next';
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
  return (
    <html lang={locale} className={beausite.variable}>
      <body suppressHydrationWarning>
        <NavBar locale={locale} />

        <main className="min-h-screen">{children}</main>

        <Footer locale={locale as Locale} />
      </body>
    </html>
  );
}
