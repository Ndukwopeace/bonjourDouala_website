// Plain Node.js imports this module (build scripts, export verifier, tests), so it
// must not import images, SVGs or CSS. Reference public assets by URL string.

export const business: {
  name: string;
  domain: string;
  whatsapp: string;
  email: string;
  address: string;
  city: string;
  openingHours: string | null;
} = {
  name: "Bonjour Douala",
  domain: "bonjourdouala.com",
  whatsapp: "+237 674 438 236",
  email: "contact@bonjourdouala.com",
  address: "Nyalla Pariso",
  city: "Douala",
  openingHours: null,
};

export const contactLinks = {
  whatsapp: `https://wa.me/${business.whatsapp.replace(/\D/g, "")}`,
  email: `mailto:${business.email}`,
};

export const siteUrl = `https://${business.domain}/`;
// The header and footer serve a byte-identical copy of the owner's SVG master
// (src/assets/images/Logo/BONJOURDOUALA-LOGO-V1.svg). Social platforms do not
// render SVG, so sharing uses a PNG rendered from the same master.
export const brandLogo = {
  master: "src/assets/images/Logo/BONJOURDOUALA-LOGO-V1.svg",
  primary: { src: "/images/bonjour-douala-logo.svg", width: 149, height: 124, alt: business.name },
  sharing: { url: "/images/bonjour-douala-logo.png", width: 600, height: 600, alt: business.name },
} as const;

export const faviconPath = "/favicon.ico";
export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: business.name,
  alternateName: business.domain,
  url: siteUrl,
};
export const websiteJsonLd = JSON.stringify(websiteSchema).replace(/</g, "\\u003c");
