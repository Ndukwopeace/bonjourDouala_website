import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "secondary";
const buttonStyles: Record<Variant, string> = {
  primary: "ui-control ui-primary",
  secondary: "ui-control ui-secondary",
};

export function Button({ variant = "primary", type = "button", ...props }: Omit<ComponentProps<"button">, "className"> & { variant?: Variant }) {
  return <button {...props} type={type} className={buttonStyles[variant]} />;
}

export function ButtonLink({ variant = "primary", className, ...props }: ComponentProps<"a"> & { href: string; variant?: Variant }) {
  return <a {...props} className={className ? `${buttonStyles[variant]} ${className}` : buttonStyles[variant]} />;
}

export function TextLink(props: Omit<ComponentProps<"a">, "className"> & { href: string }) {
  return <a {...props} className="ui-text-link" />;
}

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-site px-gutter ${className}`}>{children}</div>;
}

export function SectionHeading({ as: Heading = "h2", children }: { as?: "h1" | "h2" | "h3"; children: ReactNode }) {
  return (
    <Heading className={`font-title text-link ${Heading === "h1" ? "text-display" : "text-section"}`}>
      {children}
    </Heading>
  );
}

export function DevelopmentNote({ children }: { children: ReactNode }) {
  return <p className="max-w-measure rounded-control border-s-4 border-warm-accent bg-warm px-4 py-3 text-label text-muted">{children}</p>;
}
