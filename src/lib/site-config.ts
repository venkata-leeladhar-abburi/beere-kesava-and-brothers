/**
 * Single source of truth for business identity + contact details.
 *
 * `contact.*` fields are `null` until the real business phone/WhatsApp/email
 * are supplied. Every component MUST check for `null` and omit the
 * corresponding button/link rather than render a fake one — never hardcode
 * a placeholder number here. Once real values are filled in below, every
 * WhatsApp/call/email button across the site lights up automatically.
 */
export const siteConfig = {
  brandName: "Beere Kesava & Brothers",
  brandNameFull: "Beere Kesava & Brothers Silks",
  tagline: "Weaving Heritage Into Every Thread",
  since: 1999,

  legalName: "ROYALSILK CREATORS",
  proprietor: "Beere Raj Kumar",
  gstin: "37FEVPR5424D1ZZ",
  constitution: "Proprietorship",

  address: {
    line1: "5-538, 2nd Floor, Sanjay Nagar",
    city: "Dharmavaram",
    district: "Sri Sathyasai District",
    state: "Andhra Pradesh",
    pincode: "515671",
    country: "India",
  },

  contact: {
    // TODO: add real business phone, e.g. "+91 98765 43210"
    phone: null as string | null,
    // TODO: add WhatsApp number in international format with no spaces/symbols, e.g. "919876543210"
    whatsapp: null as string | null,
    // TODO: add real business email, e.g. "contact@beerekesavabrothers.com"
    email: null as string | null,
  },

  social: {
    instagram: null as string | null,
    facebook: null as string | null,
  },

  stats: [
    { label: "Est.", value: "1999", sub: "Silk heritage begins" },
    { label: "Weavers", value: "250+", sub: "Skilled artisan partners" },
    { label: "Own Factory", value: "1", sub: "In-house weaving unit" },
    { label: "Family-Run", value: "100%", sub: "Since day one" },
  ],
} as const;

export function fullAddress() {
  const a = siteConfig.address;
  return `${a.line1}, ${a.city}, ${a.district}, ${a.state} - ${a.pincode}, ${a.country}`;
}

export function mapsEmbedUrl() {
  return `https://www.google.com/maps?q=${encodeURIComponent(fullAddress())}&output=embed`;
}

export function mapsLinkUrl() {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(fullAddress())}`;
}

export function whatsappUrl(message?: string) {
  if (!siteConfig.contact.whatsapp) return null;
  const base = `https://wa.me/${siteConfig.contact.whatsapp}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export function telUrl() {
  if (!siteConfig.contact.phone) return null;
  return `tel:${siteConfig.contact.phone.replace(/\s+/g, "")}`;
}

export function mailUrl(subject?: string) {
  if (!siteConfig.contact.email) return null;
  return subject
    ? `mailto:${siteConfig.contact.email}?subject=${encodeURIComponent(subject)}`
    : `mailto:${siteConfig.contact.email}`;
}
