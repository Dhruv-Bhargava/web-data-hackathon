import Link from "next/link";
import { Button } from "../ui/button";
import { Notice } from "../ui/notice";
import { accountData, getAccount } from "../account";
import { ResearchRefresh } from "./refresh";

type JobSummary = { id: string; question: string; status: string };
type Source = { id: number; title: string; url: string; excerpt: string; origin: string; retrieved_at: string; entity_id?: string; matched_terms?: string[] };
type Job = JobSummary & { sources: Source[]; findings: { text: string; sources: number[] }[]; error: string };

const errors = {
  question: "Enter a question of 5 to 400 characters.",
  limit: "The daily research limit has been reached. Try again later.",
};

export default async function Research({ searchParams }: {
  searchParams: Promise<{ id?: string; error?: keyof typeof errors; q?: string }>;
}) {
  const { id, error, q } = await searchParams;
  const account = await getAccount();
  if (!account) return (
    <main id="main-content" className="account-page">
      <h1>Research</h1>
      <p>Sign in to run a research job and keep your sources together.</p>
      <Link className="action-link" href="/login?next=%2Fresearch">Sign in to research</Link>
    </main>
  );
  const [history, job, projects] = await Promise.all([
    accountData<JobSummary[]>("research"),
    id ? accountData<Job>("research", new URLSearchParams({ id })) : null,
    id ? accountData<{id: string; name: string}[]>("projects") : null,
  ]);
  return (
    <main id="main-content" className="account-page">
      <h1>AI Discovery Assistant</h1>
      <p>Research Jaipur companies and organisations using published directory evidence and live sources where enabled.</p>
      {error && errors[error] && <Notice tone="error">{errors[error]}</Notice>}
      <form id="new-research" className="account-form" action="/account-api/research" method="post">
        <input type="hidden" name="csrf" value={account.csrf} />
                <label>Discovery focus <select name="mode">
          <option value="auto">Choose based on my question</option>
          <option value="startups">Startups</option>
          <option value="investors">Potential investors</option>
          <option value="partners">Business partners</option>
          <option value="founders">Founders</option>
        </select></label>
        <label>What are you looking for? <textarea name="question" defaultValue={typeof q === "string" ? q.slice(0, 370) : undefined} minLength={5} maxLength={370} required rows={3}
          placeholder="Find early-stage investors in Jaipur for a B2B SaaS company." /></label>
        <Button type="submit">Start research</Button>
      </form>
      {id && !job && <p className="empty">Research job not found.</p>}
      {job && <section className="account-form" aria-labelledby="research-result">
        <h2 id="research-result">{job.question}</h2>
        <p role="status">Status: {job.status}</p>
        {(job.status === "queued" || job.status === "running") && <ResearchRefresh />}
        {job.error && <p className="notice">{job.error}</p>}
        {job.findings.length > 0 && <ul className="research-items">
          {job.findings.map((finding, i) => <li key={i}>{finding.text} {finding.sources.map((ref) => (
            <a key={ref} href={`#source-${ref}`} aria-label={`Source ${ref}`}>[{ref}] </a>
          ))}</li>)}
        </ul>}
        {job.sources.length > 0 && <>
          <h3>Sources</h3>
          <ol className="research-items">
            {job.sources.map((source) => <li key={source.id} id={`source-${source.id}`}>
              <a href={source.url} rel="noreferrer">{source.title}</a>
                            <p>{source.excerpt}</p>
              {source.entity_id && <p><Link href={`/entities/${source.entity_id}`}>Open directory profile</Link></p>}
              {source.entity_id && !!projects?.length && <form className="project-fields" action="/account-api/projects" method="post">
                <input type="hidden" name="csrf" value={account.csrf} />
                <input type="hidden" name="operation" value="shortlist" />
                <input type="hidden" name="entity_id" value={source.entity_id} />
                <label>Project <select name="project_id" required>
                  <option value="">Choose a project</option>
                  {projects.map((project) => <option key={project.id} value={project.id}>{project.name}</option>)}
                </select></label>
                <button className="button-secondary">Add to shortlist</button>
              </form>}
              {!!source.matched_terms?.length && <p>Matched terms: {source.matched_terms.join(", ")}</p>}
              <small>{source.origin === "directory" ? "Directory evidence" : source.origin === "page" ? "Retrieved page" : "Search result"} · {source.retrieved_at.slice(0, 10)}</small>
            </li>)}
          </ol>
        </>}
      </section>}
      {!!history?.length && <section className="account-form">
        <h2>Recent research</h2>
        <ul className="research-items">{history.map((item) => <li key={item.id}>
          <Link href={`/research?id=${item.id}`}>{item.question}</Link> · {item.status}
        </li>)}</ul>
      </section>}
    </main>
  );
}
