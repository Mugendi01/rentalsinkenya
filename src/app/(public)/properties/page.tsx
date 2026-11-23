import type { Metadata } from 'next';
import type { Prisma } from '@prisma/client';
import Link from 'next/link';
import prisma from '@/lib/prisma';
import { getSiteSettings } from '@/lib/settings';
import PropertyCard from '@/components/properties/PropertyCard';
import PropertyFilters from '@/components/properties/PropertyFilters';
import { SearchX } from 'lucide-react';

interface PropertiesPageProps {
  searchParams: {
    location?: string;
    type?: string;
    bedrooms?: string;
    minPrice?: string;
    maxPrice?: string;
    isFurnished?: string;
    sortBy?: string;
  };
}

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Houses & Apartments for Rent in Kenya | Rentals.ke',
  description:
    'Browse verified rental apartments, bedsitters, 1, 2, and 3-bedroom houses for rent across Nairobi and Kenya. Filter by neighbourhood, budget, and bedrooms.',
  alternates: { canonical: '/rentals' },
};

function parsePrice(value?: string) {
  if (!value) return undefined;
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : undefined;
}

export default async function PropertiesPage({ searchParams }: PropertiesPageProps) {
  const settings = await getSiteSettings();
  const { location, type, bedrooms, isFurnished, sortBy } = searchParams;
  const minPrice = parsePrice(searchParams.minPrice);
  const maxPrice = parsePrice(searchParams.maxPrice);

  const conditions: Prisma.PropertyWhereInput[] = [];
  if (location?.trim()) {
    conditions.push({
      OR: [
        { neighbourhood: { contains: location.trim(), mode: 'insensitive' } },
        { town: { contains: location.trim(), mode: 'insensitive' } },
        { county: { contains: location.trim(), mode: 'insensitive' } },
      ],
    });
  }
  if (type) conditions.push({ propertyType: type });
  if (bedrooms) {
    const bedroomCount = Number(bedrooms);
    if (Number.isInteger(bedroomCount) && bedroomCount > 0) {
      conditions.push({ bedrooms: bedroomCount >= 3 ? { gte: bedroomCount } : bedroomCount });
    }
  }
  if (minPrice !== undefined || maxPrice !== undefined) {
    conditions.push({
      OR: [
        {
          price: {
            ...(minPrice !== undefined ? { gte: minPrice } : {}),
            ...(maxPrice !== undefined ? { lte: maxPrice } : {}),
          },
        },
        {
          monthlyRent: {
            ...(minPrice !== undefined ? { gte: minPrice } : {}),
            ...(maxPrice !== undefined ? { lte: maxPrice } : {}),
          },
        },
      ],
    });
  }
  if (isFurnished === 'true') {
    conditions.push({ furnishing: { in: ['Furnished', 'Fully Furnished'] } });
  }

  const orderBy: Prisma.PropertyOrderByWithRelationInput =
    sortBy === 'price_asc'
      ? { price: 'asc' }
      : sortBy === 'price_desc'
        ? { price: 'desc' }
        : { createdAt: 'desc' };

  const rentalWhere: Prisma.PropertyWhereInput = {
    status: 'AVAILABLE',
    OR: [{ operationalAssets: 'RENTAL' }, { isAirbnbReady: false }],
    ...(conditions.length ? { AND: conditions } : {}),
  };

  let properties: Prisma.PropertyGetPayload<{
    include: { images: { take: 1 } };
  }>[] = [];
  let locations: { name: string; slug: string }[] = [];
  let listingsUnavailable = false;

  try {
    properties = await prisma.property.findMany({
      where: rentalWhere,
      orderBy,
      include: { images: { orderBy: { displayOrder: 'asc' }, take: 1 } },
    });
  } catch (error) {
    console.error('Could not fetch rental listings:', error);
    listingsUnavailable = true;
  }

  try {
    locations = await prisma.location.findMany({
      select: { name: true, slug: true },
      orderBy: { name: 'asc' },
    });
  } catch (error) {
    console.error('Could not fetch rental filter locations:', error);
  }

  return (
    <div className="min-h-screen bg-slate-50 py-7 sm:py-10">
      <div className="mx-auto max-w-7xl space-y-6 px-4 sm:px-6 lg:px-8">
        <header className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-brand-darkest sm:text-4xl">
              Houses & Apartments for Rent in Kenya
            </h1>
            <p className="mt-1 max-w-2xl text-sm text-slate-700 sm:text-base">
              Search available apartments and houses by location, monthly rent and the space you need.
            </p>
          </div>
          {listingsUnavailable ? (
            <span className="text-sm text-amber-800">Listings temporarily unavailable</span>
          ) : (
            <span className="text-sm text-slate-600">
              {properties.length} {properties.length === 1 ? 'home' : 'homes'} available
            </span>
          )}
        </header>

        <div className="grid items-start gap-5 lg:grid-cols-[260px_minmax(0,1fr)]">
          <aside className="lg:sticky lg:top-24">
            <PropertyFilters locations={locations} />
          </aside>

          <main>
            {listingsUnavailable ? (
              <div
                role="status"
                className="rounded-2xl bg-amber-50 px-6 py-10 text-center ring-1 ring-amber-200"
              >
                <h2 className="text-lg font-bold text-slate-950">
                  Rental listings are temporarily unavailable
                </h2>
                <p className="mx-auto mt-1 max-w-md text-sm text-slate-700">
                  We couldn’t load the latest homes. Please try again shortly or contact our team.
                </p>
                <Link
                  href="/contact"
                  className="mt-4 inline-flex min-h-11 items-center justify-center rounded-xl bg-brand-navy px-5 text-sm font-bold text-white hover:bg-brand-darkest"
                >
                  Contact Us
                </Link>
              </div>
            ) : properties.length ? (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {properties.map((property) => (
                  <PropertyCard
                    key={property.id}
                    property={property}
                    listingType="rental"
                    whatsappNumber={settings.whatsapp_number}
                  />
                ))}
              </div>
            ) : (
              <div className="rounded-2xl bg-white px-6 py-12 text-center ring-1 ring-slate-200">
                <SearchX className="mx-auto h-9 w-9 text-slate-500" aria-hidden="true" />
                <h2 className="mt-3 text-lg font-bold text-slate-950">
                  No rentals match those filters
                </h2>
                <p className="mx-auto mt-1 max-w-md text-sm text-slate-700">
                  Try a different location or widen your monthly budget.
                </p>
                <Link
                  href="/rentals"
                  className="mt-4 inline-flex min-h-11 items-center justify-center rounded-xl bg-brand-navy px-5 text-sm font-bold text-white hover:bg-brand-darkest"
                >
                  Clear filters
                </Link>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
