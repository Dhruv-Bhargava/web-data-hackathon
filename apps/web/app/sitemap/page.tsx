import Link from "next/link";
import { mainSitemapPages, publishedProfilePaths } from "../sitemap-data";

export const metadata = { title: "Sitemap" };

export default async function SitemapPage() {
  const profiles = await publishedProfilePaths();
  return (
    <main id="main-content" className="shell directory-page">
      <header className="directory-heading">
        <h1>Sitemap</h1>
        <Link href="/sitemap.xml" prefetch={false} className="action-link button-secondary">View XML sitemap</Link>
      </header>
      <section aria-labelledby="main-pages">
        <h2 id="main-pages">Main pages</h2>
        <ul>{mainSitemapPages.map(({ path, label }) => <li key={path}><Link href={path}>{label}</Link></li>)}</ul>
      </section>
      <section aria-labelledby="published-profiles">
        <h2 id="published-profiles">Published profiles{profiles ? ` (${profiles.length})` : ""}</h2>
        {profiles?.length ? <ul>{profiles.map((path) => (
          <li key={path}><Link href={path} prefetch={false}>{path}</Link></li>
        ))}</ul> : <p>{profiles ? "No profiles have been published yet." : "Profiles are temporarily unavailable."}</p>}
      </section>
    </main>
  );
}
