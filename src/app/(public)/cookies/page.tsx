import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import CookieSettingsButton from '@/components/privacy/CookieSettingsButton';

export const metadata: Metadata = {
  title: 'Cookie Policy | Rentals Kenya (Rentals.ke)',
  description: 'Detailed disclosure of cookies used on Rentals Kenya, their duration, purposes, and how to manage your privacy choices.',
  alternates: {
    canonical: '/cookies',
  },
};

const COOKIES = [
  {
    name: 'rentals_user_token',
    category: 'Strictly necessary',
    purpose: 'Keeps you signed in to your Rentals Kenya account after you log in.',
    duration: '7 days, or until logout',
    provider: 'Rentals Kenya (first party)',
  },
  {
    name: 'rentals_admin_token',
    category: 'Strictly necessary',
    purpose: 'Keeps authorised staff signed in to the admin portal securely.',
    duration: '7 days, or until logout',
    provider: 'Rentals Kenya (first party)',
  },
  {
    name: 'rk_cookie_consent',
    category: 'Strictly necessary',
    purpose: 'Stores your cookie and privacy choices so you are not prompted repeatedly on every visit.',
    duration: '180 days',
    provider: 'Rentals Kenya (first party)',
  },
  {
    name: '_ga',
    category: 'Analytics (optional)',
    purpose: 'Google Analytics identifier used to distinguish anonymous visitors and calculate visitor statistics.',
    duration: '2 years (only if analytics consent is granted)',
    provider: 'Google LLC (third party)',
  },
  {
    name: '_ga_*',
    category: 'Analytics (optional)',
    purpose: 'Maintains session state and counts page visits anonymously.',
    duration: '2 years (only if analytics consent is granted)',
    provider: 'Google LLC (third party)',
  },
];

export default function CookiePolicyPage() {
  return (
    <div className="bg-slate-50 min-h-screen py-12 sm:py-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 bg-white p-8 sm:p-12 rounded-3xl border border-slate-200 shadow-sm space-y-6 text-slate-700 text-xs sm:text-sm leading-relaxed">
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 border-b pb-4">Cookie Policy</h1>
        <p className="text-slate-500 text-xs">Last updated: November 2026</p>

        <h2 className="text-base font-bold text-slate-900 pt-2">1. What cookies are</h2>
        <p>
          Cookies are small text files that a website stores in your browser. This policy explains the cookies used on
          Rentals Kenya (Rentals.ke), their purposes, and how you can manage your preferences. It should be read together with our{' '}
          <Link href="/privacy" className="text-emerald-700 underline font-semibold">Privacy Policy</Link>.
        </p>

        <h2 className="text-base font-bold text-slate-900 pt-2">2. Legal basis & Kenya Data Protection Act 2019</h2>
        <p>
          In accordance with the Kenya Data Protection Act, 2019 (ODPC guidance):
        </p>
        <ul className="list-disc pl-5 space-y-1">
          <li>
            <strong>Strictly necessary cookies:</strong> Deployed under the lawful basis of legitimate interest and contractual necessity to provide core functionality (such as secure user login, tenancy inquiries, and recording your privacy preferences). These cannot be disabled.
          </li>
          <li>
            <strong>Analytics & Performance cookies (optional):</strong> Used to measure aggregated site usage and search volume patterns (such as popular Nairobi rental neighbourhoods). We operate Google Consent Mode v2, meaning analytics cookies and storage are denied by default unless you explicitly grant consent.
          </li>
          <li>
            <strong>Marketing & Personalization cookies (optional):</strong> Used to measure advertising campaigns. We do not use third-party marketing trackers without your express prior consent.
          </li>
        </ul>

        <h2 className="text-base font-bold text-slate-900 pt-2">3. Cookies we use</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border border-slate-200">
            <thead className="bg-slate-50 text-slate-900">
              <tr>
                <th className="p-2.5 border-b">Name</th>
                <th className="p-2.5 border-b">Category</th>
                <th className="p-2.5 border-b">Purpose</th>
                <th className="p-2.5 border-b">Duration</th>
                <th className="p-2.5 border-b">Provider</th>
              </tr>
            </thead>
            <tbody>
              {COOKIES.map((c) => (
                <tr key={c.name} className="border-b last:border-b-0 hover:bg-slate-50/50">
                  <td className="p-2.5 font-mono text-[11px] text-slate-900 font-semibold">{c.name}</td>
                  <td className="p-2.5">{c.category}</td>
                  <td className="p-2.5">{c.purpose}</td>
                  <td className="p-2.5">{c.duration}</td>
                  <td className="p-2.5">{c.provider}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h2 className="text-base font-bold text-slate-900 pt-2">4. How to manage your cookie choices</h2>
        <p>
          You can change or review your cookie choices at any time without leaving this site:
        </p>
        <div className="pt-2">
          <CookieSettingsButton className="inline-flex items-center px-4 py-2 rounded-xl bg-slate-900 text-white font-bold text-xs hover:bg-slate-800 transition-colors" />
        </div>
        <p className="text-slate-500 text-xs">
          You can also control cookies through your browser settings, including blocking all cookies or clearing previously saved cookies. Note that disabling strictly necessary cookies will prevent you from logging in to your Rentals Kenya dashboard or admin portal.
        </p>

        <h2 className="text-base font-bold text-slate-900 pt-2">5. Contact our Data Protection Officer</h2>
        <p>
          If you have questions regarding this Cookie Policy or our data protection practices, please contact our team at{' '}
          <a href="mailto:invest@rentals.ke" className="text-emerald-700 underline font-semibold">
            invest@rentals.ke
          </a>{' '}
          or visit our office at The Oval, 4th Floor, Ring Road Parklands, Westlands, Nairobi.
        </p>
      </div>
    </div>
  );
}
