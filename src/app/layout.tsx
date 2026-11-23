import type { Metadata, Viewport } from 'next';
// @ts-ignore Next.js handles this global stylesheet import at build time.
import './globals.css';
import CookieConsentBanner from '@/components/privacy/CookieConsentBanner';
import GoogleAnalytics from '@/components/analytics/GoogleAnalytics';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#0B192C',
};

export const metadata: Metadata = {
  title: {
    default: 'Rentals Kenya | Verified Apartments & Houses for Rent in Kenya',
    template: '%s | Rentals Kenya',
  },
  description:
    'Find verified rental apartments, houses, bedsitters, and turnkey Airbnb businesses for rent and sale across Nairobi and Kenya. Filter by neighbourhood, budget, and bedrooms.',
  keywords: [
    'Rentals Kenya',
    'Houses for rent in Kenya',
    'Apartments for rent in Nairobi',
    'Bedsitters for rent in Nairobi',
    '1 bedroom apartments for rent Nairobi',
    '2 bedroom apartments for rent Nairobi',
    'Furnished apartments for rent in Nairobi',
    'Kilimani apartments for rent',
    'Westlands rentals Nairobi',
    'Airbnb business for sale in Kenya',
    'Airbnb takeover Nairobi',
    'Turnkey Airbnb for sale Kenya',
    'Rentals.ke',
  ],
  authors: [{ name: 'Rentals Kenya' }],
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || 'https://rentalsinkenya.co.ke'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_KE',
    url: 'https://rentalsinkenya.co.ke',
    title: 'Rentals Kenya | Verified Apartments & Houses for Rent in Kenya',
    description:
      'Find verified rental apartments, houses and turnkey Airbnb business takeovers across Kenya. Search by location, budget and bedrooms.',
    siteName: 'Rentals Kenya',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Rentals Kenya | Verified Apartments & Houses for Rent in Kenya',
    description:
      'Find verified rental apartments, houses and turnkey Airbnb business takeovers across Kenya. Search by location, budget and bedrooms.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

const organizationSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'RealEstateAgent',
      '@id': 'https://rentalsinkenya.co.ke/#organization',
      name: 'Rentals Kenya',
      alternateName: 'Rentals.ke',
      url: 'https://rentalsinkenya.co.ke',
      logo: 'https://rentalsinkenya.co.ke/images/hero-building.jpg',
      description: 'Kenya’s dedicated marketplace for residential rental apartments, houses, and turnkey Airbnb business takeovers.',
      telephone: '+254100382352',
      email: 'invest@rentals.ke',
      priceRange: 'KES 15,000 - 350,000',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'The Oval, 4th Floor, Ring Road Parklands, Westlands',
        addressLocality: 'Nairobi',
        addressRegion: 'Nairobi County',
        postalCode: '00100',
        addressCountry: 'KE',
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: -1.2618,
        longitude: 36.8044,
      },
      areaServed: [
        { '@type': 'AdministrativeArea', name: 'Nairobi County' },
        { '@type': 'AdministrativeArea', name: 'Kiambu County' },
        { '@type': 'AdministrativeArea', name: 'Kwale County' },
        { '@type': 'AdministrativeArea', name: 'Nakuru County' },
      ],
    },
    {
      '@type': 'WebSite',
      '@id': 'https://rentalsinkenya.co.ke/#website',
      url: 'https://rentalsinkenya.co.ke',
      name: 'Rentals Kenya',
      publisher: { '@id': 'https://rentalsinkenya.co.ke/#organization' },
      potentialAction: {
        '@type': 'SearchAction',
        target: {
          '@type': 'EntryPoint',
          urlTemplate: 'https://rentalsinkenya.co.ke/rentals?location={search_term_string}',
        },
        'query-input': 'required name=search_term_string',
      },
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema).replace(/</g, '\\u003c'),
          }}
        />
      </head>
      <body className="antialiased min-h-screen flex flex-col font-sans bg-[#F8F9FA] text-slate-900 selection:bg-brand-navy selection:text-white">
        <GoogleAnalytics />
        {children}
        <CookieConsentBanner />
      </body>
    </html>
  );
}
