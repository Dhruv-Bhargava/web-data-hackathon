import Link from "next/link";
import { notFound } from "next/navigation";
import { directoryRequest, type Entity } from "../../directory";

type Profile = Entity & {
  roles: string[];
  related: { id: string; name: string; relationship: string }[];
  founders: { id: string; name: string; relationship: string }[];
  social_profiles: { channel: string; url: string; title: string; excerpt: string; fetched_at: string }[];
  evidence: { field: string; value: string; url: string; title: string; checked_on: string | null }[];
};

export default async function EntityProfile({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const response = await directoryRequest(`/api/v1/entities/${encodeURIComponent(id)}`);
  if (response?.status === 404) notFound();
  if (!response?.ok) {
    return <main id="main-content" className="profile-page"><Link href="/discover">Back to discovery</Link><p className="notice" role="status">This profile is temporarily unavailable.</p></main>;
  }

  const entity: Profile = await response.json();
  const labels: Record<string, string> = {
    product: "Products and services", customers: "Customers", milestone: "Company milestone",
    experience: "Professional background", expertise: "Areas of work", stage: "Investment stage",
    investment_focus: "Investment focus", investor_type: "Investor type", focus: "Ecosystem focus",
    support: "Support and programmes", founded_on: "Founded", funding: "Funding",
    business_model: "Business model", affiliation: "Affiliation",
  };
  const facts = entity.evidence.filter((item) => Object.hasOwn(labels, item.field));
  const unknownFields = entity.kind === "startup"
    ? [["founded_on", "Founded"], ["funding", "Funding"], ["business_model", "Business model"]]
    : entity.kind === "person"
      ? [["affiliation", "Affiliation"], ["expertise", "Areas of work"]]
      : [];
  const missing = unknownFields.filter(([field]) => !facts.some((fact) => fact.field === field)
    && !(field === "affiliation" && entity.related.length));
  const overview = entity.roles.includes("ecosystem") ? "About this ecosystem"
    : entity.kind === "startup" ? "Company overview"
    : entity.kind === "person" ? "Professional overview" : "Overview";
  return (
    <main id="main-content" className="profile-page">
      <Link href="/discover">Back to discovery</Link>
      <header className="profile-heading">
      <p className="eyebrow">{entity.kind}</p>
      <h1>{entity.name}</h1>
      <p>{entity.location} &middot; {entity.sector}{entity.roles.length > 0 && ` · ${entity.roles.join(", ")}`}</p>
      <a className="action-link button-secondary" href="#evidence-heading">Jump to source evidence ↓</a>
      </header>
      <section className="account-form" aria-labelledby="overview-heading">
        <h2 id="overview-heading">{overview}</h2>
        <p>{entity.summary}</p>
        {facts.length > 0 && <dl className="profile-facts">{facts.map((fact) => (
          <div key={fact.field + fact.url}>
            <dt>{labels[fact.field]}</dt>
            <dd>{fact.value} <a href={fact.url}>{fact.title}</a></dd>
          </div>
        ))}</dl>}
        {missing.length > 0 && <p>Still to verify: {missing.map(([, label]) => label).join(", ")}.</p>}
      </section>
      {entity.related.length > 0 && <section aria-labelledby="related-heading">
        <h2 id="related-heading">{entity.roles.includes("ecosystem") ? "Explore the ecosystem" : entity.kind === "person" ? "Companies and affiliations" : "Related profiles"}</h2>
        <ul className="evidence-list">{entity.related.map((item) => (
          <li key={item.id + item.relationship}><Link href={`/entities/${item.id}`}>{item.name}</Link></li>
        ))}</ul>
      </section>}
      {entity.event_starts_on && <p><time dateTime={entity.event_starts_on}>{entity.event_starts_on}</time>{entity.event_ends_on && entity.event_ends_on !== entity.event_starts_on && <> to <time dateTime={entity.event_ends_on}>{entity.event_ends_on}</time></>}</p>}
      {entity.kind !== "event" && <section aria-labelledby="contact-heading">
        <h2 id="contact-heading">Professional contact</h2>
        {entity.evidence.some((item) => item.field === "professional_contact")
          ? <ul className="research-items">{entity.evidence.filter((item) => item.field === "professional_contact").map((item) => (
            <li key={item.url}>{item.value} · <a href={item.url}>{item.title}</a></li>
          ))}</ul>
          : <p>No verified professional contact is available.</p>}
      </section>}
      {entity.founders.length > 0 && <section aria-labelledby="founders-heading">
        <h2 id="founders-heading">Founding team</h2>
        <ul className="evidence-list">{entity.founders.map((person) => (
          <li key={person.id}><Link href={`/entities/${person.id}`}>{person.name}</Link>
            <p>{person.relationship === "cofounder_cto_of" ? "CTO and co-founder" : "Founder"}</p>
          </li>
        ))}</ul>
      </section>}
      {entity.social_profiles.length > 0 && <section aria-labelledby="social-heading">
        <h2 id="social-heading">Official social profiles</h2>
        <ul className="evidence-list">{entity.social_profiles.map((profile) => (
          <li key={profile.url}><a href={profile.url} rel="noreferrer">{profile.channel === "linkedin" ? "LinkedIn" : profile.channel === "x" ? "X" : "Instagram"}</a>
          {profile.excerpt && <p>{profile.excerpt}</p>}
          <p>Retrieved <time dateTime={profile.fetched_at}>{profile.fetched_at.slice(0, 10)}</time></p></li>
        ))}</ul>
      </section>}
      <section aria-labelledby="evidence-heading">
        <h2 id="evidence-heading">Source evidence</h2>
        {entity.evidence.length ? (
          <ul className="evidence-list">
            {entity.evidence.map((item) => (
              <li key={`${item.field}:${item.url}`}>
                <p>{item.value}</p>
                <a href={item.url}>{item.title}</a>
                {item.checked_on && <p>Source checked <time dateTime={item.checked_on}>{item.checked_on}</time></p>}
              </li>
            ))}
          </ul>
        ) : <p>No verified source evidence is available.</p>}
      </section>
    </main>
  );
}
