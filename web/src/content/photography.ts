import type { Locale } from "@/config/routes";
import type { Product } from "./products";

type Photograph = { src: string; alt: Record<Locale, string> };

function stockPhoto(filename: string, fr: string, en: string): Photograph {
  return { src: `/images/stock/${filename}.webp`, alt: { fr, en } };
}

const largeWhiteLoaf = stockPhoto(
  "big-bread",
  "Pain blanc tranché sur une planche en bois",
  "Sliced white loaf on a wooden board",
);
const slicedWhiteLoaf = stockPhoto(
  "small-sliced-bread",
  "Pain de mie blanc tranché sur une planche en bois",
  "Sliced white sandwich loaf on a wooden board",
);

// The hero uses larger derivatives of the same licensed photographs and framing.
export const homePhotography = {
  heroMobile: "/images/stock/small-sliced-bread-hero.webp",
  hero: { ...largeWhiteLoaf, src: "/images/stock/big-bread-hero.webp" },
  story: stockPhoto("story", "Des mains saupoudrent de farine une pâte à pain", "Hands dusting bread dough with flour"),
};

export const productPhotography: Partial<Record<Product, Photograph>> = {
  bigBread: largeWhiteLoaf,
  smallSlicedBread: slicedWhiteLoaf,
  smallRound: stockPhoto("small-round", "Petits pains ronds et dorés", "Small golden rolls"),
};

export const wholesalePhotography = slicedWhiteLoaf;
