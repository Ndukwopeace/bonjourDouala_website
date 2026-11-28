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
export const faviconPath = "/favicon.ico";
export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: business.name,
  alternateName: business.domain,
  url: siteUrl,
};
export const websiteJsonLd = JSON.stringify(websiteSchema).replace(/</g, "\\u003c");
