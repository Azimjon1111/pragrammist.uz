import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServicePageView, serviceMetadata } from "@/components/service-page";
import { getServices } from "@/lib/services";

/** Ruscha xizmat sahifalari: /ru/uslugi/[slug] */
type Props = { params: Promise<{ locale: string; slug: string }> };

export function generateStaticParams() {
  return getServices("ru").map((s) => ({ locale: "ru", slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return serviceMetadata("ru", slug);
}

export default async function Page({ params }: Props) {
  const { locale, slug } = await params;
  if (locale !== "ru") notFound();
  return <ServicePageView locale="ru" slug={slug} />;
}
