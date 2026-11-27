import { products, type Product } from "@/content/products";
import type { Copy } from "@/content/types";

export function Products({ copy }: { copy: Copy }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2">
      {(Object.entries(products) as [Product, string][]).map(([id, name]) => (
        <li key={id} data-product-id={id} className="border border-brand-blue/20 p-4">
          <h2 className="font-semibold">{name}</h2>
          <p>{copy.products[id] ?? copy.productPlaceholder}</p>
        </li>
      ))}
    </ul>
  );
}
