import Link from "next/link";
import { getAccount } from "./account";
import { goals, roles } from "./intent";

export default async function Home({ searchParams }: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const account = await getAccount();
  const { created } = await searchParams;
  return (
    <main className="account-page">
      <h1>NODE0</h1>
      <p>Explore Jaipur’s startup ecosystem and find the people and opportunities that matter to you.</p>
      <nav className="account-actions" aria-label="Get started">
        {!account && <Link className="action-link" href="/onboarding">Get started</Link>}
        <Link href="/discover">Browse the directory</Link>
        {account?.portal === "founder" && <Link href="/claim-company">Claim your company</Link>}
        {account && account.portal !== "founder" && <Link href="/ecosystems/new">Create an ecosystem</Link>}
      </nav>
      {account && (
        <>
          <h2>Your account</h2>
          <p>{roles.find(([key]) => key === account.role)?.[1]} · {account.portal === "founder" ? "Founder claims" : account.portal === "student" ? "Student account" : "General account"}</p>
          <ul className="selected-goals">
            {goals.filter(([key]) => account.goals.includes(key)).map(([key, label]) => <li key={key}>{label}</li>)}
          </ul>
          {created === "ecosystem" && account.ecosystems.length > 0 && <p role="status">Your ecosystem was created.</p>}
          {account.ecosystems.length > 0 && (
            <section aria-labelledby="your-ecosystems">
              <h2 id="your-ecosystems">Your ecosystems</h2>
              <ul className="ecosystem-list">
                {account.ecosystems.map((ecosystem) => (
                  <li key={ecosystem.id}><h3>{ecosystem.name}</h3><p>{ecosystem.description}</p></li>
                ))}
              </ul>
            </section>
          )}
          <form method="post" action="/account-api/sign-out" className="account-form">
            <input type="hidden" name="csrf" value={account.csrf} />
            <button type="submit">Sign out</button>
          </form>
        </>
      )}
    </main>
  );
}
