import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { NextIntlClientProvider, useMessages } from 'next-intl';
import { ReactNode } from 'react';
import Header from '@/components/navigation/Header';
import Footer from '@/components/navigation/Footer';
import CookieConsentBanner from '@/components/ui/CookieConsentBanner';
import "@/app/globals.css";

const inter = Inter({ subsets: ["latin"] });

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';

export async function generateMetadata({ params: { locale } }: { params: { locale: string } }): Promise<Metadata> {
  const messages = (await import(`@/i18n/${locale}.json`)).default;
  const hero = messages.Hero;

  return {
    title: {
      default: 'Autobedrijf Karbo - Betrouwbare Occasions in Bussum',
      template: `%s | Autobedrijf Karbo`,
    },
    description: hero.subtitle,
    openGraph: {
      title: 'Autobedrijf Karbo - Betrouwbare Occasions in Bussum',
      description: hero.subtitle,
      url: siteUrl,
      siteName: 'Autobedrijf Karbo',
      images: [
        {
          url: `${siteUrl}/og-image.jpg`, // Path to your OG image
          width: 1200,
          height: 630,
        },
      ],
      locale: locale,
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: 'Autobedrijf Karbo - Betrouwbare Occasions in Bussum',
      description: hero.subtitle,
      images: [`${siteUrl}/og-image.jpg`], // Path to your Twitter image
    },
    alternates: {
      canonical: `${siteUrl}/${locale}`,
      languages: {
        'nl-NL': `${siteUrl}/nl`,
        'en-US': `${siteUrl}/en`,
      },
    },
  };
}

type Props = {
  children: ReactNode;
  params: { locale: string };
};

export default function RootLayout({ children, params: { locale } }: Props) {
  const messages = useMessages();

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'AutoDealer',
    name: 'Autobedrijf Karbo',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Zanderijweg 21',
      addressLocality: 'Bussum',
      postalCode: '1403 XW',
      addressCountry: 'NL',
    },
    telephone: '+31356989696',
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '09:00',
        closes: '18:00',
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: 'Saturday',
        opens: '09:00',
        closes: '17:00',
      },
    ],
    url: siteUrl,
  };

  return (
    <html lang={locale}>
      <body className={inter.className}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <NextIntlClientProvider locale={locale} messages={messages}>
          <Header />
          <main className="pt-20">{children}</main>
          <Footer />
          <CookieConsentBanner />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
