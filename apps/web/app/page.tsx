import Image from "next/image";
import Link from "next/link";
import { getAccount } from "./account";
import { HomeMotion } from "./home-motion";
import { goals, roles } from "./intent";

const destinations = [
  ["startup", "Startups", "Explore companies building in Jaipur.", "ST"],
  ["person", "People", "Find founders, mentors and potential judges.", "PE"],
  ["investor", "Investors", "Find investment organisations.", "IN"],
  ["event", "Events", "See what's happening across the city.", "EV"],
  ["alumnus", "Alumni", "Discover alumni in the ecosystem.", "AL"],
  ["organisation", "Organisations", "Explore institutions and ecosystem partners.", "OR"],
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
            <p className="eyebrow"><span className="status-dot" /> Jaipur, Rajasthan</p>
            <h1 id="home-title">Find your place in <em>Jaipur’s startup ecosystem.</em></h1>
            <p>Discover founders, investors and events. Follow the sources behind each profile and build a shortlist for your next move.</p>
            <form action="/discover" className="hero-search" role="search">
              <label className="visually-hidden" htmlFor="home-search">Search the Jaipur directory</label>
              <input id="home-search" name="q" type="search" maxLength={120} placeholder="Try AI founders or incubation" />
              <button type="submit">Search <span aria-hidden="true">→</span></button>
            </form>
            <div className="hero-links">
              <Link href="/discover">Browse directory <span aria-hidden="true">↗</span></Link>
              <Link href="/research">Open research <span aria-hidden="true">↗</span></Link>
            </div>
          </div>
          <div className="hero-scene" aria-hidden="true">
            <div className="orbital-system">
              <span className="orbit orbit-one" />
              <span className="orbit orbit-two" />
              <span className="orbit orbit-three" />
              <span className="orbital-core">N0</span>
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

        <section className="home-directory" aria-labelledby="browse-title">
          <div className="section-heading browse-heading">
            <h2 id="browse-title">Explore the ecosystem</h2>
            <Link href="/discover">View directory <span aria-hidden="true">↗</span></Link>
          </div>
          <ul className="category-grid">
            {destinations.map(([kind, title, description, mark]) => (
              <li key={kind}>
                <Link className="category-card" href={`/discover?kind=${kind}`}>
                  <span className="category-icon" aria-hidden="true">{mark}</span>
                  <span className="category-arrow" aria-hidden="true">↗</span>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </HomeMotion>
    </main>
  );
}
