import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Bath, BedDouble, MapPin } from 'lucide-react';
import { buildWhatsAppUrl, formatKES } from '@/lib/formatters';

export interface RentalPropertyItem {
  id: string;
  title: string;
  slug: string;
  propertyType: string;
  bedrooms: number;
  bathrooms: number;
  neighbourhood: string;
  county: string;
  price: number;
  monthlyRent: number | null;
  featuredImage: string | null;
  images: { imageUrl: string }[];
}

interface HousesForRentSectionProps {
  properties: RentalPropertyItem[];
  whatsappNumber: string;
  listingsUnavailable: boolean;
}

export default function HousesForRentSection({
  properties,
  whatsappNumber,
  listingsUnavailable,
}: HousesForRentSectionProps) {
  return (
    <section
      id="rental-listings"
      className="scroll-mt-24 mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8"
      aria-labelledby="rental-listings-heading"
    >
      <div className="mb-6 flex items-end justify-between gap-4 sm:mb-8">
        <div>
          <h2
            id="rental-listings-heading"
            className="text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl"
          >
            Homes available to rent
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Find a place that fits your life and your monthly budget.
          </p>
        </div>
        <Link
          href="/rentals"
          className="hidden shrink-0 items-center gap-1.5 text-sm font-bold text-brand-navy hover:text-brand-darkest sm:inline-flex"
        >
          View all rentals <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>

      {listingsUnavailable ? (
        <div
          role="status"
          className="rounded-2xl bg-amber-50 px-5 py-8 text-center ring-1 ring-amber-200"
        >
          <p className="font-semibold text-slate-900">Rental listings are temporarily unavailable.</p>
          <p className="mt-1 text-sm text-slate-700">
            Please try again shortly or contact our team for help finding a home.
          </p>
          <Link
            href="/contact"
            className="mt-4 inline-flex min-h-11 items-center justify-center rounded-xl bg-brand-navy px-5 text-sm font-bold text-white hover:bg-brand-darkest"
          >
            Contact Us
          </Link>
        </div>
      ) : properties.length ? (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {properties.map((property) => {
            const imageUrl =
              property.featuredImage ||
              property.images[0]?.imageUrl ||
              '/images/hero-building.jpg';
            const monthlyRent = property.monthlyRent ?? property.price;
            const whatsappUrl = buildWhatsAppUrl(
              whatsappNumber,
              `Hello Rentals Kenya, I am interested in renting "${property.title}" in ${property.neighbourhood}. Is it available for viewing?`
            );

            return (
              <article
                key={property.id}
                className="group overflow-hidden rounded-2xl bg-white ring-1 ring-slate-200"
              >
                <Link
                  href={`/properties/${property.slug}`}
                  className="relative block aspect-[4/3] overflow-hidden bg-slate-100"
                  aria-label={`View ${property.title} in ${property.neighbourhood}`}
                >
                  <Image
                    src={imageUrl}
                    alt={`${property.propertyType} for rent in ${property.neighbourhood}, ${property.county}`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </Link>

                <div className="p-4 sm:p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-slate-600">
                        {property.propertyType}
                      </p>
                      <h3 className="mt-1 truncate text-base font-bold text-slate-950">
                        {property.title}
                      </h3>
                    </div>
                    <p className="shrink-0 text-right text-base font-bold text-brand-navy">
                      {formatKES(monthlyRent)}
                      <span className="block text-xs font-medium text-slate-600">per month</span>
                    </p>
                  </div>

                  <p className="mt-3 flex items-center gap-1.5 text-sm text-slate-600">
                    <MapPin className="h-4 w-4 shrink-0 text-brand-navy" aria-hidden="true" />
                    <span className="truncate">{property.neighbourhood}, {property.county}</span>
                  </p>

                  <div className="mt-3 flex items-center gap-4 text-sm text-slate-700">
                    <span className="inline-flex items-center gap-1.5">
                      <BedDouble className="h-4 w-4 text-slate-500" aria-hidden="true" />
                      {property.bedrooms} {property.bedrooms === 1 ? 'bedroom' : 'bedrooms'}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Bath className="h-4 w-4 text-slate-500" aria-hidden="true" />
                      {property.bathrooms} {property.bathrooms === 1 ? 'bath' : 'baths'}
                    </span>
                  </div>

                  <div className="mt-4 grid grid-cols-2 gap-2">
                    <Link
                      href={`/properties/${property.slug}`}
                      className="inline-flex min-h-11 items-center justify-center rounded-xl bg-brand-navy px-3 text-sm font-bold text-white hover:bg-brand-darkest"
                    >
                      View Property
                    </Link>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center justify-center rounded-xl border border-slate-300 px-3 text-sm font-bold text-slate-800 hover:bg-slate-50"
                    >
                      Ask on WhatsApp
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="rounded-2xl bg-slate-50 px-5 py-10 text-center ring-1 ring-slate-200">
          <p className="font-semibold text-slate-900">No rentals are available right now.</p>
          <p className="mt-1 text-sm text-slate-600">
            Check back soon or contact our team for help finding a home.
          </p>
          <Link
            href="/contact"
            className="mt-4 inline-flex min-h-11 items-center justify-center rounded-xl bg-brand-navy px-5 text-sm font-bold text-white hover:bg-brand-darkest"
          >
            Contact Us
          </Link>
        </div>
      )}

      <Link
        href="/rentals"
        className="mt-5 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white text-sm font-bold text-brand-navy hover:bg-slate-50 sm:hidden"
      >
        View all rentals <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </Link>
    </section>
  );
}
