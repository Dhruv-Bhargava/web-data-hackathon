import Link from "next/link";
import { SetupGraph } from "../../onboarding/graph";
import { redirect } from "next/navigation";
import { accountStatus } from "../../account";
import { goals, intentQuery, readIntent, roles } from "../../intent";

const portals = {
  student: ["Student login", "Sign in to explore college alumni and discover opportunities."],
  founder: ["Founder account claim login", "Sign in to submit your company and supporting evidence for review."],
  general: ["General login", "Sign in to continue with your selected activities."],
};

export default async function Portal({
  params, searchParams,
}: {
  params: Promise<{ portal: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const route = await params;
  const values = await searchParams;
  const intent = readIntent(values.role, values.goal);
  if (!intent) redirect("/onboarding");
  if (route.portal !== intent.portal) redirect(`/login/${intent.portal}?${intentQuery(intent)}`);
  const [title, description] = portals[intent.portal];
  const status = await accountStatus();
  const providerNames: Record<string, string> = { google: "Google", github: "GitHub", oidc: "your organization" };
  return (
    <main id="main-content" className="setup-page">
      <div className="setup-layout">
        <SetupGraph role={roles.find(([key]) => key === intent.role)?.[1]}
          purposes={goals.filter(([key]) => intent.goals.includes(key)).map(([, label]) => label)} />
        <section className="setup-panel setup-portal">
      <h1>{title}</h1>
      <p>{description}</p>
      <h2>What you came to do</h2>
      <p>{roles.find(([key]) => key === intent.role)?.[1]}</p>
      <ul className="selected-goals">
        {goals.filter(([key]) => intent.goals.includes(key)).map(([key, label]) => <li key={key}>{label}</li>)}
      </ul>
      {status.providers.length > 0 && status.origin ? (
        <div className="account-actions">
          {status.providers.map((provider) => (
            <a className="action-link" key={provider} href={`${status.origin}/account-api/start?${new URLSearchParams({
              role: intent.role, goals: intent.goals.join(","), provider,
            })}`}>Continue with {providerNames[provider] ?? provider}</a>
          ))}
        </div>
      ) : <p className="notice" role="status">Sign-in is unavailable right now. You can still browse the directory.</p>}
      <p><Link href={`/onboarding?edit=1&${intentQuery(intent)}`}>Change answers</Link></p>
        </section>
      </div>
    </main>
  );
}
