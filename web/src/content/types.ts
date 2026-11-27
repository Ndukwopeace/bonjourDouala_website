import type { Page } from "@/config/routes";
import type { Product } from "./products";

export type Copy = {
  pages: Record<Page, { title: string; description: string }>;
  products: Partial<Record<Product, string>>;
  menu: string;
  navigate: string;
  languages: string;
  skip: string;
  phone: string;
  email: string;
  hours: string;
  temporaryWhatsapp: string;
  productPlaceholder: string;
  draft: string;
};
