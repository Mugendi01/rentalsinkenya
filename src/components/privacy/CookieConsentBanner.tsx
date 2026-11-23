'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { ShieldCheck, ChevronRight, Check, X, SlidersHorizontal } from 'lucide-react';
import {
  OPEN_COOKIE_SETTINGS_EVENT,
  readConsent,
  writeConsent,
} from '@/lib/cookie-consent';

export default function CookieConsentBanner() {
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);
  const [customizing, setCustomizing] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [marketing, setMarketing] = useState(false);

  useEffect(() => {
    setMounted(true);
    const existing = readConsent();
    if (!existing) {
      // Delay slightly for smooth page entrance without flash
      const timer = setTimeout(() => setVisible(true), 800);
      return () => clearTimeout(timer);
    }
  }, []);

  useEffect(() => {
    const handleOpen = () => {
      const current = readConsent();
      setAnalytics(current?.analytics ?? false);
      setMarketing(current?.marketing ?? false);
      setCustomizing(true);
      setVisible(true);
    };

    window.addEventListener(OPEN_COOKIE_SETTINGS_EVENT, handleOpen);
    return () => window.removeEventListener(OPEN_COOKIE_SETTINGS_EVENT, handleOpen);
  }, []);

  if (!mounted || !visible) return null;

  const handleSave = (choice: { analytics: boolean; marketing: boolean }) => {
    writeConsent(choice);
    setVisible(false);
    setCustomizing(false);
  };

  return (
    <aside
      role="dialog"
      aria-live="polite"
      aria-label="Privacy and Cookie Preferences"
      className="fixed bottom-4 right-4 z-[999] max-w-lg w-[calc(100%-2rem)] sm:w-full animate-in fade-in slide-in-from-bottom-5 duration-300"
    >
      <div className="bg-white/95 backdrop-blur-md border border-slate-200/90 shadow-2xl rounded-2xl p-5 text-slate-800">
        <div className="flex items-start gap-3">
          <div className="p-2 rounded-xl bg-brand-navy/10 text-brand-navy shrink-0 mt-0.5">
            <ShieldCheck className="w-5 h-5 text-emerald-600" />
          </div>
          <div className="space-y-1">
            <h3 className="text-sm font-bold text-slate-950 flex items-center gap-1.5">
              Cookie & Privacy Choices
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              We use strictly necessary cookies to keep you signed in and maintain security. With your consent, we also use privacy-first analytics to understand property searches in Kenya. Read our{' '}
              <Link href="/cookies" className="text-emerald-700 font-semibold hover:underline">
                Cookie Policy
              </Link>{' '}
              and{' '}
              <Link href="/privacy" className="text-emerald-700 font-semibold hover:underline">
                Privacy Policy
              </Link>.
            </p>
          </div>
        </div>

        {customizing && (
          <div className="mt-4 pt-3 border-t border-slate-100 space-y-2.5 text-xs">
            <div className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 border border-slate-100">
              <div>
                <span className="font-bold text-slate-900 block">Strictly Necessary</span>
                <span className="text-[11px] text-slate-500">Sign-in session, security & consent choice</span>
              </div>
              <span className="text-[10px] uppercase font-bold text-slate-400 bg-slate-200/60 px-2 py-0.5 rounded">
                Always On
              </span>
            </div>

            <label className="flex items-center justify-between p-2.5 rounded-xl bg-white border border-slate-200 hover:border-slate-300 cursor-pointer transition-colors">
              <div>
                <span className="font-bold text-slate-900 block">Performance & Analytics</span>
                <span className="text-[11px] text-slate-500">Aggregated usage statistics to improve search</span>
              </div>
              <input
                type="checkbox"
                checked={analytics}
                onChange={(e) => setAnalytics(e.target.checked)}
                className="w-4 h-4 rounded text-brand-navy focus:ring-brand-navy"
              />
            </label>

            <label className="flex items-center justify-between p-2.5 rounded-xl bg-white border border-slate-200 hover:border-slate-300 cursor-pointer transition-colors">
              <div>
                <span className="font-bold text-slate-900 block">Marketing & Preferences</span>
                <span className="text-[11px] text-slate-500">Campaign measurement and personalized listings</span>
              </div>
              <input
                type="checkbox"
                checked={marketing}
                onChange={(e) => setMarketing(e.target.checked)}
                className="w-4 h-4 rounded text-brand-navy focus:ring-brand-navy"
              />
            </label>
          </div>
        )}

        <div className="mt-4 pt-2 flex flex-wrap items-center justify-between gap-2">
          {!customizing ? (
            <button
              type="button"
              onClick={() => setCustomizing(true)}
              className="text-xs font-semibold text-slate-500 hover:text-slate-800 transition-colors inline-flex items-center gap-1"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              Customize
            </button>
          ) : (
            <button
              type="button"
              onClick={() => handleSave({ analytics, marketing })}
              className="text-xs font-bold text-emerald-700 hover:text-emerald-800 py-1.5 px-3 rounded-lg bg-emerald-50 border border-emerald-200"
            >
              Save Choices
            </button>
          )}

          <div className="flex items-center gap-2 ml-auto">
            <button
              type="button"
              onClick={() => handleSave({ analytics: false, marketing: false })}
              className="px-3.5 py-1.5 rounded-xl text-xs font-bold text-slate-700 hover:bg-slate-100 border border-slate-200 transition-colors"
            >
              Reject Optional
            </button>
            <button
              type="button"
              onClick={() => handleSave({ analytics: true, marketing: true })}
              className="px-4 py-1.5 rounded-xl text-xs font-bold bg-brand-navy hover:bg-brand-darkest text-white shadow-sm transition-all"
            >
              Accept All
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
}
