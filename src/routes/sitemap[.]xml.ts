import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { JOURNAL_POSTS } from "@/content/journal";

// TODO: replace with your project URL once a project name or custom domain is set.
const BASE_URL = "";

const STATIC_PATHS = [
  { path: "/", priority: "1.0", changefreq: "weekly" },
  { path: "/our-story", priority: "0.8", changefreq: "monthly" },
  { path: "/coffee", priority: "0.9", changefreq: "weekly" },
  { path: "/brew-bar", priority: "0.8", changefreq: "monthly" },
  { path: "/food", priority: "0.8", changefreq: "monthly" },
  { path: "/community", priority: "0.8", changefreq: "weekly" },
  { path: "/project-ne", priority: "0.9", changefreq: "monthly" },
  { path: "/journal", priority: "0.8", changefreq: "weekly" },
  { path: "/visit", priority: "0.9", changefreq: "monthly" },
  { path: "/contact", priority: "0.7", changefreq: "monthly" },
] as const;

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const urls = [
          ...STATIC_PATHS.map((e) => ({
            loc: `${BASE_URL}${e.path}`,
            changefreq: e.changefreq,
            priority: e.priority,
          })),
          ...JOURNAL_POSTS.map((p) => ({
            loc: `${BASE_URL}/journal/${p.slug}`,
            lastmod: p.publishedAt,
            changefreq: "monthly" as const,
            priority: "0.6",
          })),
        ];
        const body =
          `<?xml version="1.0" encoding="UTF-8"?>\n` +
          `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
          urls
            .map((u) => {
              const parts = [
                `    <loc>${u.loc}</loc>`,
                "lastmod" in u && u.lastmod ? `    <lastmod>${u.lastmod}</lastmod>` : "",
                `    <changefreq>${u.changefreq}</changefreq>`,
                `    <priority>${u.priority}</priority>`,
              ].filter(Boolean);
              return `  <url>\n${parts.join("\n")}\n  </url>`;
            })
            .join("\n") +
          `\n</urlset>\n`;
        return new Response(body, {
          headers: {
            "Content-Type": "application/xml",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});