'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { formatKES, buildWhatsAppUrl } from '@/lib/formatters';
import {
  Bed,
  Bath,
  Maximize,
  MapPin,
  Sparkles,
  TrendingUp,
  MessageCircle,
  ArrowUpRight,
  ShieldCheck,
  CheckCircle2,
} from 'lucide-react';

export interface PropertyCardData {
  id: string;
  title: string;
  slug: string;
  description: string;
  propertyType: string;
  bedrooms: number;
  bathrooms: number;
  sizeSqft?: number | null;
  furnishing: string;
  neighbourhood: string;
  county: string;
  town: string;
  price: number;
  monthlyRent?: number | null;
  currency: string;
  isAirbnbReady: boolean;
  isFeatured: boolean;
  status: string;
  assetValue?: number | null;
  inventoryList?: string | null;
  leaseTerms?: string | null;
  estNightlyRate?: number | null;
  estMonthlyIncome?: number | null;
  estRoiPercentage?: number | null;
  featuredImage?: string | null;
  images?: { imageUrl: string }[];
}

interface PropertyCardProps {
  property: PropertyCardData;
  whatsappNumber?: string;
  listingType?: 'rental' | 'airbnb';
}

export default function PropertyCard({
  property,
  whatsappNumber = '254100382352',
  listingType = 'rental',
}: PropertyCardProps) {
  const imageUrl =
    property.featuredImage ||
    (property.images && property.images.length > 0 ? property.images[0].imageUrl : null) ||
    'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=80';

  const isSold = property.status === 'SOLD';
  const isComingSoon = property.status === 'COMING_SOON';
  const isReserved = property.status === 'RESERVED';

  // Customized prefilled WhatsApp message
  const isTakeover = listingType === 'airbnb';
  const price = isTakeover ? property.price : property.monthlyRent ?? property.price;
  const whatsappMsg = `Hello Rentals Kenya, I am interested in "${property.title}" in ${property.neighbourhood} (${formatKES(price)}${isTakeover ? ' asking price' : ' per month'}). Please send me more details.`;
  const whatsappUrl = buildWhatsAppUrl(whatsappNumber, whatsappMsg);
  const displayPrice = isTakeover ? formatKES(price) : `${formatKES(price)}/mo`;
  let includedAssets: string[] = [];
  if (property.inventoryList?.trim()) {
    try {
      const parsed: unknown = JSON.parse(property.inventoryList);
      includedAssets = Array.isArray(parsed)
        ? parsed.filter((item): item is string => typeof item === 'string').slice(0, 3)
        : property.inventoryList.split(/[\n,]/).map((item) => item.trim()).filter(Boolean).slice(0, 3);
    } catch {
      includedAssets = property.inventoryList
        .split(/[\n,]/)
        .map((item) => item.trim())
        .filter(Boolean)
        .slice(0, 3);
    }
  }

  return (
    <div className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white transition-colors hover:border-slate-400">
      <div>
        {/* Media Container */}
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
          <div className="relative h-full w-full overflow-hidden">
            <Image
              src={imageUrl}
              alt={property.title}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              priority={false}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-black/10" />

            {/* Badges: Top Left - Rounded Pills Matching Reference Image */}
            <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 z-10">
              <span className="inline-flex items-center px-3 py-1 rounded-full text-[11px] font-bold bg-white/95 backdrop-blur-md text-slate-900 shadow-sm">
                {isTakeover ? 'For Sale' : 'For Rent'}
              </span>

              {property.isAirbnbReady && (
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-[11px] font-bold bg-brand-darkest/90 backdrop-blur-md text-white border border-white/20 shadow-sm">
                  <Sparkles className="w-3 h-3 text-amber-400" />
                  {isTakeover ? 'Takeover' : 'Airbnb ready'}
                </span>
              )}

              {isSold && (
                <span className="inline-flex items-center px-3 py-1 rounded-full text-[11px] font-black bg-rose-600 text-white uppercase tracking-wider shadow-sm">
                  Sold
                </span>
              )}
            </div>

            {/* Top Right: Property Type */}
            <div className="absolute top-3 right-3 z-10">
              <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-brand-darkest/70 backdrop-blur-md text-white/95 border border-white/10 shadow-sm">
                {property.propertyType}
              </span>
            </div>

            {/* Bottom Overlay Info */}
            <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white z-10 text-xs">
              <div className="flex items-center gap-1 text-slate-200 drop-shadow">
                <MapPin className="w-3.5 h-3.5 text-sky-400 flex-shrink-0" />
                <span className="font-medium truncate">
                  {property.neighbourhood}, {property.county}
                </span>
              </div>
              {property.estRoiPercentage && (
                <div className="flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500/90 backdrop-blur-md text-white font-bold text-[11px] shadow">
                  <TrendingUp className="w-3 h-3" />
                  <span>{property.estRoiPercentage}% ROI</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Specs Row - Exactly as shown in Reference Image */}
        <div className="px-4 pt-4 pb-2 sm:px-5">
          <div className="flex items-center gap-4 text-xs font-medium text-slate-500 pb-2.5">
            <div className="flex items-center gap-1.5" title="Bedrooms">
              <Bed className="w-4 h-4 text-slate-400" />
              <span>{property.bedrooms} Bedroom{property.bedrooms === 1 ? '' : 's'}</span>
            </div>
            <span>•</span>
            <div className="flex items-center gap-1.5" title="Bathrooms">
              <Bath className="w-4 h-4 text-slate-400" />
              <span>{property.bathrooms} Bathroom{property.bathrooms === 1 ? '' : 's'}</span>
            </div>
            {property.sizeSqft && (
              <>
                <span>•</span>
                <div className="flex items-center gap-1.5" title="Floor Area">
                  <Maximize className="w-4 h-4 text-slate-400" />
                  <span>{property.sizeSqft} sqft</span>
                </div>
              </>
            )}
          </div>

          {/* Title */}
          <Link href={`/properties/${property.slug}`}>
            <h3 className="text-base sm:text-lg font-bold text-slate-900 hover:text-brand-navy transition-colors line-clamp-1">
              {property.title}
            </h3>
          </Link>

          {isTakeover && (
            <div className="mt-2 space-y-1 text-xs text-slate-600">
              {property.assetValue !== null && property.assetValue !== undefined && (
                <p>Included assets valued at {formatKES(property.assetValue)}</p>
              )}
              {property.furnishing && <p>{property.furnishing}</p>}
              {includedAssets.length > 0 && <p className="line-clamp-2">{includedAssets.join(', ')}</p>}
              {property.leaseTerms && <p className="line-clamp-2">{property.leaseTerms}</p>}
            </div>
          )}

          {/* Price & Address Row */}
          <div className="flex items-baseline justify-between mt-2 pt-2 border-t border-slate-100">
            <div>
              <span className="text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight">
                {displayPrice}
              </span>
              {isTakeover && (
                <span className="text-[11px] text-slate-400 block font-medium">
                  Turnkey takeover asking price
                </span>
              )}
            </div>
            <span className="text-xs text-slate-500 font-medium truncate max-w-[140px]">
              {property.neighbourhood}
            </span>
          </div>
        </div>
      </div>

      {/* Action Footer Buttons */}
      <div className="grid grid-cols-2 gap-2 p-4 pt-2 sm:p-5 sm:pt-2">
        <Link
          href={`/properties/${property.slug}`}
          className="w-full inline-flex items-center justify-center gap-1 px-4 py-2.5 rounded-full text-xs font-bold text-slate-800 bg-slate-100 hover:bg-slate-200/90 transition-colors"
        >
          <span>View Property</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </Link>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full text-xs font-bold text-emerald-950 bg-emerald-400 hover:bg-emerald-300 transition-colors shadow-sm"
        >
          <MessageCircle className="w-3.5 h-3.5 text-emerald-950" />
          <span>WhatsApp</span>
        </a>
      </div>
    </div>
  );
}
