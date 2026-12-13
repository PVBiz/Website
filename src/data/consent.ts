/**
 * Optional (non-essential) tracking tools, and the single switch for the cookie banner.
 *
 * Today the site sets no cookies at all: Cloudflare Web Analytics, which Cloudflare injects,
 * is cookieless and needs no consent. So both IDs are empty and no banner is shown, because
 * asking permission for nothing is what annoys visitors.
 *
 * Paste an ID below and rebuild: the banner, the "Cookie settings" link in the footer and the
 * rows on /cookies/ all appear on their own, and the tool loads only after a visitor says yes.
 */
export const TRACKING = {
  /** Google Analytics 4 measurement ID, e.g. "G-ABC123XYZ9". Category: analytics. */
  ga4Id: '',
  /** Meta (Facebook) Pixel ID, e.g. "123456789012345". Category: marketing. */
  metaPixelId: '',
};

/**
 * Bump when a new tool or purpose is added, so everyone who already chose is asked again
 * (consent covers only the purposes the visitor was told about).
 */
export const CONSENT_VERSION = 1;

/** A stored choice lasts this long before the visitor is asked again. */
export const CONSENT_MONTHS = 12;

export interface CookieRow {
  name: string;
  provider: string;
  purpose: string;
  lasts: string;
}

export interface ConsentCategory {
  id: 'analytics' | 'marketing';
  label: string;
  summary: string;
  cookies: CookieRow[];
}

/** Categories that have at least one tool configured. Empty means no banner. */
export function consentCategories(): ConsentCategory[] {
  const cats: ConsentCategory[] = [];
  if (TRACKING.ga4Id) {
    cats.push({
      id: 'analytics',
      label: 'Analytics',
      summary:
        'Google Analytics counts visits and shows which pages help people, so we can improve them.',
      cookies: [
        {
          name: '_ga, _ga_*',
          provider: 'Google Analytics',
          purpose: 'Tells one visit from another, to count visitors and pages',
          lasts: '2 years',
        },
      ],
    });
  }
  if (TRACKING.metaPixelId) {
    cats.push({
      id: 'marketing',
      label: 'Marketing',
      summary:
        'The Meta Pixel tells us whether our Facebook and Instagram ads bring people to the site.',
      cookies: [
        {
          name: '_fbp',
          provider: 'Meta',
          purpose: 'Measures and improves our ads on Facebook and Instagram',
          lasts: '3 months',
        },
      ],
    });
  }
  return cats;
}

export const consentEnabled = () => consentCategories().length > 0;
