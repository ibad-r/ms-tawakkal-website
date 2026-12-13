export const BUSINESS = {
  name: "MS TAWAKKAL",
  legalName: "MS TAWAKKAL",
  industry: "Concrete Products Manufacturing & Supply",
  tagline: "Building Strength. Delivering Quality.",
  shortDescription:
    "Manufacturer and supplier of precast concrete blocks, bricks, kerbstones, tuff tiles, pavers, terrazzo tiles, chips tiles, and concrete water channels serving Islamabad, Taxila, Wah Cantt, and Rawalpindi.",
  country: "Pakistan",

  // Verified Contact Details
  phoneDisplay: "0313 5233677",
  phoneInternational: "+92 313 5233677",
  phoneHref: "tel:+923135233677",
  whatsappNumber: "923135233677",
  whatsappBaseUrl: "https://wa.me/923135233677",

  // Optional / Editable fields — update when official values are confirmed
  email: "", // e.g. "info@mstawakkal.com" — leave empty until confirmed
  siteUrl:
    process.env.NEXT_PUBLIC_SITE_URL ||
    "https://ms-tawakkal-website.netlify.app",
  // Verified official social media profile URLs (only add verified URLs; used for Organization sameAs)
  socialProfiles: [] as string[],

  // Customer-Facing Office Location (kept strictly separate from factory)
  office: {
    label: "Islamabad Sales & Head Office",
    addressLine1: "Office #303, 3rd Floor, Royalium Square",
    addressLine2: "Allied Bank Building, Faisal Hills, Islamabad, Pakistan",
    fullAddress:
      "Office #303, 3rd Floor, Royalium Square, Allied Bank Building, Faisal Hills, Islamabad, Pakistan",
    city: "Islamabad",
    region: "Islamabad Capital Territory",
    mapsQueryUrl:
      "https://www.google.com/maps/search/?api=1&query=Royalium+Square+Allied+Bank+Building+Faisal+Hills+Islamabad+Pakistan",
    mapsEmbedUrl:
      "https://www.google.com/maps?q=Royalium+Square+Faisal+Hills+Islamabad+Pakistan&output=embed",
  },

  // Manufacturing Facility Location (kept strictly separate from office)
  factory: {
    label: "Manufacturing Plant & Stockyard",
    name: "MS Tawakkal Kerbstone & Block Factory",
    addressLine1: "MS Tawakkal Kerbstone & Block Factory",
    addressLine2: "Market Ratta Sha, GT Road, Margalla, Taxila, Pakistan",
    fullAddress:
      "MS Tawakkal Kerbstone & Block Factory, Market Ratta Sha, GT Road, Margalla, Taxila, Pakistan",
    city: "Taxila",
    region: "Punjab",
    mapsQueryUrl:
      "https://www.google.com/maps/search/?api=1&query=Market+Ratta+Sha+GT+Road+Margalla+Taxila+Pakistan",
    mapsEmbedUrl:
      "https://www.google.com/maps?q=GT+Road+Margalla+Taxila+Pakistan&output=embed",
  },

  serviceAreas: [
    "Islamabad",
    "Faisal Hills",
    "Taxila",
    "Wah Cantt",
    "Rawalpindi",
    "GT Road & Nearby Serviceable Areas",
  ],

  // Brand Assets (copies of original logos — originals in /Logos remain untouched)
  logos: {
    light: "/images/brand/ms-tawakkal-logo-light.jpeg",
    dark: "/images/brand/ms-tawakkal-logo-dark.jpeg",
    square: "/images/brand/ms-tawakkal-logo-square.jpeg",
  },
} as const;

export function getWhatsAppUrl(message?: string): string {
  const defaultMsg =
    "Assalam-o-Alaikum MS TAWAKKAL, I would like to request information and a quotation for concrete products.";
  const text = encodeURIComponent(message || defaultMsg);
  return `${BUSINESS.whatsappBaseUrl}?text=${text}`;
}

export function getProductWhatsAppUrl(productName: string): string {
  return getWhatsAppUrl(
    `Assalam-o-Alaikum MS TAWAKKAL, I would like to enquire about ${productName}. Please share available sizes, details, and a quotation.`
  );
}
