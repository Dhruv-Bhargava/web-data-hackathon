import Form from "next/form";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowRight, ArrowUpRight, CalendarDays, FolderPlus, MapPin, Search, Sparkles } from "lucide-react";
import { accountData, getAccount } from "../account";
import { directoryRequest, type Entity } from "../directory";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Notice } from "../ui/notice";

type Listing = { items: Entity[]; total: number };
type Project = { id: string; name: string; pending_invitations: number };
type Research = { id: string; question: string; status: string };

const recommendations = {
  organizer: { kind: "person", title: "Find potential judges", query: "judge", question: "Who are potential hackathon judges in Jaipur with startup or mentoring experience?" },
  founder: { kind: "investor", title: "Explore potential investors", question: "Which Jaipur investors support early-stage startups?" },
  student: { kind: "alumnus", title: "Discover college alumni", question: "Which Jaipur startup founders can students learn from?" },
  mentor: { kind: "startup", title: "Find startups to mentor", question: "Which early-stage startups in Jaipur could benefit from mentorship?" },
  investor: { kind: "startup", title: "Discover companies to research", question: "Which early-stage startups in Jaipur match my investment interests?" },
  representative: { kind: "organisation", title: "Explore ecosystem partners", question: "Which Jaipur organisations support entrepreneurship and incubation?" },
  researcher: { kind: "startup", title: "Companies to research", question: "What companies are building in Jaipur’s startup ecosystem?" },
} as const;

async function listing(kind: string, options: Record<string, string> = {}): Promise<Listing | null> {
  const response = await directoryRequest("/api/v1/entities", new URLSearchParams({ kind, limit: "4", ...options }));
  return response?.ok ? response.json() : null;
}

function ProfileList({ items }: { items: Entity[] }) {
  return <ul className="dash-list">{items.map((item) => <li key={item.id}>
    <Link href={`/entities/${item.id}`}><span><strong>{item.name}</strong>
      <small>{(item.kind === "event" && item.event_starts_on) || [item.sector, item.location].filter(Boolean).join(" · ") || item.kind}</small>
    </span><ArrowUpRight size={16} aria-hidden="true" /></Link>
  </li>)}</ul>;
}

