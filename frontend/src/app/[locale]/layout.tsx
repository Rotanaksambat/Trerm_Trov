import type { Metadata } from 'next';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { locales, type Locale } from '@/i18n';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import '@/styles/globals.css';

export const metadata: Metadata = {
  title: 'Trov — ត្រូវ | AI product comparison',
  description:
    'Paste any two products and get an honest, explainable AI verdict on which one to buy.',
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function RootLayout({
  children,
  params: { locale },
}: {
  children: React.ReactNode;
  params: { locale: string };
}) {
  if (!locales.includes(locale as Locale)) notFound();

  const messages = await getMessages();

  return (
    <html lang={locale} dir="ltr">
      <head>
        {/* Fraunces (Latin display) + Bayon (Khmer display) give the hero
            its temple-carved, gilded-lacquer personality. Kantumruy Pro is
            Google's purpose-built Khmer UI face, paired with Inter for
            Latin body copy so both languages read cleanly at small sizes. */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,600;1,9..144,500&family=Bayon&family=Kantumruy+Pro:wght@400;500;600;700&family=Inter:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        className="min-h-screen font-body antialiased"
        style={{
          // CSS var indirection so tailwind.config can reference these as
          // font-family tokens without hardcoding font names in two places.
          ['--font-fraunces' as any]: "'Fraunces', serif",
          ['--font-bayon' as any]: "'Bayon', serif",
          ['--font-kantumruy' as any]: "'Kantumruy Pro', sans-serif",
          ['--font-inter' as any]: "'Inter', sans-serif",
          ['--font-plex-mono' as any]: "'IBM Plex Mono', monospace",
        }}
      >
        <NextIntlClientProvider messages={messages}>
          <Navbar locale={locale as Locale} />
          <main>{children}</main>
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
