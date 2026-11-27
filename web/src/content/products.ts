export const products = {
  bigBread: "BIG bread",
  smallSlicedBread: "Small Sliced bread",
  kumba: "Kumba",
  smallRound: "Small round",
  bigRound: "Big round",
  banana: "Banana",
} as const;

export type Product = keyof typeof products;
