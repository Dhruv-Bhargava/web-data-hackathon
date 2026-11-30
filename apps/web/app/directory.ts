export type Entity = {
  id: string;
  name: string;
  kind: string;
  location: string;
  sector: string;
  summary: string;
  source_count?: number;
  event_starts_on?: string | null;
  event_ends_on?: string | null;
};

export async function directoryRequest(path: string, query?: URLSearchParams) {
  const base = process.env.API_BASE_URL ?? "http://127.0.0.1:8016";
  const url = new URL(path, base);
  if (query) url.search = query.toString();
  const landingList = path === "/api/v1/entities" && url.search === "?kind=startup&limit=3";
  const cacheable = process.env.NODE_ENV === "production" && (landingList || !query &&
    (path.startsWith("/api/v1/entities/") && !path.endsWith("/news") ||
      path === "/api/v1/analytics" || path === "/api/v1/sitemap/entities"));
  return fetch(url, {
    ...(cacheable ? { next: { revalidate: 60 } } : { cache: "no-store" as const }),
    signal: AbortSignal.timeout(path.endsWith("/news") ? 16000 : 5000),
  }).catch(() => null);
}
