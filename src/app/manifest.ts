import type { MetadataRoute } from "next";
import { basePath } from "@/lib/base-path";
import { siteConfig } from "@/data/site";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteConfig.title,
    short_name: siteConfig.name,
    description: siteConfig.description,
    start_url: `${basePath}/`,
    display: "standalone",
    background_color: "#FDFBF6",
    theme_color: "#FDFBF6",
    icons: [
      {
        src: `${basePath}/icon`,
        sizes: "64x64",
        type: "image/png"
      },
      {
        src: `${basePath}/apple-icon`,
        sizes: "180x180",
        type: "image/png"
      }
    ]
  };
}
