import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { HelpCircle, CheckCircle2, ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Frequently Asked Questions | Rentals.ke',
  description:
    'Answers to essential real estate, rental tenancy, Airbnb management, and property questions in Kenya.',
};

export default function FaqPage() {
  const faqs = [
    {
      category: 'Rental Homes & Tenancy',
      items: [
        {
          q: 'How do I schedule an in-person or virtual property viewing?',
          a: 'Our leasing team conducts property walkthroughs Monday through Saturday. You can book an appointment via our website enquiry forms or message us directly on WhatsApp at +254100382352. For diaspora or out-of-town clients, we provide live interactive video tours.',
        },
        {
          q: 'What documents are required to secure a rental apartment in Kenya?',
          a: 'Typically, landlords require a copy of your National ID or Passport, KRA PIN certificate, proof of income or employment letter, and an initial security deposit (usually 1 to 2 months rent) along with the first month’s rent upon signing the tenancy lease agreement.',
        },
        {
          q: 'Are utility charges included in the monthly rent?',
          a: 'In most modern apartments in Kilimani, Westlands, and Kileleshwa, the monthly rent includes the service charge (which covers security, elevator maintenance, backup generator power, and common area cleaning). Water and electricity are metered separately.',
        },
      ],
    },
    {
      category: 'Airbnb Operations & Turnkey Takeovers',
      items: [
        {
          q: 'What is an "Airbnb-ready" or turnkey takeover property?',
          a: 'An Airbnb-ready takeover is a fully furnished and equipped residential setup (modern furniture, appliances, kitchen inventory, smart locks, linen) sold as an operating business package with confirmed landlord lease continuity.',
        },
        {
          q: 'Who manages the Airbnb if I live outside Nairobi or abroad?',
          a: 'You can appoint a professional host management agency. In Nairobi and coastal hubs, reputable managers handle guest check-in/out, cleaning, 24/7 guest communications, dynamic pricing, and maintenance, typically charging 15% to 20% of net booking revenues.',
        },
        {
          q: 'What are the realistic occupancy rates in Kilimani and Westlands?',
          a: 'For high-quality units with modern amenities (gym, pool, high-speed WiFi), historical average annual occupancy in Kilimani and Westlands ranges between 65% and 75%. Busy seasons (Nov–Jan, Jun–Aug) often exceed 80%.',
        },
      ],
    },
    {
      category: 'Legal, Safety & Financial Disclosures',
      items: [
        {
          q: 'Can diaspora Kenyans or foreigners legally lease and invest in Kenya?',
          a: 'Yes. Under Kenyan law, foreign nationals and Kenyan diaspora citizens have full legal rights to enter residential tenancy leases and acquire businesses. The process is conducted transparently with advocate verification.',
        },
        {
          q: 'Are the projected returns on Rentals Kenya guaranteed?',
          a: 'No. In accordance with ethical real estate disclosure standards, all figures presented on Rentals Kenya (Rentals.ke) are estimates and financial projections based on historical data. Actual performance may vary based on market conditions.',
        },
      ],
    },
  ];

  return (
    <div className="bg-[#F8F9FA] min-h-screen py-10 sm:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-slate-200 text-slate-800 text-xs font-bold shadow-sm">
            <HelpCircle className="w-3.5 h-3.5 text-emerald-600" />
            <span>Knowledge Base</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight">
            Frequently Asked Questions
          </h1>
          <p className="text-slate-600 text-xs sm:text-sm md:text-base max-w-xl mx-auto leading-relaxed">
            Everything you need to know about renting homes and acquiring Airbnb setups across Kenya.
          </p>
        </div>

        {/* Categories */}
        <div className="space-y-10">
          {faqs.map((cat, idx) => (
            <div key={idx} className="space-y-4">
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 border-b border-slate-200/80 pb-3">
                {cat.category}
              </h2>

              <div className="space-y-3">
                {cat.items.map((item, qIdx) => (
                  <div
                    key={qIdx}
                    className="bg-white rounded-[2rem] border border-slate-200/80 p-6 space-y-2 shadow-sm"
                  >
                    <h3 className="text-base sm:text-lg font-bold text-slate-900 flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-1" />
                      <span>{item.q}</span>
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed pl-6">
                      {item.a}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="bg-white rounded-[2.5rem] p-8 sm:p-10 border border-slate-200/80 text-center space-y-4 shadow-sm">
          <h3 className="text-2xl font-black text-slate-900">Still have questions?</h3>
          <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto">
            Our property and leasing specialists are available to answer your specific questions on +254100382352.
          </p>
          <div className="pt-2">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-brand-darkest hover:bg-brand-navy text-white font-bold text-xs sm:text-sm shadow-md transition-all hover:scale-105"
            >
              <span>Contact Us Today</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
