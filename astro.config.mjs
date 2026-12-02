// @ts-check
import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import { unified } from "@astrojs/markdown-remark";
import sitemap, { ChangeFreqEnum } from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import remarkToc from "remark-toc";
import remarkCollapse from "remark-collapse";
import { remarkLazyLoadImages } from "./src/utils/remarkLazyLoadImages.mjs";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { SITE } from "./src/config";

const SITE_ORIGIN = SITE.website.replace(/\/$/, "");

// Post publish/update dates, keyed by their built URL, so the sitemap can emit
// <lastmod>. Read straight from the content files: the sitemap integration has
// no access to the content collection.
const POST_DATES = (() => {
  const map = new Map();
  const root = join(process.cwd(), "src/content/blog");
  /** @param {string} dir @param {string} prefix */
  const walk = (dir, prefix = "") => {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const full = join(dir, entry.name);
      if (entry.isDirectory()) {
        walk(full, `${prefix}${entry.name}/`);
      } else if (/\.mdx?$/.test(entry.name) && !entry.name.startsWith("_")) {
        const raw = readFileSync(full, "utf-8");
        const pub = raw.match(/^pubDatetime:\s*(.+)$/m)?.[1]?.trim();
        const mod = raw.match(/^modDatetime:\s*(.+)$/m)?.[1]?.trim();
        const date = new Date(mod || pub || Date.now());
        const slug = entry.name.replace(/\.mdx?$/, "");
        map.set(`${SITE_ORIGIN}/posts/${prefix}${slug}`, date.toISOString());
      }
    }
  };
  try {
    walk(root);
  } catch {
    // No content directory yet — sitemap simply omits lastmod.
  }
  return map;
})();
import { AstroPWAIntegration } from "@vite-pwa/astro";

// https://astro.build/config
export default defineConfig({
  site: SITE.website,
  trailingSlash: "never",
  prefetch: { prefetchAll: true, defaultStrategy: "viewport" },
  markdown: {
    processor: unified({
      remarkPlugins: [
        remarkToc,
        // @ts-ignore - TypeScript has issues with remark plugin tuple syntax
        [remarkCollapse, { test: "Table of contents" }],
        remarkLazyLoadImages,
      ],
    }),
    shikiConfig: {
      // For more themes, visit https://shiki.style/themes
      themes: { light: "min-light", dark: "night-owl" },
      wrap: true,
    },
  },
  integrations: [
    mdx(),
    sitemap({
      filter: (page) => {
        // Client-side search: no crawlable content, and ?q= is unbounded URL space.
        if (page.replace(/\/$/, "").endsWith("/search")) return false;

        // Always exclude archives if not showing them
        if (!SITE.showArchives && page.endsWith("/archives")) return false;

        // Optionally exclude tag pages to reduce sitemap bloat
        // Uncomment the following line to exclude all tag pages:
        // if (page.includes("/tags/")) return false;

        return true;
      },
      serialize: (item) => {
        // SITE.website carries a trailing slash; item.url has had it stripped above.
        // Remove trailing slash from URL if present (except for root)
        if (item.url.endsWith("/") && item.url !== SITE.website + "/") {
          item.url = item.url.slice(0, -1);
        }

        const url = item.url;

        // Set defaults
        item.changefreq = ChangeFreqEnum.MONTHLY;
        item.priority = 0.5;

        // Homepage - highest priority, frequent updates
        if (url === SITE_ORIGIN) {
          item.priority = 1.0;
          item.changefreq = ChangeFreqEnum.DAILY;
          item.lastmod = new Date().toISOString();
        }
        // Main section pages
        else if (url.endsWith("/posts") || url.endsWith("/search")) {
          item.priority = 0.9;
          item.changefreq = ChangeFreqEnum.WEEKLY;
        }
        // Individual blog posts
        else if (url.includes("/posts/")) {
          item.priority = 0.8;
          item.changefreq = ChangeFreqEnum.MONTHLY;
        }
        // Tag pages - low priority
        else if (url.includes("/tags/")) {
          item.priority = 0.1;
          item.changefreq = ChangeFreqEnum.YEARLY;
        }
        // Pagination pages
        else if (url.match(/\/page\/\d+$/)) {
          item.priority = 0.4;
          item.changefreq = ChangeFreqEnum.WEEKLY;
        }

        const lastmod = POST_DATES.get(url);
        if (lastmod) item.lastmod = lastmod;

        return item;
      },
    }),
    AstroPWAIntegration({
      registerType: "autoUpdate",
      manifest: {
        name: "Gunaseelan — Backend & DevOps Engineer",
        short_name: "Gunaseelan",
        description:
          "Backend and DevOps engineer building payment, trading and real-time systems in TypeScript, Node.js and Kubernetes.",
        theme_color: "#10b981",
        background_color: "#0a0b0d",
        display: "standalone",
        orientation: "portrait",
        scope: "/",
        start_url: "/",
        lang: "en",
        categories: ["portfolio", "technology", "developer"],
        icons: [
          { src: "/favicon-48x48.png", sizes: "48x48", type: "image/png" },
          { src: "/favicon-96x96.png", sizes: "96x96", type: "image/png" },
          {
            src: "/android-chrome-192x192.png",
            sizes: "192x192",
            type: "image/png",
            purpose: "any",
          },
          {
            src: "/android-chrome-512x512.png",
            sizes: "512x512",
            type: "image/png",
            purpose: "any",
          },
          {
            src: "/maskable-icon-512x512.png",
            sizes: "512x512",
            type: "image/png",
            purpose: "maskable",
          },
        ],
      },
      generateSW: {
        navigateFallback: "/404",
        // Navigations to real files (resume.pdf, rss.xml, *.md) must hit the network, not the /404 fallback.
        navigateFallbackDenylist: [/\/[^/?]+\.[a-z0-9]+(?:\?.*)?$/i],
        // Precache only what a human actually loads. Install icons, OG images
        // (scrapers only) and the lazy-loaded Pagefind UI were ~900KB of the
        // previous 1.6MB manifest.
        globPatterns: ["**/*.{css,js,html,woff2}"],
        globIgnores: [
          "**/ui-core.*.js",
          "**/pagefind/**",
          "**/*-512x512.png",
          "**/default-og.*",
          "**/index.png",
        ],
        runtimeCaching: [
          {
            urlPattern: /\.(?:png|jpg|jpeg|svg|gif|webp)$/,
            handler: "StaleWhileRevalidate",
            options: {
              cacheName: "images-cache",
              cacheableResponse: { statuses: [0, 200] },
              expiration: {
                maxEntries: 100,
                maxAgeSeconds: 60 * 60 * 24 * 30, // 30 days
              },
            },
          },
        ],
      },
      devOptions: {
        enabled: true,
        suppressWarnings: true,
        navigateFallbackAllowlist: [/^\//],
      },
      experimental: {
        directoryAndTrailingSlashHandler: true,
      },
    }),
  ],
  vite: {
    resolve: {
      alias: {
        "@": "/src",
      },
    },
    plugins: [tailwindcss()],
    optimizeDeps: {
      exclude: ["@resvg/resvg-js"],
    },
  },
});
