import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import tailwindcss from "@tailwindcss/vite";
import viteReact from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { links } from "../api/src/shared/links/links";
import { getAlternates, translatedPages } from "./src/shared/landingPaths";

const prerenderedPages = translatedPages.flatMap(
  ({ page, path, markdownPath }) => [
    {
      path,
      sitemap: {
        ...(page === "home" && { changefreq: "daily" as const, priority: 0.7 }),
        alternateRefs: getAlternates(page),
      },
    },
    { path: markdownPath, sitemap: { exclude: true } },
  ],
);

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
        ...prerenderedPages,
        { path: "/404", sitemap: { exclude: true } },
      ],
      sitemap: {
        enabled: true,
        host: links.landing,
      },
    }),
    tailwindcss(),
    viteReact(),
  ],
});
