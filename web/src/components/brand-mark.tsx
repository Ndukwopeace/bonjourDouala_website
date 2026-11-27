import Image from "next/image";
import { business } from "@/config/business";

export function BrandMark({ eager = false }: { eager?: boolean }) {
  return (
    <Image
      src="/images/bonjour-douala-mark.png"
      alt={business.name}
      width={126}
      height={81}
      className="h-14 w-auto object-contain"
      loading={eager ? "eager" : "lazy"}
      unoptimized
    />
  );
}
