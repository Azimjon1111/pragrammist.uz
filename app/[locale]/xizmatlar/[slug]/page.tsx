import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServicePageView, serviceMetadata } from "@/components/service-page";
import { getServices } from "@/lib/services";

/** O'zbekcha xizmat sahifalari: /uz/xizmatlar/[slug] */
type Props = { params: Promise<{ locale: string; slug: string }> };

export function generateStaticParams() {
  return getServices("uz").map((s) => ({ locale: "uz", slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return serviceMetadata("uz", slug);
}

export default async function Page({ params }: Props) {
  const { locale, slug } = await params;
  if (locale !== "uz") notFound();
  return <ServicePageView locale="uz" slug={slug} />;
}
