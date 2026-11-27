import type { Copy } from "@/content/types";

export function About({ copy }: { copy: Copy }) {
  return <p>{copy.pages.about.description}</p>;
}
