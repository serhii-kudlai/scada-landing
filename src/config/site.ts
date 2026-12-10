/**
 * Site operator details shown on the Privacy Policy and Terms of Use pages.
 * Fill these in before publishing: the GDPR requires the data controller's
 * identity and a contact address. Empty values are shown as "[…]" and the
 * build prints a warning.
 */
export const operator = {
  /** Legal name of the person or company that runs the site (e.g. "FOP Ivan Petrenko" or "OBJECTSCADA LLC"). */
  name: '',
  /** Registered address. */
  address: '',
  /** Email for privacy requests. */
  email: '',
  /** Law that governs the Terms of Use (e.g. "the laws of Ukraine"). */
  governingLaw: '',
};

export const legalUpdated = '2026-12-10';

const missing = Object.entries(operator).filter(([, v]) => !v).map(([k]) => k);
if (missing.length) {
  console.warn(`[site] Fill in src/config/site.ts → operator: ${missing.join(', ')} (shown on the legal pages).`);
}
