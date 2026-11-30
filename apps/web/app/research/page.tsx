import Link from "next/link";
import { accountData, getAccount } from "../account";
import { ResearchRefresh } from "./refresh";

type JobSummary = { id: string; question: string; status: string };
type Source = { id: number; title: string; url: string; excerpt: string; origin: string; retrieved_at: string };
type Job = JobSummary & { sources: Source[]; findings: { text: string; sources: number[] }[]; error: string };

const errors = {
  question: "Enter a question of 5 to 400 characters.",
  limit: "The daily research limit has been reached. Try again later.",
  unavailable: "Live search is not configured for this deployment.",
};

export default async function Research({ searchParams }: {
  searchParams: Promise<{ id?: string; error?: keyof typeof errors }>;
}) {
  const { id, error } = await searchParams;
  const account = await getAccount();
  if (!account) return (
    <main id="main-content" className="account-page">
      <h1>Research</h1>
      <p>Sign in to run a research job and keep your sources together.</p>
      <Link className="action-link" href="/onboarding?edit=1&goal=research">Get started</Link>
    </main>
  );
  const [history, job] = await Promise.all([
    accountData<JobSummary[]>("research"),
    id ? accountData<Job>("research", new URLSearchParams({ id })) : null,
  ]);
  return (
    <main id="main-content" className="account-page">
      <h1>Research Jaipur</h1>
      <p>Search the public web and directory for evidence about Jaipur companies and organisations.</p>
      {error && errors[error] && <p role="alert">{errors[error]}</p>}
      <form className="account-form" action="/account-api/research" method="post">
        <input type="hidden" name="csrf" value={account.csrf} />
        <label>Research question <textarea name="question" minLength={5} maxLength={400} required rows={3} /></label>
        <button type="submit">Start research</button>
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
