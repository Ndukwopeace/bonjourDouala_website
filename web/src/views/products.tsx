import { ContactBand } from "@/components/contact-band";
import { Container } from "@/components/ui";
import { ProductCard } from "@/components/product-card";
import type { Locale } from "@/config/routes";
import { productPhotography } from "@/content/photography";
import { products, type Product } from "@/content/products";
import type { Copy } from "@/content/types";

export function Products({ locale, copy, heading, prioritizeFirstImage = false }: {
  locale: Locale;
  copy: Copy;
  heading?: "h2" | "h3";
  prioritizeFirstImage?: boolean;
}) {
  return (
    <div className="space-y-3">
      <p className="text-label text-muted">{copy.cataloguePhotoNote}</p>
      <ul className="grid grid-cols-2 gap-3 card:gap-4 nav:grid-cols-3 nav:gap-6">
        {(Object.entries(products) as [Product, string][]).map(([id, name], index) => {
          const photo = productPhotography[id];
          return (
            <ProductCard key={id} id={id} heading={heading} name={name}
              description={copy.products[id]} eager={prioritizeFirstImage && index === 0}
              image={photo ? { src: photo.src, alt: photo.alt[locale] } : undefined}
            />
          );
        })}
      </ul>
    </div>
  );
}

export function ProductsPage({ locale, copy }: { locale: Locale; copy: Copy }) {
  return (
    <>
      <Container className="py-section">
        <Products locale={locale} copy={copy} prioritizeFirstImage />
      </Container>
      <ContactBand locale={locale} label={copy.interior.contactAction} title={copy.interior.productQuestion} related={{ page: "wholesale", label: copy.interior.productsWholesaleAction }} />
    </>
  );
}
