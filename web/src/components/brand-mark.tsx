import Image from "next/image";
import { brandLogo } from "@/config/business";

const sizes = {
  header: "h-14 w-auto nav:h-16",
  footer: "h-20 w-auto",
};

export function BrandMark({ eager = false, size = "header" }: { eager?: boolean; size?: keyof typeof sizes }) {
  return (
    <Image
      {...brandLogo.primary}
      className={sizes[size]}
      loading={eager ? "eager" : "lazy"}
      unoptimized
    />
  );
}
