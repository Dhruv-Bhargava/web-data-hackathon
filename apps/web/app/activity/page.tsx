import Link from "next/link";
import { redirect } from "next/navigation";
import { accountData, getAccount } from "../account";
import { Notice } from "../ui/notice";

type ResearchRun = { id: string; question: string; status: string };
type ProjectStatus = { id: string; name: string; pending_invitations: number };

export default async function Activity() {
  const account = await getAccount();
  if (!account) redirect("/login");
  const [runs, projects] = await Promise.all([
    accountData<ResearchRun[]>("research").catch(() => null),
    accountData<ProjectStatus[]>("projects").catch(() => null),
  ]);
  const invitations = projects?.filter((project) => project.pending_invitations > 0);
  return <main id="main-content" className="dashboard">
    <header className="dash-header"><div><h1>Workspace activity</h1><p>Check research results, company claim decisions, and outstanding invitations.</p></div></header>
    <div className="dash-grid">
      <section className="dash-panel">
        <h2>Research updates</h2>
        {runs ? runs.length ? <ul className="dash-list">{runs.map((run) => <li key={run.id}>
          <Link href={`/research?id=${run.id}`}><span>{run.question}<small>{run.status}</small></span></Link>
        </li>)}</ul> : <p>Your research updates will appear here.</p> : <Notice tone="error">Research updates are unavailable.</Notice>}
      </section>
      <div className="dash-column">
        <section className="dash-panel">
          <h2>Company claims</h2>
          {account.claims.length ? <ul className="moderation-list">{account.claims.map((claim) =>
            <li key={claim.company}>{claim.company}<p>{claim.status.replaceAll("_", " ")}</p></li>)}</ul> : <p>No company claims submitted.</p>}
        </section>
        <section className="dash-panel">
          <h2>Outstanding invitations</h2>
          {invitations ? invitations.length ? <ul className="dash-list">{invitations.map((project) => <li key={project.id}>
            <Link href={`/projects?id=${project.id}#project-invitations`}>{project.name}<small>{project.pending_invitations} pending</small></Link>
          </li>)}</ul> : <p>No outstanding invitations.</p> : <Notice tone="error">Invitation activity is unavailable.</Notice>}
        </section>
      </div>
    </div>
  </main>;
}
