import React from 'react';
import Link from 'next/link';
import CookieSettingsButton from '@/components/privacy/CookieSettingsButton';
import BrandLogo from '../ui/BrandLogo';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Instagram,
  ArrowRight,
  ShieldCheck,
  Building,
  MessageCircle,
} from 'lucide-react';
import { SiteSettingsMap } from '@/lib/settings';

interface FooterProps {
  settings?: SiteSettingsMap;
}

export default function Footer({ settings }: FooterProps) {
  const phone = settings?.phone_number || '+254100382352';
  const email = settings?.email || 'invest@rentals.ke';
  const address = settings?.office_address || 'The Oval, 4th Floor, Ring Road Parklands, Westlands, Nairobi, Kenya';
  const hours = settings?.business_hours || 'Mon - Sat: 8:00 AM - 6:00 PM EAT';
  const instagramUrl = settings?.instagram_url || 'https://instagram.com/rentals.kenya';

  return (
    <footer className="bg-brand-darkest text-slate-300 border-t border-white/10">
      {/* Top Banner / Call to Action Strip with Pill Elements */}
      <div className="bg-brand-navy border-b border-white/10 py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div>
            <span className="inline-block px-3 py-1 rounded-full bg-white/10 text-emerald-400 text-xs font-bold mb-2">
              Leasing & Takeover Desk
            </span>
            <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight">
              Looking for a rental home or an Airbnb business in Kenya?
            </h3>
            <p className="text-slate-400 text-xs sm:text-sm mt-1 max-w-xl">
              Connect with our leasing and property specialists today for verified rental apartments, houses, and turnkey Airbnb business takeover opportunities.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto">
            <Link
              href="/rentals"
              className="w-full sm:w-auto text-center px-6 py-3 rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs sm:text-sm transition-all shadow-lg hover:scale-105"
            >
              Browse Rentals
            </Link>
            <Link
              href="/airbnbs"
              className="w-full sm:w-auto text-center px-6 py-3 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/20 font-semibold text-xs sm:text-sm transition-all"
            >
              Airbnb Takeovers
            </Link>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Column 1: Brand & Bio */}
          <div className="lg:col-span-2 space-y-4">
            <BrandLogo variant="light" size="lg" />
            <p className="text-slate-400 text-xs sm:text-sm leading-relaxed pr-6">
              Rentals Kenya (Rentals.ke) is Kenya’s dedicated marketplace for residential rental apartments and houses, as well as turnkey Airbnb business takeovers and furnished setups for sale. Connecting tenants and investors with verified properties across Nairobi and top destinations.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a
                href={instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 flex items-center justify-center rounded-full bg-white/10 border border-white/15 text-pink-400 hover:bg-white/20 transition-colors"
                aria-label="Rentals Kenya Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <span className="text-xs text-slate-400 font-medium">
                Follow @rentals.kenya for daily listing drops
              </span>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="text-white text-xs font-bold tracking-widest uppercase mb-4">
              Explore
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              <li>
                <Link href="/rentals" className="text-emerald-400 hover:text-emerald-300 font-medium transition-colors">
                  Rentals
                </Link>
              </li>
              <li>
                <Link href="/airbnbs" className="text-slate-400 hover:text-white transition-colors">
                  Airbnbs
                </Link>
              </li>
              <li>
                <Link href="/locations" className="text-slate-400 hover:text-white transition-colors">
                  Strategic Locations
                </Link>
              </li>
              <li>
                <Link href="/calculator" className="text-slate-400 hover:text-white transition-colors">
                  Calc
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-slate-400 hover:text-white transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Prime Locations */}
          <div>
            <h4 className="text-white text-xs font-bold tracking-widest uppercase mb-4">
              Prime Locations
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              <li>
                <Link href="/rentals?location=Kilimani" className="text-slate-400 hover:text-white transition-colors">
                  Kilimani, Nairobi
                </Link>
              </li>
              <li>
                <Link href="/rentals?location=Westlands" className="text-slate-400 hover:text-white transition-colors">
                  Westlands, Nairobi
                </Link>
              </li>
              <li>
                <Link href="/rentals?location=Kileleshwa" className="text-slate-400 hover:text-white transition-colors">
                  Kileleshwa, Nairobi
                </Link>
              </li>
              <li>
                <Link href="/rentals?location=Lavington" className="text-slate-400 hover:text-white transition-colors">
                  Lavington, Nairobi
                </Link>
              </li>
              <li>
                <Link href="/rentals?location=Karen" className="text-slate-400 hover:text-white transition-colors">
                  Karen, Nairobi
                </Link>
              </li>
              <li>
                <Link href="/rentals?location=Diani" className="text-slate-400 hover:text-white transition-colors">
                  Diani Beach, Coast
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact & Office */}
          <div>
            <h4 className="text-white text-xs font-bold tracking-widest uppercase mb-4">
              Contact & Office
            </h4>
            <div className="space-y-3 text-xs sm:text-sm text-slate-400">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                <span>{address}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <a href={`tel:${phone}`} className="hover:text-white transition-colors">
                  {phone}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <a href={`mailto:${email}`} className="hover:text-white transition-colors">
                  {email}
                </a>
              </div>
              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                <span>{hours}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Investment Disclaimer Box */}
        <div className="mt-12 p-5 rounded-[2rem] bg-brand-navy border border-white/10 text-xs text-slate-400 leading-relaxed">
          <div className="flex items-center gap-2 text-white font-bold mb-1">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Investment Disclaimer & Financial Transparency</span>
          </div>
          <p>
            All financial forecasts, estimated Airbnb nightly rates, projected monthly and annual rental yields, and occupancy figures displayed on Rentals Kenya (Rentals.ke) are estimates compiled from historical market averages and standard operating benchmarks. They are provided solely for indicative evaluation purposes and do not represent guaranteed cash flow, capital appreciation, or fixed income returns. Real estate values and short-term rental demand may fluctuate. Potential investors must perform independent financial, legal, and site due diligence before concluding any purchase agreement.
          </p>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-4">
          <p>© {new Date().getFullYear()} Rentals Kenya (Rentals.ke). All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <Link href="/about" className="hover:text-white transition-colors">
              About Us
            </Link>
            <Link href="/privacy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white transition-colors">
              Terms & Conditions
            </Link>
            <Link href="/cookies" className="hover:text-white transition-colors">
              Cookie Policy
            </Link>
            <CookieSettingsButton className="hover:text-white transition-colors" />
            <Link href="/faq" className="hover:text-white transition-colors">
              FAQ
            </Link>
            <Link href="/admin/login" className="hover:text-sky-400 text-slate-400 transition-colors font-medium">
              Admin Portal
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
