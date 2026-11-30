import { siteUrl } from "../seo";
import { mainSitemapPages, publishedProfilePaths } from "../sitemap-data";

export async function GET() {
  const profiles = await publishedProfilePaths();
  if (!profiles) return new Response("Sitemap temporarily unavailable", {
    status: 503,
    headers: { "Retry-After": "60" },
  });

  const paths = [...mainSitemapPages.map(({ path }) => path), ...profiles];
  const entries = paths.map((path) => `  <url><loc>${new URL(path, siteUrl).href}</loc></url>`);
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries.join("\n")}\n</urlset>\n`, {
    headers: { "Content-Type": "application/xml; charset=utf-8", "Cache-Control": "public, max-age=60, s-maxage=300" },
  });
}
