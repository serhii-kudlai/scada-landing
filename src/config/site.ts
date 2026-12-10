/**
 * Site operator details shown on the Impressum, Privacy Policy and Terms of Use pages.
 * Fill these in before publishing: the GDPR requires the data controller's
 * identity and contact, and the German Digital Services Act (§ 5 DDG) requires
 * an Impressum for commercial sites aimed at Germany.
 * Empty required values are shown as "[…]" and the build prints a warning;
 * empty optional values are simply not shown.
 */
export const operator = {
  /** Required. Legal name with legal form (e.g. "FOP Ivan Petrenko" or "OBJECTSCADA LLC"). */
  name: '',
  /** Required. Full postal address where documents can be served (street, postcode, city, country). */
  address: '',
  /** Required. Email for enquiries and privacy requests. */
  email: '',
  /** Optional. Phone number, e.g. "+380 44 000 00 00". */
  phone: '',
  /** Optional. Company representative (e.g. "Director: Ivan Petrenko"), for companies only. */
  representative: '',
  /** Optional. Register entry (e.g. "Unified State Register of Ukraine, EDRPOU 12345678"). */
  register: '',
  /** Optional. VAT ID, if the business has one. */
  vatId: '',
  /**
   * Optional. Person responsible for editorial content (the blog) under § 18 (2) MStV:
   * name and address. Leave empty to use the operator's name and address.
   */
  responsibleForContent: '',
  /** Required for the Terms of Use. Governing law (e.g. "the laws of Ukraine"). */
  governingLaw: '',
};

/**
 * Where the "Request a demo" form is sent: the URL of the Google Apps Script web app
 * (https://script.google.com/macros/s/…/exec). See google-apps-script/README.md.
 * If empty, the form falls back to the PUBLIC_CONTACT_API build variable, then to /api/contact/send/.
 */
export const contactEndpoint = 'https://script.google.com/macros/s/AKfycbxgurjgdCb0kBHskb8ON-Tgq0OIqjZ7tQ-LN7IfxnOBHCbPcXQXOuIdlqF3II1ewdNehw/exec';

export const legalUpdated = '2026-12-10';

if (contactEndpoint && !/^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(contactEndpoint)) {
  console.warn(
    '[site] contactEndpoint does not look like an Apps Script web app URL (https://script.google.com/macros/s/…/exec). ' +
      'Deploy the script as "Web app", not "Library" — see google-apps-script/README.md.',
  );
}

const required = ['name', 'address', 'email', 'governingLaw'] as const;
const missing = required.filter((k) => !operator[k]);
if (missing.length) {
  console.warn(`[site] Fill in src/config/site.ts → operator: ${missing.join(', ')} (shown on the legal pages).`);
}
