import { ResponsiveImage, type ImageSource } from "./responsive-image";

export function ProductCard({ id, name, description, image, eager = false, heading: Heading = "h2" }: {
  id: string;
  name: string;
  description?: string;
  image?: ImageSource;
  eager?: boolean;
  heading?: "h2" | "h3";
}) {
  return (
    <li data-product-id={id} data-reveal="product" className="overflow-hidden rounded-panel border border-line bg-surface shadow-card">
      {image ? <ResponsiveImage className="aspect-[3/2] bg-placeholder" image={image} eager={eager} /> : (
        <div aria-hidden="true" className="grid aspect-[3/2] place-items-center bg-warm text-link">
          <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className="size-12">
            <path d="M13 37 34 13M21 28c-6 0-8-4-8-9 5 0 9 2 9 8m4-5c-5 0-7-4-7-8 5 0 8 2 8 7m3-4c0-5 2-8 7-10 0 5-2 8-7 10m-5 7c4-1 8 0 10 4-5 2-9 1-10-4m-5 6c5-1 8 0 10 4-5 2-9 0-10-4"/>
          </svg>
        </div>
      )}
      <div className="space-y-1 border-t-2 border-warm-accent px-3 py-3 sm:p-4">
        <Heading className="text-base leading-tight font-title text-link sm:text-xl">{name}</Heading>
        {description && <p className="text-muted">{description}</p>}
      </div>
    </li>
  );
}
