'use client';

import React, { Suspense, useEffect } from 'react';
import Script from 'next/script';
import { usePathname, useSearchParams } from 'next/navigation';
import { CONSENT_CHANGED_EVENT, CookieConsent } from '@/lib/cookie-consent';

declare global {
  interface Window {
    dataLayer: any[];
    gtag?: (...args: any[]) => void;
  }
}

interface GoogleAnalyticsProps {
  gaId?: string;
}

function GoogleAnalyticsInner({ gaId }: GoogleAnalyticsProps) {
  const measurementId = gaId || process.env.NEXT_PUBLIC_GA_ID;
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // Listen for cookie consent updates from the user banner
  useEffect(() => {
    if (!measurementId || typeof window === 'undefined') return;

    const handleConsentChange = (event: Event) => {
      const customEvent = event as CustomEvent<CookieConsent>;
      const consent = customEvent.detail;
      if (typeof window.gtag === 'function') {
        window.gtag('consent', 'update', {
          analytics_storage: consent?.analytics ? 'granted' : 'denied',
          ad_storage: consent?.marketing ? 'granted' : 'denied',
          ad_user_data: consent?.marketing ? 'granted' : 'denied',
          ad_personalization: consent?.marketing ? 'granted' : 'denied',
        });
      }
    };

    window.addEventListener(CONSENT_CHANGED_EVENT, handleConsentChange);
    return () => window.removeEventListener(CONSENT_CHANGED_EVENT, handleConsentChange);
  }, [measurementId]);

  // Track page views on route change without duplicate tracking
  useEffect(() => {
    if (!measurementId || typeof window === 'undefined' || typeof window.gtag !== 'function') return;

    const url = pathname + (searchParams?.toString() ? `?${searchParams.toString()}` : '');
    window.gtag('config', measurementId, {
      page_path: url,
    });
  }, [pathname, searchParams, measurementId]);

  if (!measurementId) {
    return null;
  }

  return (
    <>
      {/* 1. Google Consent Mode v2 Default Configuration (runs synchronously before tag loads) */}
      <Script
        id="google-consent-mode-init"
        strategy="beforeInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            window.gtag = gtag;

            // Check if user already made a consent choice
            var storedConsent = null;
            try {
              var match = document.cookie.match(/(^|;\\s*)rk_cookie_consent=([^;]+)/);
              if (match) {
                storedConsent = JSON.parse(decodeURIComponent(match[2]));
              }
            } catch (e) {}

            var hasAnalytics = storedConsent && storedConsent.analytics === true;
            var hasMarketing = storedConsent && storedConsent.marketing === true;

            gtag('consent', 'default', {
              'analytics_storage': hasAnalytics ? 'granted' : 'denied',
              'ad_storage': hasMarketing ? 'granted' : 'denied',
              'ad_user_data': hasMarketing ? 'granted' : 'denied',
              'ad_personalization': hasMarketing ? 'granted' : 'denied',
              'wait_for_update': 500
            });

            gtag('js', new Date());
            gtag('config', '${measurementId}', {
              send_page_view: false
            });
          `,
        }}
      />

      {/* 2. Load Google Tag Manager / GA4 library */}
      <Script
        id="google-tag-manager"
        strategy="afterInteractive"
        src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`}
      />
    </>
  );
}

export default function GoogleAnalytics(props: GoogleAnalyticsProps) {
  return (
    <Suspense fallback={null}>
      <GoogleAnalyticsInner {...props} />
    </Suspense>
  );
}
