'use client';

import { useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowRight, BedDouble, MapPin, Search } from 'lucide-react';

export default function HeroSearch() {
  const router = useRouter();
  const [location, setLocation] = useState('');
  const [type, setType] = useState('');
  const [bedrooms, setBedrooms] = useState('');
  const [maxPrice, setMaxPrice] = useState('');

  const handleSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const params = new URLSearchParams();

    if (location.trim()) params.set('location', location.trim());
    if (type) params.set('type', type);
    if (bedrooms) params.set('bedrooms', bedrooms);
    if (maxPrice) params.set('maxPrice', maxPrice);

    const query = params.toString();
    router.push(query ? `/rentals?${query}` : '/rentals');
  };

  return (
    <form
      onSubmit={handleSearch}
      className="grid grid-cols-2 gap-3 rounded-2xl bg-white p-3 shadow-[0_8px_24px_rgba(11,25,44,0.12)] sm:p-4 lg:grid-cols-[1.25fr_1fr_1fr_0.85fr_auto]"
      aria-label="Search rental properties"
    >
      <label className="flex min-w-0 items-center gap-3 rounded-xl border border-slate-200 px-3.5 py-2.5 focus-within:border-brand-navy">
        <MapPin className="h-4 w-4 shrink-0 text-brand-navy" aria-hidden="true" />
        <span className="min-w-0 flex-1">
          <span className="block text-xs font-semibold text-slate-600">Location</span>
          <input
            type="search"
            value={location}
            onChange={(event) => setLocation(event.target.value)}
            placeholder="Town or area"
            className="w-full bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-500"
          />
        </span>
      </label>

      <label className="flex min-w-0 flex-col justify-center rounded-xl border border-slate-200 px-3.5 py-2.5 focus-within:border-brand-navy">
        <span className="text-xs font-semibold text-slate-600">Property type</span>
        <select
          value={type}
          onChange={(event) => setType(event.target.value)}
          className="w-full bg-transparent text-sm text-slate-900 outline-none"
        >
          <option value="">Any type</option>
          <option value="Apartment">Apartment</option>
          <option value="Studio">Studio</option>
          <option value="Villa">House or villa</option>
          <option value="Townhouse">Townhouse</option>
          <option value="Maisonette">Maisonette</option>
          <option value="Penthouse">Penthouse</option>
        </select>
      </label>

      <label className="flex min-w-0 flex-col justify-center rounded-xl border border-slate-200 px-3.5 py-2.5 focus-within:border-brand-navy">
        <span className="text-xs font-semibold text-slate-600">Monthly budget</span>
        <select
          value={maxPrice}
          onChange={(event) => setMaxPrice(event.target.value)}
          className="w-full bg-transparent text-sm text-slate-900 outline-none"
        >
          <option value="">Any budget</option>
          <option value="40000">Up to KES 40,000</option>
          <option value="75000">Up to KES 75,000</option>
          <option value="120000">Up to KES 120,000</option>
          <option value="200000">Up to KES 200,000</option>
          <option value="350000">Up to KES 350,000</option>
        </select>
      </label>

      <label className="flex min-w-0 items-center gap-3 rounded-xl border border-slate-200 px-3.5 py-2.5 focus-within:border-brand-navy">
        <BedDouble className="h-4 w-4 shrink-0 text-brand-navy" aria-hidden="true" />
        <span className="min-w-0 flex-1">
          <span className="block text-xs font-semibold text-slate-600">Bedrooms</span>
          <select
            value={bedrooms}
            onChange={(event) => setBedrooms(event.target.value)}
            className="w-full bg-transparent text-sm text-slate-900 outline-none"
          >
            <option value="">Any</option>
            <option value="1">1 bedroom</option>
            <option value="2">2 bedrooms</option>
            <option value="3">3 bedrooms</option>
            <option value="4">4+ bedrooms</option>
          </select>
        </span>
      </label>

      <button
        type="submit"
        className="col-span-2 inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-brand-navy px-5 text-sm font-bold text-white transition-colors hover:bg-brand-darkest focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-navy lg:col-span-1"
      >
        <Search className="h-4 w-4" aria-hidden="true" />
        <span>Search Rentals</span>
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </button>
    </form>
  );
}
