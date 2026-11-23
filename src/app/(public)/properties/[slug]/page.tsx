import React from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import type { Metadata } from 'next';
import prisma from '@/lib/prisma';
import type { Prisma } from '@prisma/client';
import { getSiteSettings } from '@/lib/settings';

type PropertyDetail = Prisma.PropertyGetPayload<{
  include: {
    images: true;
    amenities: {
      include: {
        amenity: true;
      };
    };
  };
}>;
import { formatKES, buildWhatsAppUrl } from '@/lib/formatters';
import PropertyGallery from '@/components/properties/PropertyGallery';
import EnquiryForm from '@/components/forms/EnquiryForm';
import ViewingForm from '@/components/forms/ViewingForm';
import {
  Bed,
  Bath,
  Maximize,
  MapPin,
  Sparkles,
  TrendingUp,
  ShieldCheck,
  Building,
  CheckCircle,
  MessageCircle,
  Phone,
  Calendar,
  AlertCircle,
  ChevronRight,
  Wifi,
  Waves,
  Dumbbell,
  Zap,
  Droplets,
  Video,
  ArrowUpDown,
  Car,
  Maximize2,
  Utensils,
  Tv,
  Key,
  Sun,
  Package,
  Check,
  XCircle,
  FileText,
  DollarSign,
  Info,
} from 'lucide-react';

interface PropertyDetailPageProps {
  params: {
    slug: string;
  };
}

export const dynamic = 'force-dynamic';

export async function generateMetadata({
  params,
}: PropertyDetailPageProps): Promise<Metadata> {
  try {
    const property = await prisma.property.findUnique({
      where: { slug: params.slug },
    });

    if (!property || property.status === 'HIDDEN') {
      return {
        title: 'Property Not Found | Rentals Kenya',
        robots: { index: false, follow: false },
      };
    }

    const isTakeover = Boolean(property.isAirbnbReady && property.operationalAssets !== 'RENTAL');
    const bedLabel = property.bedrooms === 0 ? 'Studio' : property.bedrooms ? `${property.bedrooms}-Bedroom` : '';
    const locationSuffix = `${property.neighbourhood}, ${property.town}`;

    let defaultTitle = '';
    let defaultDescription = '';

    if (isTakeover) {
      defaultTitle = `${property.title} | Turnkey Airbnb For Sale in ${locationSuffix}`;
      defaultDescription = `Turnkey Airbnb business for sale in ${locationSuffix}. Asking price: ${formatKES(property.price)}. Fully furnished with verified booking potential and operational handover.`;
    } else {
      defaultTitle = `${bedLabel ? bedLabel + ' ' : ''}${property.propertyType} for Rent in ${locationSuffix} | Rentals Kenya`;
      defaultDescription = `Verified ${bedLabel ? bedLabel.toLowerCase() + ' ' : ''}${property.propertyType.toLowerCase()} for rent in ${locationSuffix}. Monthly rent: ${formatKES(property.monthlyRent || property.price)}. Book a private inspection with Rentals Kenya.`;
    }

    const title = property.seoTitle || defaultTitle;
    const description = property.seoDescription || defaultDescription;
    const propertyUrl = `https://rentalsinkenya.co.ke/properties/${property.slug}`;

    return {
      title,
      description,
      alternates: {
        canonical: propertyUrl,
      },
      openGraph: {
        title,
        description,
        url: propertyUrl,
        type: 'website',
        images: property.featuredImage
          ? [{ url: property.featuredImage, alt: property.title }]
          : [],
      },
      twitter: {
        card: 'summary_large_image',
        title,
        description,
        images: property.featuredImage ? [property.featuredImage] : [],
      },
      robots: {
        index: property.status === 'AVAILABLE',
        follow: true,
      },
    };
  } catch (error) {
    return { title: 'Property Details | Rentals Kenya' };
  }
}

