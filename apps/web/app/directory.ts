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
  return fetch(url, { cache: "no-store", signal: AbortSignal.timeout(5000) }).catch(() => null);
}
