import Link from "next/link";
import { redirect } from "next/navigation";
import { getAccount } from "../../account";

export default async function NewEcosystem({ searchParams }: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const account = await getAccount();
  if (!account) redirect("/onboarding?edit=1&goal=organize");
  if (account.portal === "founder") redirect("/claim-company");
  const { error } = await searchParams;
  return (
    <main id="main-content" className="account-page">
      <h1>Create an ecosystem</h1>
      <p>Give your event community or initiative a name. You’ll find it on your NODE0 homepage.</p>
      {error === "invalid" && <p role="alert">Enter a name of 2-120 characters and a description of up to 2,000 characters.</p>}
      <form className="account-form" method="post" action="/account-api/ecosystems">
        <input type="hidden" name="csrf" value={account.csrf} />
        <label>Name <input name="name" required minLength={2} maxLength={120} autoComplete="off" /></label>
        <label>Description <textarea name="description" maxLength={2000} rows={5} /></label>
        <button type="submit">Create ecosystem</button>
      </form>
      <Link href="/">Back to home</Link>
    </main>
  );
}
