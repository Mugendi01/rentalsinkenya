import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import type { Prisma } from '@prisma/client';
import prisma from '@/lib/prisma';
import { getSiteSettings } from '@/lib/settings';
import { formatKES } from '@/lib/formatters';
import HeroSearch from '@/components/home/HeroSearch';
import HousesForRentSection from '@/components/home/HousesForRentSection';
import { ArrowRight } from 'lucide-react';

type PropertyWithImages = Prisma.PropertyGetPayload<{
  include: { images: true };
}>;

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Rentals in Kenya | Apartments & Houses for Rent Across Kenya',
  description:
    'Find available apartments and houses for rent across Kenya. Explore verified residential rentals in Nairobi, Kilimani, Westlands, and turnkey Airbnb businesses for takeover.',
  alternates: {
    canonical: '/',
  },
};

export default async function HomePage() {
  const settings = await getSiteSettings();
  let rentalProperties: PropertyWithImages[] = [];
  let airbnbSpotlight: PropertyWithImages | null = null;
  let listingsUnavailable = false;

  try {
    const rentalWhere: Prisma.PropertyWhereInput = {
      status: 'AVAILABLE',
      OR: [{ operationalAssets: 'RENTAL' }, { isAirbnbReady: false }],
    };

    [rentalProperties, airbnbSpotlight] = await Promise.all([
      prisma.property.findMany({
        where: rentalWhere,
        orderBy: [{ isFeatured: 'desc' }, { createdAt: 'desc' }],
        take: 6,
        include: {
          images: { orderBy: { displayOrder: 'asc' }, take: 1 },
        },
      }),
      prisma.property.findFirst({
        where: {
          status: 'AVAILABLE',
          isAirbnbReady: true,
          OR: [
            { operationalAssets: null },
            { operationalAssets: { not: 'RENTAL' } },
          ],
        },
        orderBy: [{ isFeatured: 'desc' }, { createdAt: 'desc' }],
        include: {
          images: { orderBy: { displayOrder: 'asc' }, take: 1 },
        },
      }),
    ]);
  } catch (error) {
    console.error('Could not fetch published home and Airbnb listings:', error);
    listingsUnavailable = true;
  }

  const listingPhotos = rentalProperties
    .map((property) => property.featuredImage || property.images[0]?.imageUrl)
    .filter((image): image is string => Boolean(image));
  const heroPhotos = [
    listingPhotos[0] || '/images/hero-building.jpg',
    listingPhotos[1] || '/uploads/prop_1792605509482_e0v3nze.jpg',
    listingPhotos[2] || 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80',
  ];

  return (
    <div>
      <section className="mx-auto max-w-7xl px-4 pb-8 pt-5 sm:px-6 sm:pb-10 sm:pt-8 lg:px-8">
        <div className="grid items-center gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-10">
          <div className="py-1 sm:py-4">
            <p className="text-sm font-semibold text-brand-navy">
              A better way to find a place in Kenya
            </p>
            <h1 className="mt-2 max-w-xl text-[2.6rem] font-bold leading-[1.05] tracking-[-0.03em] text-brand-darkest sm:text-5xl lg:text-[3.75rem]">
              Find your next home in Kenya.
            </h1>
            <p className="mt-3 max-w-md text-base leading-relaxed text-slate-700 sm:text-lg">
              Explore available rentals across Kenya.
            </p>
          </div>

          <div
            className="grid h-52 grid-cols-[1.25fr_0.75fr] grid-rows-2 gap-2 overflow-hidden rounded-2xl sm:h-72 sm:gap-3 lg:h-[350px]"
            aria-label="Homes and apartments across Kenya"
          >
            {heroPhotos.map((src, index) => (
              <div
                key={`${src}-${index}`}
                className={`relative overflow-hidden bg-slate-200 ${
                  index === 0 ? 'row-span-2' : ''
                }`}
              >
                <Image
                  src={src}
                  alt={
                    index === 0
                      ? 'Contemporary apartment building in Kenya'
                      : `Apartment and rental home in Kenya, photo ${index + 1}`
                  }
                  fill
                  priority={index === 0}
                  sizes="(max-width: 640px) 65vw, (max-width: 1024px) 55vw, 35vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="mt-5 sm:mt-7">
          <HeroSearch />
        </div>
      </section>

      <HousesForRentSection
        properties={rentalProperties}
        whatsappNumber={settings.whatsapp_number}
        listingsUnavailable={listingsUnavailable}
      />

      <section className="mx-auto max-w-7xl px-4 pb-10 pt-2 sm:px-6 lg:px-8">
        <div className="grid gap-5 rounded-2xl bg-slate-100 p-5 sm:grid-cols-[1fr_auto] sm:items-center sm:p-7">
          <div className="flex items-center gap-4">
            {airbnbSpotlight && (
              <div className="relative hidden h-24 w-32 shrink-0 overflow-hidden rounded-xl sm:block">
                <Image
                  src={
                    airbnbSpotlight.featuredImage ||
                    airbnbSpotlight.images[0]?.imageUrl ||
                    '/images/hero-building.jpg'
                  }
                  alt={`Airbnb takeover listing in ${airbnbSpotlight.neighbourhood}`}
                  fill
                  sizes="128px"
                  className="object-cover"
                />
              </div>
            )}
            <div>
              <p className="text-xs font-semibold text-slate-600">A separate offering</p>
              <h2 className="mt-1 text-xl font-bold tracking-tight text-slate-950">
                Airbnb setups & business takeovers
              </h2>
              {airbnbSpotlight ? (
                <p className="mt-1 text-sm text-slate-700">
                  {airbnbSpotlight.title} · {airbnbSpotlight.neighbourhood} ·{' '}
                  {formatKES(airbnbSpotlight.price)} asking
                </p>
              ) : (
                <p className="mt-1 text-sm text-slate-700">
                  Explore furnished setups and existing businesses available for takeover.
                </p>
              )}
            </div>
          </div>
          <Link
            href="/airbnbs"
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-brand-navy px-5 text-sm font-bold text-white hover:bg-brand-darkest"
          >
            Explore Airbnbs <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
