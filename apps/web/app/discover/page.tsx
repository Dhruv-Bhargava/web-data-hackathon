import Form from "next/form";
import Link from "next/link";
import { accountData, getAccount } from "../account";
import { DiscoveryResults } from "./results";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Notice } from "../ui/notice";
import { directoryRequest, type Entity } from "../directory";
import { indexable, noIndex } from "../seo";

export async function generateMetadata({ searchParams }: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  return {
    title: "Discover Jaipur startups, founders and investors",
    description: "Browse Jaipur’s startup directory and explore companies, founders, investors and events with published sources.",
    alternates: { canonical: "/discover" },
    robots: Object.keys(params).length ? noIndex : indexable,
  };
}

const categories = [
  ["", "All categories"], ["person", "People"], ["founder", "Founders"], ["startup", "Startups"],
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
  const timing = kind === "event" ? params.timing === "past" || params.timing === "all" ? params.timing : "active" : "all";
  const view = params.view === "cards" ? "cards" : "table";
  const sort = params.sort === "name_desc" || params.sort === "sources" ? params.sort : "name";
  const sources = params.sources === "checked" ? "checked" : "any";
  const contact = params.contact === "true" ? "true" : "false";
  const stage = kind === "investor" ? read("stage", 100) : "";
  const search_mode = params.search_mode === "concept" ? "concept" : "keyword";
  const filters = { q, location, sector, kind, timing, view, sort, sources, contact, stage, search_mode };
  const limit = 12;
  const query = new URLSearchParams({ q, location, sector, timing, sort, sources, contact, stage, search_mode,
    limit: String(limit), offset: String((page - 1) * limit) });
  if (kind) query.set("kind", kind);
  const [response, account] = await Promise.all([directoryRequest("/api/v1/entities", query), getAccount().catch(() => null)]);
  const results: EntityList | null = response?.ok ? await response.json() : null;
  const projects = account ? await accountData<{ id: string; name: string }[]>("projects").catch(() => null) : null;

  function href(changes: Record<string, string> = {}) {
    return `/discover?${new URLSearchParams({ ...filters, ...changes })}`;
  }
  const activeFilters = [
    ["q", q && `Search: ${q}`, ""], ["location", location && `Location: ${location}`, ""],
    ["sector", sector && `Sector: ${sector}`, ""], ["sources", sources === "checked" && "Checked sources", "any"],
    ["contact", contact === "true" && "Public contact", "false"],
    ["stage", stage && `Stage: ${stage}`, ""],
  ] as const;
  const researchHref = q ? `/research?${new URLSearchParams({
    q: `Find ${q}${location ? ` in ${location}` : ""}${sector ? ` in the ${sector} sector` : ""}.`,
  })}#new-research` : "/research#new-research";
  const canBroaden = !!q && Boolean(kind || location || sector || stage || sources === "checked" || contact === "true");

  return (
    <main id="main-content" className="directory-page">
      <header className="directory-heading">
        <div>
          <p className="eyebrow"><span className="status-dot" /> Jaipur, Rajasthan</p>
          <h1>Discover Jaipur</h1>
          <p className="intro">Find people, companies and opportunities. Open a profile to check its sources.</p>
        </div>
        <div className="form-actions">
          <Link className="action-link button-secondary" href="/compare">Compare startups</Link>
          <Link href={researchHref}>Research beyond the directory ↗</Link>
        </div>
      </header>
      <nav className="category-tabs" aria-label="Directory categories">
        {categories.map(([value, label]) => (
          <Link key={value} aria-current={kind === value ? "page" : undefined}
            href={href({ kind: value })}>
            {value ? label : "All"}
          </Link>
        ))}
      </nav>
      {kind === "event" && <nav className="account-actions intro" aria-label="Event dates">
        {([["active", "Ongoing and upcoming"], ["past", "Past events"], ["all", "All events"]] as const).map(([value, label]) => (
          <Link key={value} aria-current={timing === value ? "page" : undefined}
            href={href({ timing: value })}>{label}</Link>
        ))}
        {account && <Link href="/bookmarks?kind=event">Saved events</Link>}
      </nav>}
      <div className="directory-layout">
        <details className="discovery-filters" open>
          <summary>Filters</summary>
          <Form action="/discover" className="directory-filter" aria-label="Filter directory">
          <input type="hidden" name="view" value={view} />
          {kind === "event" && <input type="hidden" name="timing" value={timing} />}
          <label>
            Search
            <Input type="search" name="q" defaultValue={q} maxLength={120} placeholder="Try incubation or software" />
          </label>
          <label>Search mode <select name="search_mode" defaultValue={search_mode}>
            <option value="keyword">Keywords</option><option value="concept">Related concepts</option>
          </select></label>
          <label>
            Category
            <select name="kind" defaultValue={kind}>
              {categories.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
            </select>
          </label>
          <label>
            Location
            <Input name="location" defaultValue={location} maxLength={100} placeholder="Jaipur" />
          </label>
          <label>
            Sector
            <Input name="sector" defaultValue={sector} maxLength={100} placeholder="SaaS" />
          </label>
          <label>Order <select name="sort" defaultValue={sort}><option value="name">Name A–Z</option>
            <option value="name_desc">Name Z–A</option><option value="sources">Most checked sources</option></select></label>
          <label className="choice"><input type="checkbox" name="sources" value="checked" defaultChecked={sources === "checked"} /> Has checked sources</label>
          <label className="choice"><input type="checkbox" name="contact" value="true" defaultChecked={contact === "true"} /> Has public contact</label>
          {kind === "investor" && <label>Documented investment stage
            <Input name="stage" defaultValue={stage} maxLength={100} placeholder="Seed" />
          </label>}
          <Button type="submit">Apply filters</Button>
          {(kind || activeFilters.some(([, label]) => label)) && <Link href="/discover">Clear filters</Link>}
          </Form>
        </details>
        {results === null ? (
          <Notice tone="error">The directory is temporarily unavailable. Try again shortly.</Notice>
        ) : (
          <section aria-label="Search results">
            <div className="discovery-toolbar">
              <p className="directory-count">{results.total === 1 ? "1 result" : `${results.total} results`}</p>
              <nav aria-label="Results view">
                {(["table", "cards"] as const).map((value) => <Link key={value} aria-current={view === value ? "page" : undefined}
                  href={href({ view: value, page: String(page) })}>{value === "table" ? "Table" : "Cards"}</Link>)}
              </nav>
            </div>
            {activeFilters.some(([, label]) => label) && <nav className="discovery-chips" aria-label="Active filters">
              {activeFilters.map(([key, label, reset]) => label && <Link key={key} href={href({ [key]: reset })} aria-label={`Remove ${label}`}>{label} ×</Link>)}
            </nav>}
            {results.items.length === 0 ? (
              <div className="empty"><h2>{results.total ? "No results on this page" : "No directory matches"}</h2>
                <p>{results.total ? "Go back to the first page of your results." : "Broaden your filters or research outside the published directory."}</p>
                <div className="form-actions">
                  {!!q && !results.total && <Link href={researchHref}>Research {q}</Link>}
                  <Link href={results.total ? href({ page: "1" }) : canBroaden ? href({ sector: "", stage: "", location: "", kind: "", contact: "false", sources: "any" }) : "/discover"}>
                    {results.total ? "Back to first page" : canBroaden ? "Search without filters" : "Clear filters"}
                  </Link>
                </div>
              </div>
            ) : (
              <DiscoveryResults key={query.toString()} items={results.items} view={view} projects={projects ?? []}
                csrf={projects ? account?.csrf : undefined} />
            )}
            {(page > 1 || results.offset + results.limit < results.total) && (
              <nav aria-label="Results pages" className="pagination">
                {page > 1 && <Link href={href({ page: String(page - 1) })}>Previous page</Link>}
                {[...new Set([1, page - 1, page, page + 1, Math.ceil(results.total / limit)])]
                  .filter((number) => number > 0 && number <= Math.ceil(results.total / limit))
                  .sort((a, b) => a - b).map((number, index, pages) => <span key={number}>
                    {index > 0 && number - pages[index - 1] > 1 && <span aria-hidden="true">… </span>}
                    <Link prefetch={false} href={href({ page: String(number) })} aria-label={`Page ${number}`}
                      aria-current={number === page ? "page" : undefined}>{number}</Link>
                  </span>)}
                {results.offset + results.limit < results.total && <Link href={href({ page: String(page + 1) })}>Next page</Link>}
              </nav>
            )}
          </section>
        )}
      </div>
    </main>
  );
}
