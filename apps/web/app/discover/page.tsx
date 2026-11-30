import Link from "next/link";
import { directoryRequest, type Entity } from "../directory";

const categories = [
  ["", "All categories"], ["person", "People"], ["startup", "Startups"],
  ["investor", "Investors"], ["organisation", "Organisations"], ["event", "Events"],
  ["alumnus", "Alumni"],
] as const;

type EntityList = { items: Entity[]; total: number; offset: number; limit: number };

export default async function Discover({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  function read(key: string, max: number) {
    const value = params[key];
    return typeof value === "string" ? Array.from(value.trim()).slice(0, max).join("") : "";
  }

  const q = read("q", 120);
  const location = read("location", 100);
  const sector = read("sector", 100);
  const kind = categories.find(([value]) => value === params.kind)?.[0] ?? "";
  const requestedPage = Number(read("page", 8));
  const page = Number.isSafeInteger(requestedPage) && requestedPage > 0 ? requestedPage : 1;
  const timing = kind === "event" && params.timing !== "all" ? "active" : "all";
  const limit = 6;
  const query = new URLSearchParams({ q, location, sector, timing, limit: String(limit), offset: String((page - 1) * limit) });
  if (kind) query.set("kind", kind);
  const response = await directoryRequest("/api/v1/entities", query);
  const results: EntityList | null = response?.ok ? await response.json() : null;

  function pageHref(target: number) {
    return `/discover?${new URLSearchParams({ q, kind, location, sector, timing, page: String(target) })}`;
  }

  return (
    <main id="main-content" className="directory-page">
      <header className="directory-heading">
        <div>
          <p className="eyebrow"><span className="status-dot" /> Jaipur, Rajasthan</p>
          <h1>Discover Jaipur</h1>
          <p className="intro">Find people, companies and opportunities. Open a profile to check its sources.</p>
        </div>
        <div className="directory-actions">
          <Link className="action-link button-secondary" href="/compare">Compare startups</Link>
          <Link href="/entities/jaipur-startup-ecosystem">Jaipur ecosystem ↗</Link>
        </div>
      </header>
      <nav className="category-tabs" aria-label="Directory categories">
        {categories.map(([value, label]) => (
          <Link key={value} aria-current={kind === value ? "page" : undefined}
            href={`/discover?${new URLSearchParams({ q, location, sector, kind: value })}`}>
            {value ? label : "All"}
          </Link>
        ))}
      </nav>
      {kind === "event" && <nav className="account-actions intro" aria-label="Event dates">
        {([["active", "Ongoing and upcoming"], ["all", "All events"]] as const).map(([value, label]) => (
          <Link key={value} aria-current={timing === value ? "page" : undefined}
            href={`/discover?${new URLSearchParams({ kind, q, location, sector, timing: value })}`}>{label}</Link>
        ))}
      </nav>}
      <div className="directory-layout">
        <form action="/discover" className="directory-filter" aria-label="Filter directory">
          <h2>Filters</h2>
          {kind === "event" && <input type="hidden" name="timing" value={timing} />}
          <label>
            Search
            <input type="search" name="q" defaultValue={q} maxLength={120} placeholder="Try incubation or software" />
          </label>
          <label>
            Category
            <select name="kind" defaultValue={kind}>
              {categories.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
            </select>
          </label>
          <label>
            Location
            <input name="location" defaultValue={location} maxLength={100} placeholder="Jaipur" />
          </label>
          <label>
            Sector
            <input name="sector" defaultValue={sector} maxLength={100} placeholder="SaaS" />
          </label>
          <button type="submit">Apply filters</button>
          {(q || kind || location || sector) && <Link href="/discover">Clear filters</Link>}
        </form>
        {results === null ? (
          <p className="empty" role="status">The directory is temporarily unavailable. Try searching again in a moment.</p>
        ) : (
          <section aria-label="Search results">
            <p className="directory-count">{results.total === 1 ? "1 result" : `${results.total} results`}</p>
            {results.items.length === 0 ? (
              <div className="empty"><h2>No results here</h2><p>{results.total ? "There are no results on this page." : "Try a broader keyword or choose another category."}</p><Link href={results.total ? pageHref(1) : "/discover"}>{results.total ? "Back to first page" : "Clear filters"}</Link></div>
            ) : (
              <ul className="directory-list">
                {results.items.map((entity) => (
                  <li key={entity.id}>
                    <small><span className="kind-label">{entity.kind}</span> &middot; {entity.location}{entity.sector && <> / {entity.sector}</>}</small>
                    <h2><Link href={`/entities/${entity.id}`}>{entity.name}</Link></h2>
                    <p>{entity.summary}</p>
                    <span className="profile-link" aria-hidden="true">View profile ↗</span>
                  {entity.event_starts_on && <p><time dateTime={entity.event_starts_on}>{entity.event_starts_on}</time>{entity.event_ends_on && entity.event_ends_on !== entity.event_starts_on && <> to <time dateTime={entity.event_ends_on}>{entity.event_ends_on}</time></>}</p>}
                  </li>
                ))}
              </ul>
            )}
            {(page > 1 || results.offset + results.limit < results.total) && (
              <nav aria-label="Results pages" className="pagination">
                {page > 1 && <Link href={pageHref(page - 1)}>Previous page</Link>}
                {results.offset + results.limit < results.total && <Link href={pageHref(page + 1)}>Next page</Link>}
              </nav>
            )}
          </section>
        )}
      </div>
    </main>
  );
}
