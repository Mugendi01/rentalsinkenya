import type { Metadata } from 'next';
import type { Prisma } from '@prisma/client';
import Link from 'next/link';
import prisma from '@/lib/prisma';
import { getSiteSettings } from '@/lib/settings';
import PropertyCard from '@/components/properties/PropertyCard';
import { SearchX } from 'lucide-react';

interface AirbnbsPageProps {
  searchParams: {
    location?: string;
    type?: string;
    bedrooms?: string;
    minPrice?: string;
    maxPrice?: string;
    sortBy?: string;
  };
}

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Airbnb Businesses for Sale & Turnkey Setups in Kenya | Rentals.ke',
  description:
    'Explore verified turnkey Airbnb businesses for sale, furnished short-stay setups, and high-yield properties available for takeover in Nairobi and Kenya.',
  alternates: {
    canonical: '/airbnbs',
  },
};

function parsePrice(value?: string) {
  if (!value) return undefined;
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : undefined;
}

export default async function AirbnbsPage({ searchParams }: AirbnbsPageProps) {
  const settings = await getSiteSettings();
  const { location, type, bedrooms, sortBy } = searchParams;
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
      price: {
        ...(minPrice !== undefined ? { gte: minPrice } : {}),
        ...(maxPrice !== undefined ? { lte: maxPrice } : {}),
      },
    });
  }

  const orderBy: Prisma.PropertyOrderByWithRelationInput =
    sortBy === 'price_asc'
      ? { price: 'asc' }
      : sortBy === 'price_desc'
        ? { price: 'desc' }
        : { createdAt: 'desc' };
  const where: Prisma.PropertyWhereInput = {
    status: 'AVAILABLE',
    isAirbnbReady: true,
    OR: [
      { operationalAssets: null },
      { operationalAssets: { not: 'RENTAL' } },
    ],
    ...(conditions.length ? { AND: conditions } : {}),
  };

  let properties: Prisma.PropertyGetPayload<{
    include: { images: { take: 1 } };
  }>[] = [];
  let listingsUnavailable = false;
  try {
    properties = await prisma.property.findMany({
      where,
      orderBy,
      include: { images: { orderBy: { displayOrder: 'asc' }, take: 1 } },
    });
  } catch (error) {
    console.error('Could not fetch published Airbnb takeovers:', error);
    listingsUnavailable = true;
  }

  return (
    <div className="min-h-screen bg-slate-50 py-7 sm:py-10">
      <div className="mx-auto max-w-7xl space-y-6 px-4 sm:px-6 lg:px-8">
        <header className="max-w-3xl">
          <p className="text-sm font-semibold text-brand-navy">A distinct offering</p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight text-brand-darkest sm:text-4xl">
            Turnkey Airbnb Businesses for Sale & Short-Stay Setups
          </h1>
          <p className="mt-2 text-sm text-slate-700 sm:text-base">
            Explore furnished properties and established short-stay businesses available to take over.
            Rental homes are listed separately.
          </p>
        </header>

        <form
          action="/airbnbs"
          className="grid gap-3 rounded-2xl bg-white p-4 ring-1 ring-slate-200 sm:grid-cols-2 lg:grid-cols-6"
        >
          <label className="flex flex-col gap-1 text-xs font-semibold text-slate-700 lg:col-span-2">
            Location
            <input
              name="location"
              defaultValue={location}
              placeholder="Town or neighbourhood"
              className="min-h-11 rounded-xl border border-slate-300 px-3 text-sm font-normal text-slate-900 placeholder:text-slate-500"
            />
          </label>
          <label className="flex flex-col gap-1 text-xs font-semibold text-slate-700">
            Property type
            <select
              name="type"
              defaultValue={type}
              className="min-h-11 rounded-xl border border-slate-300 px-3 text-sm font-normal text-slate-900"
            >
              <option value="">All types</option>
              <option value="Apartment">Apartment</option>
              <option value="Studio">Studio</option>
              <option value="Villa">House or villa</option>
              <option value="Townhouse">Townhouse</option>
              <option value="Penthouse">Penthouse</option>
            </select>
          </label>
          <label className="flex flex-col gap-1 text-xs font-semibold text-slate-700">
            Bedrooms
            <select
              name="bedrooms"
              defaultValue={bedrooms}
              className="min-h-11 rounded-xl border border-slate-300 px-3 text-sm font-normal text-slate-900"
            >
              <option value="">Any</option>
              <option value="1">1 bedroom</option>
              <option value="2">2 bedrooms</option>
              <option value="3">3+ bedrooms</option>
            </select>
          </label>
          <label className="flex flex-col gap-1 text-xs font-semibold text-slate-700">
            Sort by
            <select
              name="sortBy"
              defaultValue={sortBy || 'newest'}
              className="min-h-11 rounded-xl border border-slate-300 px-3 text-sm font-normal text-slate-900"
            >
              <option value="newest">Newest first</option>
              <option value="price_asc">Price: low to high</option>
              <option value="price_desc">Price: high to low</option>
            </select>
          </label>
          <div className="grid grid-cols-2 gap-3 sm:col-span-2 lg:col-span-4">
            <label className="flex flex-col gap-1 text-xs font-semibold text-slate-700">
              Minimum asking price (KES)
              <input
                type="number"
                name="minPrice"
                min="0"
                defaultValue={searchParams.minPrice}
                className="min-h-11 w-full rounded-xl border border-slate-300 px-3 text-sm font-normal text-slate-900"
              />
            </label>
            <label className="flex flex-col gap-1 text-xs font-semibold text-slate-700">
              Maximum asking price (KES)
              <input
                type="number"
                name="maxPrice"
                min="0"
                defaultValue={searchParams.maxPrice}
                className="min-h-11 w-full rounded-xl border border-slate-300 px-3 text-sm font-normal text-slate-900"
              />
            </label>
          </div>
          <button
            type="submit"
            className="min-h-11 self-end rounded-xl bg-brand-navy px-4 text-sm font-bold text-white hover:bg-brand-darkest sm:col-span-2 lg:col-span-2"
          >
            Apply filters
          </button>
        </form>

        {listingsUnavailable ? (
          <p className="text-sm text-amber-800">Airbnb takeovers are temporarily unavailable.</p>
        ) : (
          <p className="text-sm text-slate-600">
            {properties.length} {properties.length === 1 ? 'takeover' : 'takeovers'} available
          </p>
        )}

        {listingsUnavailable ? (
          <div
            role="status"
            className="rounded-2xl bg-amber-50 px-6 py-10 text-center ring-1 ring-amber-200"
          >
            <h2 className="text-lg font-bold text-slate-950">
              Airbnb listings are temporarily unavailable
            </h2>
            <p className="mx-auto mt-1 max-w-md text-sm text-slate-700">
              We couldn’t load the latest takeovers. Please try again shortly or contact our team.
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
                listingType="airbnb"
                whatsappNumber={settings.whatsapp_number}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl bg-white px-6 py-12 text-center ring-1 ring-slate-200">
            <SearchX className="mx-auto h-9 w-9 text-slate-500" aria-hidden="true" />
            <h2 className="mt-3 text-lg font-bold text-slate-950">
              No Airbnb takeovers match those filters
            </h2>
            <p className="mx-auto mt-1 max-w-md text-sm text-slate-700">
              Try a different location or price range, or contact us about upcoming opportunities.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
