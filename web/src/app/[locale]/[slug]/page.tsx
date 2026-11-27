import { notFound } from "next/navigation";
import { isLocale, pages, slugs } from "@/config/routes";
import { LocalizedPage, pageMetadata } from "@/views/localized-page";

export const dynamicParams = false;

export function generateStaticParams({ params }: { params: { locale: string } }) {
  const { locale } = params;
  if (!isLocale(locale)) return [];
  return pages.filter((page) => page !== "home").map((page) => ({ slug: slugs[page][locale] }));
}

type Props = { params: Promise<{ locale: string; slug: string }> };

async function resolvePage(params: Props["params"]) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const page = pages.find((item) => item !== "home" && slugs[item][locale] === slug);
  if (!page) notFound();
  return { locale, page };
}

export async function generateMetadata({ params }: Props) {
  const { locale, page } = await resolvePage(params);
  return pageMetadata(locale, page);
}

export default async function ContentPage({ params }: Props) {
  const { locale, page } = await resolvePage(params);
  return <LocalizedPage locale={locale} page={page} />;
}
