import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { isLocale } from "@/config/routes";
import "../preview.css";

export const metadata: Metadata = {
  title: "Bonjour Douala — UI preview",
  robots: { index: false, follow: false },
};

export default async function PreviewLayout({ children, params }: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return <html lang={locale}><body>{children}</body></html>;
}
