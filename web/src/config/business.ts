export const business: {
  name: string;
  domain: string;
  whatsapp: string;
  email: string;
  address: string;
  telephone: string | null;
  openingHours: string | null;
} = {
  name: "Bonjour Douala",
  domain: "bonjourdouala.com",
  whatsapp: "+237 674 438 236", // Owner confirmation required before public deployment.
  email: "contact@bonjourdouala.com",
  address: "Nyalla Pariso",
  telephone: null,
  openingHours: null,
};

export const contactLinks = {
  whatsapp: `https://wa.me/${business.whatsapp.replace(/\D/g, "")}`,
  email: `mailto:${business.email}`,
  telephone: business.telephone ? `tel:${business.telephone.replace(/\s/g, "")}` : null,
};
