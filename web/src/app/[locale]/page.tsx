import { notFound } from "next/navigation";
import { isLocale } from "@/config/routes";
import { LocalizedPage, pageMetadata } from "@/views/localized-page";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return pageMetadata(locale, "home");
}

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <LocalizedPage locale={locale} page="home" />;
}
