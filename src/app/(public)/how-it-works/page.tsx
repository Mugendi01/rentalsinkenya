import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import {
  Compass,
  FileSearch,
  Calendar,
  KeyRound,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  MessageCircle,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'How It Works | Renting & Buying Airbnb Property in Kenya | Rentals.ke',
  description:
    'Step-by-step roadmap for local and diaspora seekers renting residential homes or purchasing turnkey Airbnb setups in Kenya.',
};

export default function HowItWorksPage() {
  const steps = [
    {
      num: '01',
      title: 'Explore & Shortlist Properties',
      desc: 'Browse our curated collection of verified rental apartments, residential houses, and turnkey Airbnb setups in prime hubs like Kilimani, Westlands, Kileleshwa, and Karen. Filter by rent, location, and bedroom count.',
      icon: Compass,
    },
    {
      num: '02',
      title: 'Review Terms & Inventory Details',
      desc: 'Analyze transparent monthly rent, security deposits, building service charges, and furnished setup inventory lists. Clear terms with zero hidden fees.',
      icon: FileSearch,
    },
    {
      num: '03',
      title: 'Schedule a Private Site Inspection',
      desc: 'Book an in-person viewing to inspect finishing quality, building amenities (pool, gym, backup power, borehole), and security. For diaspora clients, we arrange live video walkthroughs.',
      icon: Calendar,
    },
    {
      num: '04',
      title: 'Sign Lease or Complete Takeover Transfer',
      desc: 'Finalize your tenancy lease agreement directly with the landlord or complete the business takeover transfer with legal transparency and inventory handover.',
      icon: KeyRound,
    },
  ];

  return (
    <div className="bg-[#F8F9FA] min-h-screen py-10 sm:py-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-16">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-slate-200 text-slate-800 text-xs font-bold shadow-sm">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
            <span>Clear & Transparent Guidance</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight px-2">
            How Rentals Kenya Works
          </h1>
          <p className="text-slate-600 text-xs sm:text-sm md:text-base leading-relaxed px-2 max-w-2xl mx-auto">
            A structured, secure, and transparent roadmap designed for tenants seeking quality rental homes and entrepreneurs acquiring turnkey Airbnb businesses.
          </p>
        </div>

        {/* 4 Steps Timeline */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.num}
                className="bg-white p-8 rounded-[2.5rem] border border-slate-200/80 shadow-sm space-y-4 relative overflow-hidden group hover:border-slate-300 transition-all"
              >
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-2xl bg-brand-darkest text-emerald-400 flex items-center justify-center">
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="text-3xl font-black text-slate-200 group-hover:text-emerald-200 transition-colors">
                    {step.num}
                  </span>
                </div>

                <h3 className="text-xl font-black text-slate-900">{step.title}</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            );
          })}
        </div>

        {/* Diaspora Investor Support Section */}
        <div className="bg-brand-darkest rounded-[2.5rem] text-white p-8 sm:p-12 border border-white/10 shadow-xl space-y-6">
          <div className="max-w-2xl space-y-2">
            <span className="inline-block px-3 py-1 rounded-full bg-white/10 text-emerald-400 text-xs font-bold">
              For Kenyans Abroad
            </span>
            <h2 className="text-2xl sm:text-4xl font-black tracking-tight leading-tight">
              Looking from the Diaspora? We Make It Safe & Seamless.
            </h2>
            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
              We provide dedicated virtual walkthroughs, lease verification, and legal documentation support so you can secure a rental or acquire an Airbnb setup with complete peace of mind.
            </p>
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <a
              href="https://wa.me/254100382352?text=Hello%20Rentals%20Kenya%2C%20I%20am%20in%20the%20diaspora%20and%20interested%20in%20renting%20or%20acquiring%20a%20property%20in%20Kenya."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs sm:text-sm shadow transition-all hover:scale-105"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Diaspora Consultation via WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
