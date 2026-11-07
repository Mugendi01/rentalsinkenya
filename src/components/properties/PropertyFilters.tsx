'use client';

import React, { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { SlidersHorizontal, RotateCcw, ChevronDown } from 'lucide-react';

interface PropertyFiltersProps {
  locations?: { name: string; slug: string }[];
  isMobileDrawer?: boolean;
  onCloseMobileDrawer?: () => void;
}

export default function PropertyFilters({
  locations = [],
  isMobileDrawer = false,
  onCloseMobileDrawer,
}: PropertyFiltersProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [mobileOpen, setMobileOpen] = useState(false);

  // Current values from URL
  const selectedLocation = searchParams.get('location') || '';
  const selectedType = searchParams.get('type') || '';
  const selectedBedrooms = searchParams.get('bedrooms') || '';
  const selectedMinPrice = searchParams.get('minPrice') || '';
  const selectedMaxPrice = searchParams.get('maxPrice') || '';
  const isFurnished = searchParams.get('isFurnished') === 'true';
  const selectedSort = searchParams.get('sortBy') || 'newest';

  const activeFilterCount = [
    Boolean(selectedLocation),
    Boolean(selectedType),
    Boolean(selectedBedrooms),
    Boolean(selectedMinPrice),
    Boolean(selectedMaxPrice),
    isFurnished,
  ].filter(Boolean).length;

  const updateParam = (key: string, value: string | boolean | null) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value === null || value === '' || value === false) {
      params.delete(key);
    } else {
      params.set(key, String(value));
    }
    params.delete('page');
    router.push(params.size ? `/rentals?${params.toString()}` : '/rentals');
  };

  const handleReset = () => {
    router.push('/rentals');
    if (onCloseMobileDrawer) onCloseMobileDrawer();
  };

  const propertyTypes = ['Apartment', 'Studio', 'Villa', 'Townhouse', 'Maisonette', 'Penthouse'];
  const locationOptions = Array.from(
    new Set([
      ...locations.map((location) => location.name),
      ...(selectedLocation ? [selectedLocation] : []),
      'Kilimani',
      'Westlands',
      'Kileleshwa',
      'Lavington',
      'Karen',
      'Riverside',
      'Ruaka',
      'Diani',
      'Naivasha',
    ])
  ).sort((a, b) => a.localeCompare(b));

  return (
    <div className="bg-white rounded-[2rem] border border-slate-200/80 p-5 sm:p-6 shadow-sm space-y-5">
      {/* Mobile Toggle Bar */}
      <div className="lg:hidden">
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="w-full flex items-center justify-between p-3.5 rounded-full bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-900 font-bold text-xs transition-colors"
        >
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="w-4 h-4 text-emerald-600" />
            <span>Filter rentals</span>
            {activeFilterCount > 0 && (
              <span className="w-5 h-5 rounded-full bg-brand-darkest text-white text-[10px] font-black flex items-center justify-center">
                {activeFilterCount}
              </span>
            )}
          </div>
          <div className="flex items-center gap-2 text-slate-500">
            <span className="text-[11px] font-medium">{mobileOpen ? 'Hide' : 'Show'}</span>
            <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${mobileOpen ? 'rotate-180' : ''}`} />
          </div>
        </button>
      </div>

      {/* Desktop Header */}
      <div className="hidden lg:flex items-center justify-between pb-4 border-b border-slate-100">
        <div className="flex items-center gap-2 font-black text-slate-900 text-sm">
          <SlidersHorizontal className="w-4 h-4 text-emerald-600" />
          <span>Filters</span>
          {activeFilterCount > 0 && (
            <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-bold border border-emerald-200">
              {activeFilterCount} active
            </span>
          )}
        </div>
        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-slate-900 transition-colors"
        >
          <RotateCcw className="w-3 h-3" />
          <span>Reset</span>
        </button>
      </div>

      {/* Filter Fields */}
      <div className={`${mobileOpen ? 'block' : 'hidden lg:block'} space-y-5`}>
        {/* Location */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">
            Location / Neighborhood
          </label>
          <select
            value={selectedLocation}
            onChange={(e) => updateParam('location', e.target.value)}
            aria-label="Location or Suburb"
            className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-2xl text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-brand-navy"
          >
            <option value="">All locations in Kenya</option>
            {locationOptions.map((location) => (
              <option key={location} value={location}>
                {location}
              </option>
            ))}
          </select>
        </div>

        {/* Property Type */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">
            Property Type
          </label>
          <select
            value={selectedType}
            onChange={(e) => updateParam('type', e.target.value)}
            aria-label="Property Type"
            className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-2xl text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-brand-navy"
          >
            <option value="">All Property Types</option>
            {propertyTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        {/* Bedrooms Pill Grid */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">
            Bedrooms
          </label>
          <div className="grid grid-cols-4 gap-1.5">
            {['', '1', '2', '3'].map((bed) => {
              const isSelected = selectedBedrooms === bed;
              const label = bed === '' ? 'Any' : bed === '3' ? '3+' : `${bed}`;
              return (
                <button
                  key={bed}
                  type="button"
                  onClick={() => updateParam('bedrooms', bed === '' ? null : bed)}
                  className={`py-2 text-xs font-bold rounded-full border transition-all ${
                    isSelected
                      ? 'bg-brand-darkest border-brand-darkest text-white shadow-sm'
                      : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Price Range */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">
            Monthly rent (KES)
          </label>
          <div className="grid grid-cols-2 gap-2">
            <select
              value={selectedMinPrice}
              onChange={(e) => updateParam('minPrice', e.target.value)}
              aria-label="Minimum Price (KES)"
              className="w-full px-2.5 py-2.5 bg-slate-50 border border-slate-200 rounded-2xl text-xs font-medium text-slate-800 focus:ring-2 focus:ring-brand-navy"
            >
              <option value="">Min</option>
              <option value="40000">KES 40K</option>
              <option value="80000">KES 80K</option>
              <option value="150000">KES 150K</option>
              <option value="300000">KES 300K</option>
            </select>
            <select
              value={selectedMaxPrice}
              onChange={(e) => updateParam('maxPrice', e.target.value)}
              aria-label="Maximum Price (KES)"
              className="w-full px-2.5 py-2.5 bg-slate-50 border border-slate-200 rounded-2xl text-xs font-medium text-slate-800 focus:ring-2 focus:ring-brand-navy"
            >
              <option value="">Max</option>
              <option value="100000">KES 100K</option>
              <option value="200000">KES 200K</option>
              <option value="500000">KES 500K</option>
              <option value="350000">KES 350K</option>
            </select>
          </div>
        </div>

        {/* Furnishing preference */}
        <div className="space-y-2 pt-2 border-t border-slate-100">
          <label className="flex items-center gap-2.5 p-2.5 rounded-2xl hover:bg-slate-50 transition-colors cursor-pointer">
            <input
              type="checkbox"
              checked={isFurnished}
              onChange={(e) => updateParam('isFurnished', e.target.checked)}
              className="w-4 h-4 rounded text-emerald-600 focus:ring-emerald-500 border-slate-300"
            />
            <span className="text-xs font-semibold text-slate-800">
              Fully Furnished Only
            </span>
          </label>
        </div>

        {/* Sort By */}
        <div className="pt-2 border-t border-slate-100">
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">
            Sort Results
          </label>
          <select
            value={selectedSort}
            onChange={(e) => updateParam('sortBy', e.target.value)}
            aria-label="Sort Results"
            className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-2xl text-xs font-semibold text-slate-800 focus:ring-2 focus:ring-brand-navy"
          >
            <option value="newest">Newest First</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
          </select>
        </div>

        {isMobileDrawer && (
          <button
            type="button"
            onClick={onCloseMobileDrawer}
            className="w-full py-3 rounded-full bg-brand-darkest text-white font-bold text-xs"
          >
            Apply Filters
          </button>
        )}
      </div>
    </div>
  );
}
