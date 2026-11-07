import type { Metadata, Viewport } from 'next';
// @ts-ignore Next.js handles this global stylesheet import at build time.
import './globals.css';
import CookieConsentBanner from '@/components/privacy/CookieConsentBanner';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#0B192C',
};

export const metadata: Metadata = {
  title: {
    default: 'Rentals Kenya | Homes for Rent Across Kenya',
    template: '%s | Rentals Kenya',
  },
  description:
    'Find available apartments and houses for rent across Kenya. Search by location, property type, monthly budget and bedrooms.',
  keywords: [
    'Apartments for rent Kenya',
    'Houses for rent Nairobi',
    'Rental houses Kenya',
    'Kilimani apartments for rent',
    'Westlands rentals Nairobi',
    'Apartments for rent in Nairobi',
    'Houses for rent in Kenya',
    'Airbnb business takeovers Kenya',
    'Rentals.ke',
    'Rentals Kenya',
  ],
  authors: [{ name: 'Rentals Kenya' }],
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || 'https://rentalsinkenya.co.ke'),
  openGraph: {
    type: 'website',
    locale: 'en_KE',
    url: 'https://rentalsinkenya.co.ke',
    title: 'Rentals Kenya | Homes for Rent Across Kenya',
    description:
      'Find available rental apartments and houses across Kenya. Browse Airbnb setups and business takeovers separately.',
    siteName: 'Rentals Kenya',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Rentals Kenya | Homes for Rent Across Kenya',
    description:
      'Find available rental apartments and houses across Kenya. Browse Airbnb setups and business takeovers separately.',
  },
  robots: {
    index: true,
    follow: true,
  },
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
      </head>
      <body className="antialiased min-h-screen flex flex-col font-sans bg-[#F8F9FA] text-slate-900 selection:bg-brand-navy selection:text-white">
        {children}
        <CookieConsentBanner />
      </body>
    </html>
  );
}
