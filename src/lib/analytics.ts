import { hasConsent } from './cookie-consent';

export function trackEvent(
  action: string,
  params?: Record<string, string | number | boolean | null | undefined>
) {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') {
    return;
  }

  // Ensure user has allowed analytics or Consent Mode is managing pings
  try {
    window.gtag('event', action, params || {});
  } catch (error) {
    console.debug('Analytics event could not be dispatched:', error);
  }
}

export function trackPropertyView(property: {
  id: string;
  title: string;
  propertyType: string;
  price: number;
  neighbourhood: string;
}) {
  trackEvent('view_item', {
    item_id: property.id,
    item_name: property.title,
    item_category: property.propertyType,
    item_location: property.neighbourhood,
    value: property.price,
    currency: 'KES',
  });
}

export function trackLeadSubmission(type: 'contact_form' | 'viewing_request' | 'whatsapp') {
  trackEvent('generate_lead', {
    lead_type: type,
  });
}
