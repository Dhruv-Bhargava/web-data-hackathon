import Form from "next/form";
import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowUpRight, Building2, CalendarDays, GraduationCap, Landmark, TrendingUp, UsersRound } from "lucide-react";
import { getAccount } from "./account";
import { directoryRequest, type Entity } from "./directory";
import { HomeMotion } from "./home-motion";
import { indexable, JsonLd, siteUrl } from "./seo";

export const metadata = { alternates: { canonical: "/" }, robots: indexable };

const destinations = [
  ["startup", "Startups", "Explore companies building in Jaipur.", Building2],
  ["person", "People", "Find founders, mentors and potential judges.", UsersRound],
  ["investor", "Investors", "Find investment organisations.", TrendingUp],
  ["event", "Events", "See what's happening across the city.", CalendarDays],
  ["alumnus", "Alumni", "Discover alumni in the ecosystem.", GraduationCap],
  ["organisation", "Organisations", "Explore institutions and ecosystem partners.", Landmark],
] as const;

const workflows = [
  ["Find the right profiles", "Filter the directory by category, sector, or location.", "/discover"],
  ["Check the evidence", "Open published sources and compare startups side by side.", "/compare"],
  ["Build on your research", "Ask the research assistant about the ecosystem or save your findings in a project.", "/research"],
] as const;

export default async function Home({ searchParams }: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const [account, { created }] = await Promise.all([getAccount().catch(() => null), searchParams]);
  if (account) redirect(account.onboarding_pending ? "/onboarding" :
    created === "ecosystem" ? "/dashboard?created=ecosystem" : "/dashboard");
  const response = await directoryRequest("/api/v1/entities", new URLSearchParams({ kind: "startup", limit: "3" }));
  const preview: { items: Entity[]; total: number } | null = response?.ok ? await response.json() : null;

  return (
    <main id="main-content" className="shell home-page">
      <JsonLd data={{ "@type": "WebSite", name: "NODE0", url: siteUrl.origin }} />
      <HomeMotion>
        <section className="hero" aria-labelledby="home-title">
          <Image src="/brand/jaipur-hero.webp" alt="" fill priority sizes="(min-width: 1300px) 1240px, 94vw" className="hero-photo" />
          <div className="hero-copy">
            <p className="eyebrow"><span className="status-dot" /> Jaipur, Rajasthan</p>
            <h1 id="home-title">Find your place in <em>Jaipur’s startup ecosystem.</em></h1>
            <p>Discover founders, investors and events. Follow the sources behind each profile and build a shortlist for your next move.</p>
            <Form action="/discover" className="hero-search" role="search">
              <label className="visually-hidden" htmlFor="home-search">Search the Jaipur directory</label>
              <input id="home-search" name="q" type="search" maxLength={120} placeholder="Try AI founders or incubation" />
              <button type="submit">Search <span aria-hidden="true">→</span></button>
            </Form>
            <div className="hero-links">
              <Link href="/discover">Browse directory <span aria-hidden="true">↗</span></Link>
              <Link href="/research">Open research <span aria-hidden="true">↗</span></Link>
            </div>
          </div>
          <div className="hero-scene" aria-hidden="true">
            <div className="orbital-system">
              <div className="orbital-rings">
                <span className="orbit orbit-one" />
                <span className="orbit orbit-two" />
                <span className="orbit orbit-three" />
              </div>
              <span className="orbital-core">
                <Image src="/brand/node0-symbol.webp" alt="" width={212} height={320}
                  className="orbital-symbol" unoptimized />
              </span>
            </div>
          </div>
        </section>

        <section className="landing-preview" aria-labelledby="preview-title">
          <div className="section-heading">
            <h2 id="preview-title">Look up a company or founder</h2>
            {preview ? <p>{preview.total.toLocaleString("en-IN")} startup profiles in the directory</p>
              : <p>The directory preview is temporarily unavailable. <Link href="/discover">Open the directory</Link></p>}
          </div>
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
          <div className="section-heading browse-heading">
            <h2 id="browse-title">Explore the ecosystem</h2>
            <Link href="/discover">View directory <span aria-hidden="true">↗</span></Link>
          </div>
          <ul className="category-grid">
            {destinations.map(([kind, title, description, Icon]) => (
              <li key={kind}>
                <Link className="category-card" href={`/discover?kind=${kind}`}>
                  <span className="category-icon"><Icon size={20} aria-hidden="true" /></span>
                  <span className="category-arrow" aria-hidden="true">↗</span>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </Link>
              </li>
            ))}
          </ul>
        </section>
        <section className="landing-workflow" aria-labelledby="workflow-title">
          <div className="landing-workflow-banner">
            <div className="section-heading"><h2 id="workflow-title">From a question to a shortlist</h2></div>
            <Image className="landing-workflow-art" src="/brand/jaipur-research.webp" alt=""
              width={880} height={587} loading="lazy" unoptimized />
          </div>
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
            <details><summary>Founders <span aria-hidden="true">+</span></summary><div><p>Claim your company profile and find investors.</p><Link href="/onboarding?edit=1&role=founder&goal=list">Start a founder claim</Link></div></details>
            <details><summary>Researchers and students <span aria-hidden="true">+</span></summary><div><p>Explore published evidence and discover college alumni.</p><Link href="/discover?kind=alumnus">Browse alumni</Link></div></details>
            <details><summary>Event organizers <span aria-hidden="true">+</span></summary><div><p>Create an ecosystem page to bring your community together.</p><Link href="/onboarding?edit=1&role=organizer&goal=organize">Set up an ecosystem</Link></div></details>
          </div>
        </section>
      </HomeMotion>
    </main>
  );
}
