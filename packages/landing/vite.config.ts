import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import tailwindcss from "@tailwindcss/vite";
import viteReact from "@vitejs/plugin-react";
import { defineConfig } from "vite";

const siteUrl = "https://memocard.org";
const languages = ["en", "ru", "es", "pt-br", "uk"];

const languagePath = (language: string, page: string) =>
  (language === "en" ? "" : `/${language}`) + page || "/";

// Every translation is listed with all of its alternates, as Google requires
const translatedPages = (page: string) =>
  languages.map((language) => ({
    path: languagePath(language, page),
    sitemap: {
      ...(page === "" && { changefreq: "daily" as const, priority: 0.7 }),
      alternateRefs: [
        ...languages.map((alternate) => ({
          href: `${siteUrl}${languagePath(alternate, page)}`,
          hreflang: alternate,
        })),
        {
          href: `${siteUrl}${languagePath("en", page)}`,
          hreflang: "x-default",
        },
      ],
    },
  }));

const markdownPages = (page: string) =>
  languages.map((language) => {
    const path = languagePath(language, page);
    return {
      path: path === "/" ? "/index.md" : `${path}.md`,
      sitemap: { exclude: true },
    };
  });

export default defineConfig({
  resolve: { tsconfigPaths: true },
  server: { port: 8080 },
  plugins: [
    tanstackStart({
      prerender: {
        enabled: true,
        autoSubfolderIndex: false,
        failOnError: true,
        // All pages are listed below; crawling only added #pricing anchors to the sitemap
        crawlLinks: false,
        // Discovery would add /es/ next to /es, duplicating the page
        autoStaticPathsDiscovery: false,
      },
      pages: [
        ...["", "/connect-to-chatgpt", "/connect-to-claude"].flatMap((page) => [
          ...translatedPages(page),
          ...markdownPages(page),
        ]),
        { path: "/404", sitemap: { exclude: true } },
      ],
      sitemap: {
        enabled: true,
        host: siteUrl,
      },
    }),
    tailwindcss(),
    viteReact(),
  ],
});
