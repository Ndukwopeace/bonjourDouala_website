import Image from "next/image";

export type ImageSource = { src: string; mobileSrc?: string; alt: string; caption?: string };

export function ResponsiveImage({ image, placeholder, eager = false, className = "aspect-[4/3] bg-warm", imageClassName = "object-center", labelClassName = "text-muted" }: {
  image?: ImageSource;
  placeholder?: string;
  eager?: boolean;
  className?: string;
  labelClassName?: string;
  imageClassName?: string;
}) {
  return (
    <figure className={`relative grid place-items-center overflow-hidden ${className}`}>
      {image ? (
        <>
          <picture className="contents">
            {image.mobileSrc && <source media="(width < 40rem)" srcSet={image.mobileSrc} />}
            <Image
              fill
              unoptimized
              loading={eager ? "eager" : "lazy"}
              fetchPriority={eager ? "high" : undefined}
              src={image.src}
              alt={image.alt}
              className={`object-cover ${imageClassName}`}
            />
          </picture>
          {image.caption && (
            <figcaption className="absolute right-2 bottom-2 max-w-[calc(100%-1rem)] rounded bg-surface/95 px-2 py-1 text-xs font-ui text-link">
              {image.caption}
            </figcaption>
          )}
        </>
      ) : <span className={`mx-4 text-center text-label font-ui ${labelClassName}`}>{placeholder}</span>}
    </figure>
  );
}
