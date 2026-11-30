import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Search } from "lucide-react";
import { getAccount } from "./account";
import { directoryRequest, type Entity } from "./directory";
import { HomeMotion } from "./home-motion";
import { goals, roles } from "./intent";
import { Button } from "./ui/button";
import { Input } from "./ui/input";

const destinations = [
  ["startup", "Startups", "Explore companies building in Jaipur.", "organisation", "Organisations"],
  ["person", "People", "Find founders and others working in the ecosystem.", "alumnus", "College alumni"],
  ["investor", "Investors", "Find investment organisations in the directory.", "event", "Events"],
] as const;

const workflows = [
  ["Find the right profiles", "Filter the directory by category, sector, or location.", "/discover"],
  ["Check the evidence", "Open published sources and compare startups side by side.", "/compare"],
  ["Build on your research", "Ask the research assistant about the ecosystem or save your findings in a project.", "/research"],
] as const;

export default async function Home({ searchParams }: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const [account, { created }, response] = await Promise.all([
    getAccount(), searchParams, directoryRequest("/api/v1/entities", new URLSearchParams({ kind: "startup", limit: "3" })),
  ]);
  const preview: { items: Entity[]; total: number } | null = response?.ok ? await response.json() : null;

  return (
    <main id="main-content" className="shell home-page">
      <HomeMotion>
        <section className="hero" aria-labelledby="home-title">
          <Image src="/brand/jaipur-hero.webp" alt="" fill priority sizes="(min-width: 1300px) 1240px, 94vw" className="hero-photo" />
          <div className="hero-copy">
            <h1 id="home-title">Meet Jaipur’s<br className="hero-break" /> startup ecosystem.</h1>
            <p>Find startups, founders, and investors in one directory. Follow published sources from discovery to decision.</p>
            <div className="landing-actions">
              <Link className="action-link hero-action" href="/discover">Explore the directory <ArrowUpRight size={16} aria-hidden="true" /></Link>
              {!account && <Link className="action-link landing-hero-secondary" href="/login?mode=register">Create an account</Link>}
            </div>
          </div>
        </section>

        {account && (
          <section className="workspace" aria-labelledby="workspace-title">
            <div className="section-heading">
              <h2 id="workspace-title">Your workspace</h2>
              <Link href="/projects">Open projects</Link>
              <p>{roles.find(([key]) => key === account.role)?.[1]} · {account.portal === "founder" ? "Founder claims" : account.portal === "student" ? "Student account" : "General account"}</p>
            </div>
            <div className="account-actions">
              {account.portal === "founder"
                ? <Link className="action-link" href="/claim-company">Claim your company</Link>
                : <Link className="action-link" href="/ecosystems/new">Create an ecosystem</Link>}
              <form method="post" action="/account-api/sign-out">
                <input type="hidden" name="csrf" value={account.csrf} />
                <button type="submit" className="button-secondary">Sign out</button>
              </form>
            </div>
            <ul className="selected-goals">
              {goals.filter(([key]) => account.goals.includes(key)).map(([key, label]) => <li key={key}>{label}</li>)}
            </ul>
            {created === "ecosystem" && account.ecosystems.length > 0 && <p role="status" className="notice">Your ecosystem was created.</p>}
            {account.ecosystems.length > 0 && (
              <ul className="ecosystem-list" aria-label="Your ecosystems">
                {account.ecosystems.map((item) => <li key={item.id}><h3><Link href={`/ecosystems/${item.id}`}>{item.name}</Link></h3><p>{item.description}</p></li>)}
              </ul>
            )}
          </section>
        )}

        <section className="landing-preview" aria-labelledby="preview-title">
          <div className="section-heading">
            <h2 id="preview-title">Look up a company or founder</h2>
            {preview && <p>{preview.total.toLocaleString("en-IN")} startup profiles in the directory</p>}
          </div>
          <form action="/discover" className="landing-search" role="search" aria-label="Search the directory">
            <Input type="search" name="q" aria-label="Company, founder, or sector" placeholder="Company, founder, or sector" maxLength={120} required />
            <Button type="submit"><Search size={16} aria-hidden="true" /> Search</Button>
          </form>
          {!!preview?.items.length && <ul className="landing-records" aria-label="Startup profiles">
            {preview.items.map((item) => <li key={item.id}>
              <Link href={`/entities/${item.id}`}>
                <strong>{item.name}</strong>
                <span>{[item.sector, item.location].filter(Boolean).join(" · ") || "Startup"}</span>
                <ArrowUpRight size={18} aria-hidden="true" />
              </Link>
            </li>)}
          </ul>}
        </section>

        <section className="home-directory" aria-labelledby="browse-title">
          <div className="section-heading">
            <h2 id="browse-title">Browse by interest</h2>
            <p>Start with a category. Open any profile to see its published sources.</p>
          </div>
          <div className="browse-groups">
            {destinations.map(([kind, title, description, secondKind, secondTitle], index) => (
              <details key={kind} open={index === 0}>
                <summary>{title} <span aria-hidden="true">+</span></summary>
                <div>
                  <p>{description}</p>
                  <div className="account-actions">
                    <Link href={`/discover?kind=${kind}`}>Browse {title.toLowerCase()} ↗</Link>
                    <Link href={`/discover?kind=${secondKind}`}>{secondTitle} ↗</Link>
                  </div>
                </div>
              </details>
            ))}
          </div>
        </section>
        <section className="landing-workflow" aria-labelledby="workflow-title">
          <div className="section-heading"><h2 id="workflow-title">From a question to a shortlist</h2></div>
          <ol className="landing-workflow-list">
            {workflows.map(([title, description, href]) => <li key={title}>
              <h3><Link href={href}>{title} <ArrowUpRight size={16} aria-hidden="true" /></Link></h3>
              <p>{description}</p>
            </li>)}
          </ol>
        </section>
        <section className="landing-audience" aria-labelledby="audience-title">
          <div className="section-heading"><h2 id="audience-title">Find your place in Jaipur’s ecosystem</h2></div>
          <div className="browse-groups">
            <details><summary>Founders <span aria-hidden="true">+</span></summary><div><p>Claim your company profile and find investors.</p><Link href={account ? "/claim-company" : "/onboarding?edit=1&role=founder&goal=list"}>Start a founder claim</Link></div></details>
            <details><summary>Researchers and students <span aria-hidden="true">+</span></summary><div><p>Explore published evidence and discover college alumni.</p><Link href="/discover?kind=alumnus">Browse alumni</Link></div></details>
            <details><summary>Event organizers <span aria-hidden="true">+</span></summary><div><p>Create an ecosystem page to bring your community together.</p><Link href={account ? "/ecosystems/new" : "/onboarding?edit=1&role=organizer&goal=organize"}>Set up an ecosystem</Link></div></details>
          </div>
        </section>
      </HomeMotion>
    </main>
  );
}
