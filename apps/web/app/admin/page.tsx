import { notFound } from "next/navigation";
import { accountData, getAccount } from "../account";
import { Button } from "../ui/button";

type Moderation = {
  claims: { id: string; company: string; evidence_url: string; status: string }[];
  evidence: { id: number; name: string; field: string; value: string; url: string }[];
  audit: { target: string; decision: string; recorded_at: string }[];
  jobs: { status: string; count: number }[];
};

export default async function Admin() {
  const account = await getAccount();
  if (!account) notFound();
  const data = await accountData<Moderation>("moderation");
  if (!data) notFound();

  function review(kind: "founder" | "evidence", target: string | number) {
    return <form action="/account-api/moderation" method="post" className="account-actions">
      <input type="hidden" name="csrf" value={account!.csrf} /><input type="hidden" name="kind" value={kind} />
      <input type="hidden" name="target" value={target} />
      <Button type="submit" name="decision" value="approved">Approve</Button>
      {kind === "founder" && <Button type="submit" name="decision" value="rejected" variant="secondary">Reject</Button>}
    </form>;
  }

  return <main id="main-content" className="dashboard">
    <header className="dash-header"><div><h1>Moderation</h1><p>Review ownership evidence and source claims.</p></div></header>
    <div className="dash-grid">
      <div className="dash-column">
        <section className="dash-panel"><h2>Company claims</h2>
          {data.claims.length ? <ul className="moderation-list">{data.claims.map((claim) => <li key={claim.id}>
            <strong>{claim.company}</strong><p>{claim.status.replaceAll("_", " ")}</p><a href={claim.evidence_url} rel="noreferrer">Open submitted evidence</a>
            {claim.status === "pending_review" && review("founder", claim.id)}
          </li>)}</ul> : <p>No company claims to review.</p>}
        </section>
        <section className="dash-panel"><h2>Verification queue</h2>
          {data.evidence.length ? <ul className="moderation-list">{data.evidence.map((item) => <li key={item.id}>
            <strong>{item.name} · {item.field}</strong><p>{item.value}</p>
            {/^https?:\/\//i.test(item.url) && <a href={item.url} rel="noreferrer">Open source</a>}
            {review("evidence", item.id)}
          </li>)}</ul> : <p>No unchecked claims in the queue.</p>}
        </section>
      </div>
      <div className="dash-column">
        <section className="dash-panel"><h2>Research jobs</h2>
          {data.jobs.length ? <ul className="moderation-list">{data.jobs.map((job) => <li key={job.status}>{job.status} · {job.count}</li>)}</ul> : <p>No research runs recorded.</p>}
        </section>
        <section className="dash-panel"><h2>Recent decisions</h2>
          {data.audit.length ? <ul className="moderation-list">{data.audit.map((item) => <li key={item.target}>{item.target} · {item.decision}<p><time dateTime={item.recorded_at}>{item.recorded_at.slice(0, 10)}</time></p></li>)}</ul> : <p>No decisions recorded.</p>}
        </section>
      </div>
    </div>
  </main>;
}
