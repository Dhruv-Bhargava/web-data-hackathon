import Image from "next/image";
import Link from "next/link";
import { getAccount } from "./account";
import { HomeMotion } from "./home-motion";
import { goals, roles } from "./intent";

const destinations = [
  ["startup", "Startups", "Explore companies building in Jaipur.", "organisation", "Organisations"],
  ["person", "People", "Find founders and others working in the ecosystem.", "alumnus", "College alumni"],
  ["investor", "Investors", "Find investment organisations in the directory.", "event", "Events"],
] as const;

export default async function Home({ searchParams }: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const account = await getAccount();
  const { created } = await searchParams;

  return (
    <main id="main-content" className="shell home-page">
      <HomeMotion>
        <section className="hero" aria-labelledby="home-title">
          <Image src="/brand/jaipur-hero.webp" alt="" fill priority sizes="(min-width: 1300px) 1240px, 94vw" className="hero-photo" />
          <div className="hero-copy">
            <h1 id="home-title">Meet Jaipur’s<br className="hero-break" /> startup ecosystem.</h1>
            <p>Explore companies, meet founders, and see what’s happening across the city.</p>
            <Link className="action-link hero-action" href="/discover">Explore the directory <span aria-hidden="true">↗</span></Link>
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
      </HomeMotion>
    </main>
  );
}