export default async function Dashboard({ searchParams }: {
  searchParams: Promise<{ created?: string }>;
}) {
  const [account, { created }] = await Promise.all([getAccount(), searchParams]);
  if (!account) redirect("/login?next=%2Fdashboard");
  if (account.onboarding_pending) redirect("/onboarding");
  const focus = (account.goals.includes("organize") && account.portal !== "founder") ? recommendations.organizer
    : account.goals.includes("alumni") ? recommendations.student
    : recommendations[account.role as keyof typeof recommendations] ?? recommendations.researcher;
  const interests = account.profile?.interests ?? [];
  const profileQuery = "query" in focus ? { q: focus.query } : {};
  const [startups, events, suggested, projects, research] = await Promise.all([
    listing("startup"),
    listing("event", { timing: "active" }),
    interests.length || focus.kind !== "startup" ? listing(focus.kind, { ...profileQuery, ...(interests.length ? { sector: interests[0] } : {}) }) : null,
    accountData<Project[]>("projects").catch(() => null),
    accountData<Research[]>("research").catch(() => null),
  ]);
  const filtered = !!interests.length && !!suggested?.items.length;
  const profiles = filtered || !interests.length && suggested ? suggested
    : focus.kind === "startup" ? startups : await listing(focus.kind, profileQuery);
  const focusHref = "/discover?" + new URLSearchParams({ kind: focus.kind, ...profileQuery, ...(filtered ? { sector: interests[0] } : {}) });
  const action = account.portal === "founder" ? ["/claim-company", "Manage company claim"]
    : account.goals.includes("organize") ? ["/ecosystems/new", "Create an ecosystem"]
    : account.goals.includes("research") ? ["/compare", "Compare companies"]
    : account.goals.includes("events") ? ["/discover?kind=event", "Find events"]
    : [focusHref, focus.title];
  const showInvitations = focus === recommendations.organizer || projects?.some((project) => project.pending_invitations > 0);

  return (
    <main id="main-content" className="dashboard">
      <header className="dash-header">
        <div><p className="dash-location"><MapPin size={15} aria-hidden="true" /> Jaipur ecosystem</p>
          <h1>{account.profile?.name ? `Welcome, ${account.profile.name}` : "Your workspace"}</h1>
          <p>Pick up your research or find your next connection.</p>
        </div>
        <div className="dash-actions">
          <Button asChild variant="secondary"><Link href="/projects#new-project"><FolderPlus size={16} aria-hidden="true" /> New project</Link></Button>
          <Button asChild><Link href="/research#new-research"><Sparkles size={16} aria-hidden="true" /> Ask AI</Link></Button>
        </div>
      </header>
      {created === "ecosystem" && account.ecosystems.length > 0 && <Notice tone="success">Your ecosystem was created.</Notice>}
      <section className="dash-search" aria-label="Discover in Jaipur">
        <Form action="/discover" role="search" aria-label="Search Jaipur’s ecosystem">
          <Input name="q" type="search" required maxLength={120} aria-label="Search startups, founders, investors or alumni" placeholder="Find startups, founders, investors, and alumni" />
          <Button type="submit"><Search size={16} aria-hidden="true" /> Search</Button>
        </Form>
        <div className="dash-suggestions">
          <Link href={action[0]}>{action[1]} <ArrowUpRight size={14} aria-hidden="true" /></Link>
          {account.portal !== "founder" && action[0] !== "/ecosystems/new" && <Link href="/ecosystems/new">Create an ecosystem</Link>}
          <Link href="/discover?kind=event">Ongoing and upcoming events</Link>
          {interests.map((sector) => <Link key={sector} href={`/discover?${new URLSearchParams({ kind: "startup", sector })}`}>{sector} startups</Link>)}
        </div>
      </section>

      <dl className="dash-metrics" aria-label="Workspace and ecosystem counts">
        <div><dt>Startups indexed</dt><dd>{startups?.total ?? "Unavailable"}</dd></div>
        <div><dt>Ongoing and upcoming events</dt><dd>{events?.total ?? "Unavailable"}</dd></div>
        <div><dt>Your projects</dt><dd>{projects?.length ?? "Unavailable"}</dd></div>
      </dl>

      <div className="dash-grid">
        <div className="dash-column">
          {showInvitations && <section className="dash-panel">
            <div className="dash-section-heading"><h2>Pending invitations</h2><Link href="/projects">Projects</Link></div>
            {projects?.some((project) => project.pending_invitations > 0)
              ? <ul className="dash-list">{projects.filter((project) => project.pending_invitations > 0).map((project) =>
                <li key={project.id}><Link href={`/projects?id=${project.id}#project-invitations`}>{project.name}<small>{project.pending_invitations} pending</small></Link></li>)}</ul>
              : <p>{projects ? "No drafts or invitations awaiting a response." : "Invitation status is temporarily unavailable."}</p>}
          </section>}
          <section className="dash-panel">
            <div className="dash-section-heading"><div><h2>{focus.title}</h2>{filtered && <p>Based on your interest in {interests[0]}</p>}</div><Link href={focusHref}>See more <ArrowRight size={15} aria-hidden="true" /></Link></div>
            {profiles?.items.length ? <ProfileList items={profiles.items} /> :
              <p>{profiles ? "No matching published profiles yet." : "Profile recommendations are temporarily unavailable."}</p>}
          </section>
          <section className="dash-panel">
            <div className="dash-section-heading"><h2>Your projects</h2><Link href="/projects">All projects <ArrowRight size={15} aria-hidden="true" /></Link></div>
            {projects?.length ? <ul className="dash-list">{projects.slice(0, 4).map(({ id, name }) => <li key={id}><Link href={`/projects?id=${id}`}>{name}<ArrowUpRight size={16} aria-hidden="true" /></Link></li>)}</ul>
              : projects ? <div className="dash-empty-action">
                <p>Build your first shortlist.</p>
                <Button asChild variant="secondary" size="compact"><Link href="/projects#new-project">Create a project</Link></Button>
              </div> : <p>Projects are temporarily unavailable.</p>}
          </section>
          {!!account.ecosystems.length && <section className="dash-panel">
            <div className="dash-section-heading"><h2>Your ecosystems</h2></div>
            <ul className="dash-list">{account.ecosystems.map(({ id, name }) => <li key={id}><Link href={`/ecosystems/${id}`}>{name}<ArrowUpRight size={16} aria-hidden="true" /></Link></li>)}</ul>
          </section>}
        </div>
        <div className="dash-column">
          <section className="dash-panel">
            <div className="dash-section-heading"><h2><CalendarDays size={18} aria-hidden="true" /> Events</h2><Link href="/discover?kind=event">All events</Link></div>
            {events?.items.length ? <ProfileList items={events.items} /> :
              <p>{events ? "No ongoing or upcoming events are listed." : "Events are temporarily unavailable."}</p>}
          </section>
          <section className="dash-panel">
            <div className="dash-section-heading"><h2><Sparkles size={18} aria-hidden="true" /> AI research</h2><Link href="/research">History</Link></div>
            <Link className="dash-prompt" href={`/research?${new URLSearchParams({ q: focus.question })}#new-research`}>{focus.question} <ArrowUpRight size={16} aria-hidden="true" /></Link>
            {!!research?.length && <ul className="dash-list">{research.slice(0, 3).map(({ id, question, status }) =>
              <li key={id}><Link href={`/research?id=${id}`}><span><strong>{question}</strong><small>{status}</small></span><ArrowUpRight size={16} aria-hidden="true" /></Link></li>)}</ul>}
          </section>
        </div>
      </div>
    </main>
  );
}
