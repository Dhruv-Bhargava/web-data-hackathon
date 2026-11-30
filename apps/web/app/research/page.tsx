import Link from "next/link";
import { Plus, Sparkles } from "lucide-react";
import { Button } from "../ui/button";
import { Notice } from "../ui/notice";
import { accountData, getAccount } from "../account";
import { ResearchRefresh } from "./refresh";
import { ResearchEvidence, type ResearchSource } from "./evidence";

type JobSummary = { id: string; question: string; status: string };
type Job = JobSummary & { sources: ResearchSource[]; findings: { text: string; sources: number[] }[]; error: string };

const errors = {
  question: "Enter a question of 5 to 370 characters.",
  limit: "The daily research limit has been reached. Try again later.",
};
const suggestions = [
  "Find potential judges for an AI hackathon in Jaipur.",
  "Find Jaipur investors with a documented early-stage SaaS focus.",
  "Compare Jaipur startups working on sustainable technology.",
];

export default async function Research({ searchParams }: {
  searchParams: Promise<{ id?: string; error?: keyof typeof errors; q?: string }>;
}) {
  const { id, error, q } = await searchParams;
  const question = typeof q === "string" ? Array.from(q.trim()).slice(0, 370).join("") : "";
  const account = await getAccount();
  if (!account) {
    const destination = question ? `/research?${new URLSearchParams({ q: question })}` : "/research";
    return <main id="main-content" className="account-page">
      <h1>Research</h1><p>Sign in to run research and keep your findings and sources together.</p>
      {question && <p className="research-guest-question">{question}</p>}
      <Link className="action-link" href={`/login?${new URLSearchParams({ next: destination })}`}>Sign in to research</Link>
    </main>;
  }
  const [history, job, projects] = await Promise.all([
    accountData<JobSummary[]>("research"),
    typeof id === "string" ? accountData<Job>("research", new URLSearchParams({ id })) : null,
    id ? accountData<{id: string; name: string}[]>("projects").catch(() => null) : null,
  ]);
  const active = job?.status === "queued" || job?.status === "running";

  return (
    <main id="main-content" className="research-page">
      <div className="research-workspace">
        <aside className="research-history" aria-label="Research history">
          <Button asChild variant="secondary"><Link href="/research#new-research"><Plus size={16} aria-hidden="true" /> New research</Link></Button>
          <h2>Recent research</h2>
          {history?.length ? <ul>{history.map((item) => <li key={item.id}>
            <Link href={`/research?id=${item.id}`} aria-current={job?.id === item.id ? "page" : undefined}>{item.question}<small>{item.status}</small></Link>
          </li>)}</ul> : <p>Your research runs will appear here.</p>}
        </aside>
        <div className="research-main">
          <header><h1>AI Discovery Assistant</h1>
            <p>Research companies, people and investors in Jaipur. Inspect citations and distinguish published profiles from web leads.</p>
          </header>
          {error && Object.hasOwn(errors, error) && <Notice tone="error">{errors[error]}</Notice>}
          {id && !job && <Notice>Research job not found.</Notice>}
          {job && <article className="research-run" aria-labelledby="research-result">
            <header>
              <h2 id="research-result">{job.question}</h2>
              <p role="status" className="research-run-status" data-status={job.status}>
                {job.status === "queued" ? "Waiting for a research worker" : job.status === "running" ? "Research in progress" : job.status === "completed" ? "Research complete" : job.status === "cancelled" ? "Research cancelled" : job.status}
              </p>
            </header>
            {active && <><ResearchRefresh /><p>The result will update here when the run finishes.</p>
              <form action="/account-api/research" method="post">
                <input type="hidden" name="csrf" value={account.csrf} /><input type="hidden" name="id" value={job.id} />
                <Button type="submit" name="operation" value="cancel" variant="secondary">Cancel research</Button>
              </form>
            </>}
            {job.error && <Notice tone={job.status === "failed" ? "error" : "info"}>{job.error}</Notice>}
            {!active && job.status === "completed" && <ResearchEvidence
              findings={job.findings.filter((finding) => !job.sources.some((source) =>
                source.origin === "directory" && finding.sources.length === 1 && finding.sources[0] === source.id &&
                finding.text === `${source.title}: ${source.excerpt.slice(0, 400)}`))}
              sources={job.sources} projects={projects ?? []} csrf={account.csrf} />}
            {!active && <Link href={`/research?${new URLSearchParams({ q: job.question })}#new-research`}>Refine this question</Link>}
          </article>}
          <form id="new-research" className="account-form research-composer" action="/account-api/research" method="post">
            <input type="hidden" name="csrf" value={account.csrf} />
            <label>What are you looking for? <textarea name="question" key={question} defaultValue={question} minLength={5} maxLength={370} required rows={3}
              placeholder="Find early-stage investors in Jaipur for a B2B SaaS company." /></label>
            <div className="research-composer-actions">
              <label>Discovery focus <select name="mode">
                <option value="auto">Match my question</option><option value="startups">Startups</option>
                <option value="investors">Potential investors</option><option value="partners">Business partners</option><option value="founders">Founders</option>
                <option value="events">Events and news</option><option value="hiring">Hiring signals</option>
                <option value="locations">Locations and venues</option><option value="trends">Search trends</option>
                <option value="leads">Additional web leads</option>
              </select></label>
              <Button type="submit"><Sparkles size={16} aria-hidden="true" /> Start research</Button>
            </div>
          </form>
          {!job && !question && <nav className="research-suggestions" aria-label="Suggested research questions">
            {suggestions.map((item) => <Link key={item} href={`/research?${new URLSearchParams({ q: item })}#new-research`}>{item}</Link>)}
          </nav>}
        </div>
      </div>
    </main>
  );
}
