import type { MetadataRoute } from "next";
import { t } from "@/lib/i18n";
import { site } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  const d = t("uz");

  return {
    name: d.meta.title,
    short_name: "Pragrammist",
    description: d.meta.description,
    start_url: "/uz",
    display: "standalone",
    background_color: "#0a0118",
    theme_color: "#0a0118",
    lang: "uz",
    categories: ["business", "productivity"],
    icons: [{ src: "/icon", sizes: "64x64", type: "image/png" }],
  };
}
