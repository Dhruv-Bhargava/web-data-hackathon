import Link from "next/link";
import { directoryRequest, type Entity } from "../directory";

type Profile = Entity & {
  founders: { id: string; name: string }[];
  evidence: { field: string; value: string; url: string; title: string; checked_on: string | null }[];
};
const comparisonFields = [
  ["founded_on", "Founded"], ["business_model", "Business model"], ["product", "Products"],
  ["funding", "Public funding"], ["hiring", "Hiring"], ["milestone", "Milestones"], ["partnership", "Partnerships"],
] as const;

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
          <dl className="profile-facts">
            <div><dt>Founders</dt><dd>{item.founders.length ? item.founders.map((founder) =>
              <p key={founder.id}><Link href={`/entities/${founder.id}`}>{founder.name}</Link></p>) : "Not publicly available."}</dd></div>
            {comparisonFields.map(([field, label]) => {
              const facts = item.evidence.filter((entry) => entry.field === field);
              return <div key={field}><dt>{label}</dt><dd>{facts.length ? facts.map((entry) =>
                <p key={entry.url}>{entry.value} <a href={entry.url}>{entry.title}</a></p>) : "Not publicly available."}</dd></div>;
            })}
            <div><dt>Latest source check</dt><dd>{item.evidence.flatMap((entry) => entry.checked_on ? [entry.checked_on] : []).sort().at(-1) ?? "Unavailable"}</dd></div>
          </dl>
          <h3>Sources</h3>
          <ul className="research-items">{item.evidence.map((entry) => (
            <li key={`${entry.field}-${entry.url}`}><a href={entry.url}>{entry.title}</a></li>
          ))}</ul>
        </section>)}
      </div>}
    </main>
  );
}
