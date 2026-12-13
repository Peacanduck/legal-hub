// Where the Parity site lives.
//
// In production the landing page has its own host, parity.pydigital.xyz,
// where every path serves parity.html (vercel.json). Everywhere else (the
// hub's own host, local dev, Vercel previews) it lives under /parity on the
// hub, and http://parity.localhost:5173 runs it the production way.
//
// The app's privacy policy and terms are not hosted here: the Parity API
// serves them, on its own host, and every link points there.

export const PARITY_ORIGIN = 'https://parity.pydigital.xyz';

/** The Parity API's host: the live asset list, and the privacy and terms pages. */
export const PARITY_APP_ORIGIN = 'https://parityapp.pydigital.xyz';

/** Served from the Parity host: the landing page is the root. */
export const ON_PARITY_HOST = window.location.hostname.startsWith('parity.');

export type ParityDoc = 'privacy' | 'terms';

/** Parity's own legal documents, on the API's host. */
export const PARITY_DOCS: Record<ParityDoc, string> = {
  privacy: `${PARITY_APP_ORIGIN}/privacy`,
  terms: `${PARITY_APP_ORIGIN}/terms`,
};

/** The Py Digital hub, from the Parity page. */
export const HUB_HREF = ON_PARITY_HOST ? 'https://www.pydigital.xyz/' : '/';
