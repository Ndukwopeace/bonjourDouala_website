import type { Locale } from "@/config/routes";
import type { Product } from "./products";

type Photograph = { src: string; alt: Record<Locale, string> };

function stockPhoto(filename: string, fr: string, en: string): Photograph {
  return { src: `/images/stock/${filename}.webp`, alt: { fr, en } };
}

export const homePhotography = {
  heroMobile: "/images/stock/hero-mobile.webp",
  hero: stockPhoto("hero", "Pains ronds et tranches de pain sur une planche en bois", "Round loaves and slices of bread on a wooden board"),
  story: stockPhoto("story", "Des mains saupoudrent de farine une pâte à pain", "Hands dusting bread dough with flour"),
};

export const productPhotography: Partial<Record<Product, Photograph>> = {
  bigBread: stockPhoto("big-bread", "Grand pain doré entamé sur une planche", "Large golden loaf with slices cut from it on a board"),
  smallSlicedBread: stockPhoto("small-sliced-bread", "Pain de mie tranché sur une planche", "Sliced sandwich loaf on a board"),
  smallRound: stockPhoto("small-round", "Petits pains ronds à la croûte dorée", "Small round rolls with golden crusts"),
  bigRound: stockPhoto("big-round", "Grand pain rond tressé à la croûte dorée", "Large round braided loaf with a golden crust"),
};

export const wholesalePhotography = stockPhoto(
  "wholesale",
  "Pains présentés dans un panier en boulangerie",
  "Bread arranged in a bakery display basket",
);
