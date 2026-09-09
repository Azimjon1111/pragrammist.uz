import { ImageResponse } from "next/og";
import { OgTemplate } from "@/components/og-template";
import { getService, getServices } from "@/lib/services";

export const alt = "Pragrammist.uz";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return getServices("uz").map((s) => ({ locale: "uz", slug: s.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = getService("uz", slug);

  return new ImageResponse(
    (
      <OgTemplate
        eyebrow={service?.short ?? "Xizmat"}
        title={service?.title ?? "Programmist xizmatlari"}
        meta={service ? `${service.price} · ${service.term}` : "pragrammist.uz"}
      />
    ),
    { ...size },
  );
}
