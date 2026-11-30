import Link from "next/link";
import { redirect } from "next/navigation";
import { getAccount } from "../account";

export default async function ClaimCompany({ searchParams }: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const account = await getAccount();
  if (!account) redirect("/onboarding?edit=1&goal=list");
  if (account.portal !== "founder") redirect("/onboarding?role=founder&goal=list");
  const { error, submitted, company } = await searchParams;
  return (
    <main id="main-content" className="account-page">
      <h1>Claim your company</h1>
      <p>Submit a public page that supports your connection to the company so it can be reviewed.</p>
      {error === "invalid" && <p role="alert">Enter a company name and a valid public HTTPS evidence link.</p>}
      {submitted === "1" && account.claims.length > 0 && <p className="notice" role="status">Your claim is pending review.</p>}
      <form className="account-form" method="post" action="/account-api/claims">
        <input type="hidden" name="csrf" value={account.csrf} />
        <label>Company name <input name="company" required minLength={2} maxLength={120} autoComplete="organization"
          defaultValue={typeof company === "string" ? company.slice(0, 120) : undefined} /></label>
        <label>Public evidence link <input name="evidence_url" type="url" required maxLength={1800} placeholder="https://" /></label>
        <button type="submit">Submit claim</button>
      </form>
      {account.claims.length > 0 && (
        <section aria-labelledby="previous-claims">
          <h2 id="previous-claims">Your claims</h2>
          <ul className="selected-goals">
            {account.claims.map((claim) => <li key={claim.company}>{claim.company} · {claim.status === "pending_review" ? "Pending review" : claim.status}</li>)}
          </ul>
        </section>
      )}
      <Link href="/">Back to home</Link>
    </main>
  );
}
