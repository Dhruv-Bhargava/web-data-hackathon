import { directoryRequest } from "../directory";
import { siteUrl } from "../seo";

export async function GET() {
  const response = await directoryRequest("/api/v1/sitemap/entities");
  if (!response?.ok) return new Response("Sitemap temporarily unavailable", {
    status: 503,
    headers: { "Retry-After": "60" },
  });

  const ids: string[] = await response.json();
  const paths = ["/", "/discover", ...ids.map((id) => `/entities/${encodeURIComponent(id)}`)];
  const entries = paths.map((path) => `<url><loc>${new URL(path, siteUrl).href}</loc></url>`);
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${entries.join("")}</urlset>`, {
    headers: { "Content-Type": "application/xml; charset=utf-8", "Cache-Control": "public, max-age=60, s-maxage=300" },
  });
}
