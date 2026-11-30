import Link from "next/link";
import { directoryRequest, type Entity } from "../directory";

type Profile = Entity & { evidence: { field: string; value: string; url: string; title: string }[] };

export default async function Compare({ searchParams }: {
  searchParams: Promise<{ left?: string; right?: string }>;
}) {
  const { left, right } = await searchParams;
  const response = await directoryRequest("/api/v1/entities", new URLSearchParams({ kind: "startup", limit: "100" }));
  const startups: Entity[] = response?.ok ? (await response.json()).items : [];
  const profile = await Promise.all([left, right].map(async (id) => {
    if (typeof id !== "string" || !id || id.length > 128) return null;
    const result = await directoryRequest(`/api/v1/entities/${encodeURIComponent(id)}`);
    const item: Profile | null = result?.ok ? await result.json() : null;
    return item?.kind === "startup" ? item : null;
  }));
  const options = [...new Map([...startups, ...profile.flatMap((item) => item ? [item] : [])]
    .map((item) => [item.id, item])).values()].sort((a, b) => a.name.localeCompare(b.name));
  return (
    <main id="main-content" className="account-page">
      <h1>Compare startups</h1>
      <p>Review two startups side by side with their published sources.</p>
      {!response?.ok && <p role="status" className="notice">The directory is temporarily unavailable.</p>}
      <form className="account-form" action="/compare">
        {[["left", "First startup", left], ["right", "Second startup", right]].map(([name, label, current]) => (
          <label key={name}>{label}<select name={name} required defaultValue={current ?? ""}>
            <option value="">Select a startup</option>
            {options.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
          </select></label>
        ))}
        <button disabled={options.length < 2}>Compare</button>
      </form>
      {left && left === right && <p role="alert">Choose two different startups.</p>}
      {left !== right && profile.every(Boolean) && <div className="compare-grid">
        {profile.map((item) => item && <section key={item.id} className="account-form">
          <h2><Link href={`/entities/${item.id}`}>{item.name}</Link></h2>
          <p>{item.location} · {item.sector}</p><p>{item.summary}</p>
          <h3>Sources</h3>
          <ul className="research-items">{item.evidence.map((entry) => (
            <li key={`${entry.field}-${entry.url}`}><a href={entry.url}>{entry.title}</a></li>
          ))}</ul>
        </section>)}
      </div>}
    </main>
  );
}
