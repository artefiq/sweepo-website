import type { MetadataRoute } from "next";
import { localePath } from "@/i18n";
import { site } from "@/site.config";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/support", "/privacy"].flatMap((path) =>
    (["en", "id"] as const).map((lang) => ({
      url: new URL(localePath(lang, path), site.url).toString(),
      alternates: { languages: { en: new URL(localePath("en", path), site.url).toString(), id: new URL(localePath("id", path), site.url).toString() } },
    })),
  );
}
