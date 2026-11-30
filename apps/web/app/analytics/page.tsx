import Link from "next/link";
import { directoryRequest } from "../directory";
import { Notice } from "../ui/notice";

type Bucket = { count: number; sector?: string; kind?: string };
type Metrics = { sectors: Bucket[]; categories: Bucket[]; checked_profiles: number; last_source_check: string | null };

function Distribution({ title, rows }: { title: string; rows: Bucket[] }) {
  const max = Math.max(1, ...rows.map((row) => row.count));
  return <section className="dash-panel"><h2>{title}</h2>
    {rows.length ? <ul className="analytics-bars">{rows.map((row) => {
      const label = (row.sector ?? row.kind) || "Unclassified";
      return <li key={row.sector ?? row.kind}><span>{label}</span><meter min={0} max={max} value={row.count} aria-label={label} /><strong>{row.count}</strong></li>;
    })}</ul> : <p>No published records yet.</p>}
  </section>;
}

export default async function Analytics() {
  const result = await directoryRequest("/api/v1/analytics");
  const data: Metrics | null = result?.ok ? await result.json() : null;
  return <main id="main-content" className="dashboard">
    <header className="dash-header"><div><h1>Ecosystem analytics</h1><p>Coverage of published NODE0 records.</p></div><Link href="/discover?kind=investor">Discover investors</Link></header>
    {data ? <>
      <dl className="dash-metrics">
        <div><dt>Published profiles</dt><dd>{data.categories.reduce((sum, item) => sum + item.count, 0)}</dd></div>
        <div><dt>Profiles with checked sources</dt><dd>{data.checked_profiles}</dd></div>
        <div><dt>Latest source check</dt><dd>{data.last_source_check ?? "Unavailable"}</dd></div>
      </dl>
      <div className="dash-grid"><Distribution title="Startups by sector" rows={data.sectors} /><Distribution title="Directory by category" rows={data.categories} /></div>
    </> : <Notice tone="error">Analytics is temporarily unavailable.</Notice>}
  </main>;
}
