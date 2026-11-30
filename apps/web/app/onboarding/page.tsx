import Link from "next/link";
import { redirect } from "next/navigation";
import { goals, intentQuery, readIntent, roles } from "../intent";

export default async function Onboarding({
  searchParams,
}: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const values = await searchParams;
  const intent = readIntent(values.role, values.goal);
  if (intent && values.edit !== "1") redirect(`/login/${intent.portal}?${intentQuery(intent)}`);
  const incomplete = !intent && values.edit !== "1" && (values.role !== undefined || values.goal !== undefined);

  return (
    <main className="account-page">
      <h1>Get started on NODE0</h1>
      <p>Tell us what brings you here so we can take you to the right sign-in portal.</p>
      {values.error === "sign-in" && <p role="alert">Sign-in could not be completed. Please try again.</p>}
      {incomplete && <p role="alert">Choose a role and at least one purpose.</p>}
      <form className="account-form" action="/onboarding">
        <fieldset>
          <legend>Who are you?</legend>
          {roles.map(([key, label]) => (
            <label className="choice" key={key}>
              <input name="role" value={key} type="radio" required defaultChecked={values.role === key} />
              {label}
            </label>
          ))}
        </fieldset>
        <fieldset>
          <legend>What do you want to do on NODE0?</legend>
          {goals.map(([key, label]) => (
            <label className="choice" key={key}>
              <input name="goal" value={key} type="checkbox" defaultChecked={Array.isArray(values.goal) ? values.goal.includes(key) : values.goal === key} />
              {label}
            </label>
          ))}
        </fieldset>
        <button type="submit">Continue to sign in</button>
      </form>
      <Link href="/discover">Browse without signing in</Link>
    </main>
  );
}
