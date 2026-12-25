import type { MetadataRoute } from "next";
import { languages } from "@/lib/i18n";
import { routes } from "@/lib/routes";
import { languagePaths } from "@/lib/seo";
import { siteUrl } from "@/lib/site";

const pages = [
  { path: routes.home, changeFrequency: "monthly", priority: 1 },
  { path: routes.politicas, changeFrequency: "yearly", priority: 0.3 },
] as const;

const absolute = (path: string) => (path === "/" ? siteUrl : siteUrl + path);

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.flatMap(({ path, changeFrequency, priority }) => {
    const paths = languagePaths(path);
    const urls = Object.fromEntries(
      languages.map((lang) => [lang, absolute(paths[lang])]),
    );

    return languages.map((lang) => ({
      url: absolute(paths[lang]),
      lastModified: new Date(),
      changeFrequency,
      priority,
      alternates: { languages: urls },
    }));
  });
}
