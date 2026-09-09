import { ImageResponse } from "next/og";
import { OgTemplate } from "@/components/og-template";
import { getService, getServices } from "@/lib/services";

export const alt = "Pragrammist.uz";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return getServices("ru").map((s) => ({ locale: "ru", slug: s.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = getService("ru", slug);

  return new ImageResponse(
    (
      <OgTemplate
        eyebrow={service?.short ?? "Услуга"}
        title={service?.title ?? "Услуги программиста"}
        meta={service ? `${service.price} · ${service.term}` : "pragrammist.uz"}
        region="Ташкент · Узбекистан"
      />
    ),
    { ...size },
  );
}