export default async function PropertyDetailPage({
  params,
}: PropertyDetailPageProps) {
  const settings = await getSiteSettings();

  let property: PropertyDetail | null = null;
  try {
    property = await prisma.property.findUnique({
      where: { slug: params.slug },
      include: {
        images: {
          orderBy: { displayOrder: 'asc' },
        },
        amenities: {
          include: {
            amenity: true,
          },
        },
      },
    });
  } catch (error) {
    console.warn('Error fetching property detail:', error);
  }

  if (!property || property.status === 'HIDDEN') {
    notFound();
  }

  // Increment views counter asynchronously
  prisma.property
    .update({
      where: { id: property.id },
      data: { viewsCount: { increment: 1 } },
    })
    .catch(() => {});

  const isTakeover = property.isAirbnbReady && property.operationalAssets !== 'RENTAL';
  const displayPrice = isTakeover ? property.price : property.monthlyRent ?? property.price;
  const whatsappMessage = `Hello Rentals Kenya, I am interested in "${property.title}" in ${property.neighbourhood} listed at ${formatKES(displayPrice)}${isTakeover ? ' asking price' : ' per month'}. Please send me more details.`;
  const whatsappUrl = buildWhatsAppUrl(settings.whatsapp_number, whatsappMessage);

  const renderAmenityIcon = (iconName: string) => {
    switch (iconName?.toLowerCase()) {
      case 'wifi':
        return <Wifi className="w-4 h-4 text-emerald-600" />;
      case 'waves':
        return <Waves className="w-4 h-4 text-sky-500" />;
      case 'dumbbell':
        return <Dumbbell className="w-4 h-4 text-slate-700" />;
      case 'shieldcheck':
      case 'shield':
        return <ShieldCheck className="w-4 h-4 text-emerald-600" />;
      case 'zap':
        return <Zap className="w-4 h-4 text-amber-500" />;
      case 'droplets':
        return <Droplets className="w-4 h-4 text-sky-500" />;
      case 'video':
        return <Video className="w-4 h-4 text-indigo-500" />;
      case 'arrowupdown':
        return <ArrowUpDown className="w-4 h-4 text-slate-700" />;
      case 'car':
        return <Car className="w-4 h-4 text-slate-700" />;
      case 'maximize2':
        return <Maximize2 className="w-4 h-4 text-sky-500" />;
      case 'utensils':
        return <Utensils className="w-4 h-4 text-amber-600" />;
      case 'tv':
        return <Tv className="w-4 h-4 text-slate-800" />;
      case 'sparkles':
        return <Sparkles className="w-4 h-4 text-amber-500" />;
      case 'key':
        return <Key className="w-4 h-4 text-slate-800" />;
      case 'sun':
        return <Sun className="w-4 h-4 text-amber-500" />;
      default:
        return <CheckCircle className="w-4 h-4 text-emerald-600" />;
    }
  };

  let inventoryItems: string[] = [];
  if (property.inventoryList?.trim()) {
    try {
      const parsed: unknown = JSON.parse(property.inventoryList);
      if (Array.isArray(parsed)) {
        inventoryItems = parsed.filter((item): item is string => typeof item === 'string');
      } else {
        inventoryItems = property.inventoryList.split('\n').filter(Boolean);
      }
    } catch {
      inventoryItems = property.inventoryList.split('\n').filter(Boolean);
    }
  }

  const propertyUrl = `https://rentalsinkenya.co.ke/properties/${property.slug}`;
  const imagesList = property.images.map((img) => img.imageUrl);
  if (property.featuredImage && !imagesList.includes(property.featuredImage)) {
    imagesList.unshift(property.featuredImage);
  }

  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': isTakeover ? 'LodgingBusiness' : property.propertyType === 'House' ? 'SingleFamilyResidence' : 'Apartment',
        '@id': `${propertyUrl}#property`,
        name: property.title,
        description: property.description,
        url: propertyUrl,
        image: imagesList,
        numberOfRooms: property.bedrooms || 1,
        numberOfBedrooms: property.bedrooms || 1,
        numberOfBathroomsTotal: property.bathrooms,
        floorSize: property.sizeSqft
          ? {
              '@type': 'QuantitativeValue',
              value: property.sizeSqft,
              unitCode: 'FTK',
            }
          : undefined,
        address: {
          '@type': 'PostalAddress',
          streetAddress: property.address || `${property.neighbourhood}, ${property.town}`,
          addressLocality: property.town,
          addressRegion: property.county,
          addressCountry: 'KE',
        },
        amenityFeature: property.amenities.map((a) => ({
          '@type': 'LocationFeatureSpecification',
          name: a.amenity.name,
          value: true,
        })),
        offers: {
          '@type': 'Offer',
          price: displayPrice,
          priceCurrency: 'KES',
          availability:
            property.status === 'AVAILABLE'
              ? 'https://schema.org/InStock'
              : 'https://schema.org/SoldOut',
          businessFunction: isTakeover
            ? 'https://schema.org/SellAction'
            : 'https://schema.org/LeaseOut',
        },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${propertyUrl}#breadcrumb`,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: 'https://rentalsinkenya.co.ke',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: isTakeover ? 'Airbnb Takeovers' : 'Rentals',
            item: isTakeover
              ? 'https://rentalsinkenya.co.ke/airbnbs'
              : 'https://rentalsinkenya.co.ke/rentals',
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: property.title,
            item: propertyUrl,
          },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }}
      />

      <div className="bg-[#F8F9FA] min-h-screen pb-24 sm:pb-20">
        {/* Breadcrumbs */}
        <div className="bg-white border-b border-slate-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5">
            <nav className="flex items-center gap-2 text-xs text-slate-500 font-medium">
              <Link href="/" className="hover:text-brand-darkest transition-colors">
                Home
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
              <Link href={isTakeover ? '/airbnbs' : '/rentals'} className="hover:text-brand-darkest transition-colors">
                {isTakeover ? 'Airbnb takeovers' : 'Rentals'}
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
              <span className="text-slate-900 font-semibold truncate max-w-xs sm:max-w-sm">
                {property.title}
              </span>
            </nav>
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-10">
          {/* Top Title & Header Card */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-8">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3.5 py-1 rounded-full text-xs font-bold bg-white text-slate-900 border border-slate-200 shadow-sm">
                  {isTakeover ? 'Airbnb Setup For Sale' : 'Rental Property'}
                </span>
                <span className="px-3.5 py-1 rounded-full text-xs font-semibold bg-slate-100 text-slate-700">
                  {property.propertyType}
                </span>
                <span
                  className={`px-3.5 py-1 rounded-full text-xs font-bold ${
                    property.status === 'AVAILABLE'
                      ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                      : property.status === 'SOLD'
                      ? 'bg-rose-50 text-rose-800 border border-rose-200'
                      : 'bg-amber-50 text-amber-800 border border-amber-200'
                  }`}
                >
                  {property.status}
                </span>
              </div>

              <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-tight">
                {property.title}
              </h1>

              <div className="flex items-center gap-1.5 text-xs sm:text-sm text-slate-600">
                <MapPin className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                <span>
                  {property.address || property.neighbourhood}, {property.town}, {property.county} County, Kenya
                </span>
              </div>
            </div>

            {/* Quick Price Card */}
            <div className="bg-white p-5 sm:p-6 rounded-[2rem] border border-slate-200/80 shadow-sm self-start lg:self-auto text-left lg:text-right">
              <span className="text-xs text-slate-500 uppercase font-bold tracking-wider">
                {isTakeover ? 'Total Asking Price' : 'Monthly Rent'}
              </span>
              <div className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mt-0.5">
                {isTakeover ? formatKES(displayPrice) : `${formatKES(displayPrice)}/mo`}
              </div>
              {isTakeover && property.monthlyRent !== null && (
                <div className="text-xs text-slate-500 mt-0.5">
                  Monthly tenancy rent: <strong className="text-slate-800">{formatKES(property.monthlyRent)}</strong>
                </div>
              )}
            </div>
          </div>

          {/* Grid Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Gallery, Specs, Overview */}
            <div className="lg:col-span-8 space-y-8">
              {/* Image Gallery */}
              {(() => {
                const hasFeaturedInImages = property.images.some(
                  (img) => img.imageUrl === property.featuredImage
                );
                const galleryImages =
                  property.featuredImage && !hasFeaturedInImages
                    ? [
                        { id: 'featured', imageUrl: property.featuredImage, caption: property.title },
                        ...property.images,
                      ]
                    : property.images;
                return <PropertyGallery images={galleryImages} title={property.title} />;
              })()}

              {/* Key Specs Pill Bar */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-white p-4 sm:p-5 rounded-[2rem] border border-slate-200/80 shadow-sm text-center">
                <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100">
                  <span className="text-[11px] font-semibold text-slate-500 uppercase">Bedrooms</span>
                  <div className="text-base sm:text-lg font-black text-slate-900 mt-1 flex items-center justify-center gap-1.5">
                    <Bed className="w-4 h-4 text-emerald-600" />
                    <span>{property.bedrooms}</span>
                  </div>
                </div>

                <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100">
                  <span className="text-[11px] font-semibold text-slate-500 uppercase">Bathrooms</span>
                  <div className="text-base sm:text-lg font-black text-slate-900 mt-1 flex items-center justify-center gap-1.5">
                    <Bath className="w-4 h-4 text-emerald-600" />
                    <span>{property.bathrooms}</span>
                  </div>
                </div>

                <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100">
                  <span className="text-[11px] font-semibold text-slate-500 uppercase">Floor Area</span>
                  <div className="text-base sm:text-lg font-black text-slate-900 mt-1 flex items-center justify-center gap-1.5">
                    <Maximize className="w-4 h-4 text-emerald-600" />
                    <span>{property.sizeSqft || '--'} sqft</span>
                  </div>
                </div>

                <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100">
                  <span className="text-[11px] font-semibold text-slate-500 uppercase">Furnishing</span>
                  <div className="text-xs sm:text-sm font-black text-slate-900 mt-1.5 truncate">
                    {property.furnishing}
                  </div>
                </div>
              </div>

              {/* Description */}
              <div className="bg-white p-6 sm:p-8 rounded-[2rem] border border-slate-200/80 shadow-sm space-y-4">
                <h3 className="text-lg sm:text-xl font-black text-slate-900">
                  Property Overview & Living Experience
                </h3>
                <div className="text-slate-600 text-sm leading-relaxed whitespace-pre-line">
                  {property.description}
                </div>
              </div>

              {/* Amenities Grid */}
              {property.amenities.length > 0 && (
                <div className="bg-white p-6 sm:p-8 rounded-[2rem] border border-slate-200/80 shadow-sm space-y-4">
                  <h3 className="text-lg sm:text-xl font-black text-slate-900">
                    Amenities & Facilities
                  </h3>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
                    {property.amenities.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center gap-3 p-3.5 rounded-2xl bg-slate-50 border border-slate-100 text-xs font-semibold text-slate-800"
                      >
                        {renderAmenityIcon(item.amenity.icon)}
                        <span>{item.amenity.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Airbnb Takeover Specifics (if takeover) */}
              {isTakeover && (
                <div className="bg-white rounded-[2rem] p-6 sm:p-8 border-2 border-emerald-500/30 shadow-md space-y-6">
                  <div className="border-b border-slate-100 pb-4">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-bold mb-2">
                      <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                      <span>Turnkey Takeover Breakdown</span>
                    </div>
                    <h3 className="text-xl font-black text-slate-900">
                      What is included in this sale?
                    </h3>
                  </div>

                  {(property.assetValue !== null ||
                    property.landlordDeposit !== null ||
                    property.goodwill !== null ||
                    property.monthlyRent !== null) && (
                    <dl className="grid grid-cols-2 gap-3 text-sm">
                      {property.assetValue !== null && (
                        <div className="rounded-xl bg-slate-50 p-3">
                          <dt className="text-xs text-slate-600">Included asset value</dt>
                          <dd className="mt-1 font-bold text-slate-900">{formatKES(property.assetValue)}</dd>
                        </div>
                      )}
                      {property.landlordDeposit !== null && (
                        <div className="rounded-xl bg-slate-50 p-3">
                          <dt className="text-xs text-slate-600">Landlord deposit</dt>
                          <dd className="mt-1 font-bold text-slate-900">{formatKES(property.landlordDeposit)}</dd>
                        </div>
                      )}
                      {property.goodwill !== null && property.goodwill > 0 && (
                        <div className="rounded-xl bg-slate-50 p-3">
                          <dt className="text-xs text-slate-600">Goodwill</dt>
                          <dd className="mt-1 font-bold text-slate-900">{formatKES(property.goodwill)}</dd>
                        </div>
                      )}
                      {property.monthlyRent !== null && (
                        <div className="rounded-xl bg-slate-50 p-3">
                          <dt className="text-xs text-slate-600">Monthly rent</dt>
                          <dd className="mt-1 font-bold text-slate-900">{formatKES(property.monthlyRent)}</dd>
                        </div>
                      )}
                    </dl>
                  )}
                  {property.leaseTerms && (
                    <div className="rounded-xl bg-slate-50 p-4 text-sm text-slate-700">
                      <h4 className="font-bold text-slate-900">Lease & takeover terms</h4>
                      <p className="mt-1 whitespace-pre-line">{property.leaseTerms}</p>
                    </div>
                  )}
                  {property.operationalAssets && property.operationalAssets !== 'RENTAL' && (
                    <div className="rounded-xl bg-slate-50 p-4 text-sm text-slate-700">
                      <h4 className="font-bold text-slate-900">Business assets included</h4>
                      <p className="mt-1 whitespace-pre-line">{property.operationalAssets}</p>
                    </div>
                  )}
                  {property.notIncluded && (
                    <div className="rounded-xl bg-slate-50 p-4 text-sm text-slate-700">
                      <h4 className="font-bold text-slate-900">Not included</h4>
                      <p className="mt-1 whitespace-pre-line">{property.notIncluded}</p>
                    </div>
                  )}
                  {inventoryItems.length > 0 ? (
                    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      {inventoryItems.map((item, idx) => (
                        <div
                          key={`${item}-${idx}`}
                          className="flex items-center gap-2.5 rounded-xl bg-slate-50 p-3 text-xs font-semibold text-slate-800"
                        >
                          <Check className="h-4 w-4 flex-shrink-0 text-emerald-700" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm text-slate-700">
                      Contact us for the current inventory and takeover details.
                    </p>
                  )}
                </div>
              )}
            </div>

            {/* Right Action Sidebar (Enquiry & Viewing Forms) */}
            <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
              {/* Enquiry Card */}
              <div className="bg-white p-6 sm:p-7 rounded-[2rem] border border-slate-200/90 shadow-xl space-y-5">
                <div className="space-y-1">
                  <h3 className="text-xl font-black text-slate-900">
                    Interested in this Property?
                  </h3>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Connect directly on WhatsApp or submit your viewing inquiry to our leasing desk.
                  </p>
                </div>

                {/* Direct Action Buttons */}
                <div className="space-y-2.5">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs sm:text-sm shadow-md transition-all active:scale-[0.99] hover:scale-105"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>WhatsApp Leasing Team</span>
                  </a>

                  <a
                    href={`tel:${settings.phone_number}`}
                    className="w-full inline-flex items-center justify-center gap-2 py-3 px-5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 text-slate-600" />
                    <span>Call Desk: {settings.phone_number}</span>
                  </a>
                </div>

                {/* Enquiry Form */}
                <div className="pt-4 border-t border-slate-100">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-3">
                    {isTakeover ? 'Ask about this takeover' : 'Submit rental enquiry'}
                  </h4>
                  <EnquiryForm
                    propertyId={property.id}
                    propertyTitle={property.title}
                    propertyLocation={property.neighbourhood}
                    whatsappNumber={settings.whatsapp_number}
                  />
                </div>
              </div>

              {/* Private Viewing Box */}
              <div className="bg-white p-6 sm:p-7 rounded-[2rem] border border-slate-200/90 shadow-md space-y-4">
                <div className="flex items-center gap-2 text-slate-900 font-bold text-sm">
                  <Calendar className="w-4 h-4 text-emerald-600" />
                  <span>Book Private On-Site Inspection</span>
                </div>
                <p className="text-xs text-slate-500 leading-snug">
                  {isTakeover
                    ? 'Request a visit to see the setup and discuss its takeover terms.'
                    : 'Select your preferred date and time to view the home and discuss tenancy terms.'}
                </p>
                <ViewingForm
                  propertyId={property.id}
                  propertyTitle={property.title}
                  propertyLocation={property.neighbourhood}
                />
              </div>
            </aside>
          </div>
        </div>

        {/* Sticky Mobile Contact Bar */}
        <div className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 p-3.5 flex items-center justify-between gap-3 lg:hidden shadow-2xl">
          <div>
            <div className="text-[11px] text-slate-500 font-medium">
              {isTakeover ? 'Asking price' : 'Monthly rent'}
            </div>
            <div className="text-base font-extrabold text-slate-900">
              {formatKES(displayPrice)}{!isTakeover && '/mo'}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={`tel:${settings.phone_number}`}
              className="p-3 rounded-full bg-slate-100 text-slate-800 border border-slate-200"
              aria-label="Call Rentals Kenya"
            >
              <Phone className="w-4 h-4" />
            </a>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-emerald-500 text-slate-950 font-bold text-xs shadow-md"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
