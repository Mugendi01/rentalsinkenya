import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import {
  TrendingUp,
  ShieldCheck,
  Building,
  Globe2,
  Percent,
  CheckCircle2,
  ArrowRight,
  AlertCircle,
  FileCheck,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Why Invest in Kenyan Real Estate & Airbnb Properties | Rentals.ke',
  description:
    'Discover the economic drivers, legal protections, and short-term rental dynamics fueling real estate investment returns across Kenya.',
};

export default function WhyInvestPage() {
  return (
    <div className="bg-[#F8F9FA] min-h-screen py-10 sm:py-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-16">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-slate-200 text-slate-800 text-xs font-bold shadow-sm">
            <TrendingUp className="w-3.5 h-3.5 text-emerald-600" />
            <span>Investment Thesis</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight px-2">
            Why Invest in Kenyan Airbnb & Rental Properties?
          </h1>
          <p className="text-slate-600 text-xs sm:text-sm md:text-base leading-relaxed px-2 max-w-2xl mx-auto">
            Kenya remains East and Central Africa’s primary financial, diplomatic, and commercial hub. Here is an objective analysis of why short-term and rental investment properties continue to attract smart local and diaspora capital.
          </p>
        </div>

        {/* 6 Key Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {/* Pillar 1 */}
          <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200/80 shadow-sm space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
              <Globe2 className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-black text-slate-900">
              1. East Africa’s Diplomatic & Business Epicentre
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Nairobi hosts the United Nations Headquarters in Africa (UNEP & UN-Habitat), hundreds of multinational regional offices (Google, Microsoft, Visa, GE), and major NGO regional hubs. Visiting delegates, tech contractors, and expatriate consultants create consistent, year-round demand for furnished, secure serviced apartments in Kilimani, Westlands, and Kileleshwa.
            </p>
          </div>

          {/* Pillar 2 */}
          <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200/80 shadow-sm space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
              <Percent className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-black text-slate-900">
              2. Enhanced Yield Potential: Airbnb vs Traditional
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Unfurnished long-term leases in Nairobi historically generate gross annual yields between 5% and 8%. In contrast, professionally managed Airbnb apartments targeting business travelers and vacationers achieve gross yields of 12% to 17%+, with revenue flowing in real time rather than waiting for annual lease renewals.
            </p>
          </div>

          {/* Pillar 3 */}
          <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200/80 shadow-sm space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
              <FileCheck className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-black text-slate-900">
              3. Sectional Properties Act 2020 Legal Security
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Kenya’s real estate legal framework underwent a landmark reform with the Sectional Properties Act 2020. Individual apartment buyers are issued independent, clean Sectional Title Deeds. This legal clarity eliminates ambiguity, secures your ownership at the Ministry of Lands, and simplifies mortgage financing and future resale.
            </p>
          </div>

          {/* Pillar 4 */}
          <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200/80 shadow-sm space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
              <Building className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-black text-slate-900">
              4. Infrastructure Corridors & Capital Appreciation
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Major infrastructure projects—including the Nairobi Expressway, Southern Bypass, and modern airport links—have compressed travel times. International business executives can transit from Jomo Kenyatta International Airport (JKIA) to Westlands or Kilimani in under 20 minutes, boosting localized property values and rental liquidity.
            </p>
          </div>
        </div>

        {/* CTA */}
        <div className="bg-white rounded-[2.5rem] p-8 sm:p-12 border border-slate-200/80 text-center space-y-4 shadow-sm">
          <h3 className="text-2xl sm:text-3xl font-black text-slate-900">
            Ready to explore verified property opportunities in Kenya?
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 max-w-lg mx-auto">
            Browse our verified residential rentals and turnkey Airbnb setups, or chat directly with an advisor today.
          </p>
          <div className="pt-2 flex flex-wrap justify-center gap-3">
            <Link
              href="/rentals"
              className="px-7 py-3.5 rounded-full bg-brand-darkest hover:bg-brand-navy text-white font-bold text-xs sm:text-sm shadow-md transition-all hover:scale-105"
            >
              Browse Rental Listings
            </Link>
            <Link
              href="/airbnbs"
              className="px-7 py-3.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs sm:text-sm transition-all"
            >
              Airbnb Takeovers
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
