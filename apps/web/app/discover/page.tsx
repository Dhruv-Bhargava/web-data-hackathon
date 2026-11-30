const categories = [
  ["", "All categories"],
  ["person", "People"],
  ["startup", "Startups"],
  ["investor", "Investors"],
  ["organisation", "Organisations"],
  ["event", "Events"],
] as const;

type Entity = {
  id: string;
  name: string;
  kind: "person" | "startup" | "organisation" | "event";
  location: string;
  summary: string;
  roles: string[];
};

type EntityList = { items: Entity[]; total: number };

async function getEntities(query: URLSearchParams): Promise<EntityList | null> {
  try {
    const baseUrl = process.env.API_BASE_URL ?? "http://127.0.0.1:8000";
    const url = new URL("/api/v1/entities", baseUrl);
    url.search = query.toString();
    const response = await fetch(url, {
      cache: "no-store",
      signal: AbortSignal.timeout(5000),
    });
    return response.ok ? await response.json() : null;
  } catch {
    return null;
  }
}

export default async function Discover({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const q = typeof params.q === "string" ? Array.from(params.q.trim()).slice(0, 120).join("") : "";
  const kind = categories.find(([value]) => value === params.kind)?.[0] ?? "";
  const query = new URLSearchParams({ q });
  if (kind) query.set("kind", kind);
  const results = await getEntities(query);

  return (
    <main>
      <h1>Discover Jaipur</h1>
      <p className="intro">Search the startup ecosystem. This preview uses fictional records.</p>
      <form action="/discover">
        <label>
          Search
          <input type="search" name="q" defaultValue={q} maxLength={120} placeholder="Try AI or mentoring" />
        </label>
        <label>
          Category
          <select name="kind" defaultValue={kind}>
            {categories.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
          </select>
        </label>
        <button type="submit">Search</button>
      </form>
      {results === null ? (
        <p role="status">The directory is temporarily unavailable. Try searching again in a moment.</p>
      ) : (
        <section aria-label="Search results">
          <p>{results.total === 1 ? "1 result" : `${results.total} results`}</p>
          {results.items.length === 0 ? (
            <p>Try another keyword or category.</p>
          ) : (
            <ul>
              {results.items.map((entity) => (
                <li key={entity.id}>
                  <small>{entity.roles.includes("investor") ? "Investor" : entity.kind} · {entity.location}</small>
                  <h2>{entity.name}</h2>
                  <p>{entity.summary}</p>
                </li>
              ))}
            </ul>
          )}
        </section>
      )}
    </main>
  );
}
