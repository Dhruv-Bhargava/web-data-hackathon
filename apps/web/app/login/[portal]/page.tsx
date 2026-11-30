import Link from "next/link";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { Notice } from "../../ui/notice";
import { SetupGraph } from "../../onboarding/graph";
import { redirect } from "next/navigation";
import { accountStatus } from "../../account";
import { goals, intentQuery, readIntent, roles } from "../../intent";

const portals = {
  student: ["Student login", "Sign in to explore college alumni and discover opportunities."],
  founder: ["Founder account claim login", "Sign in to submit your company and supporting evidence for review."],
  general: ["Sign in to NODE0", "Continue with your selected role and goals."],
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
  const register = values.mode === "register";
  const emailErrors = {
    invalid: "Enter a valid email and a password.",
    credentials: "The email or password is incorrect.",
    registration: "Could not create an account with those details. Try signing in.",
    limited: "Too many attempts. Try again in 15 minutes.",
  };
  const emailError = typeof values.email_error === "string" && Object.hasOwn(emailErrors, values.email_error)
    ? emailErrors[values.email_error as keyof typeof emailErrors] : null;
  const providerNames: Record<string, string> = { google: "Google", github: "GitHub", oidc: "your organization" };
  return (
    <main id="main-content" className="setup-page">
      <div className="setup-layout">
        <section className="setup-panel setup-portal">
          <div className="portal-intro">
            <h1>{register ? "Create your NODE0 account" : title}</h1>
            <p>{register ? "Save your profile and selected goals." : description}</p>
          </div>
          <div className="portal-context">
            <div className="portal-context-heading">
              <h2>Your setup</h2>
              <Link href={`/onboarding?edit=1&${intentQuery(intent)}`}>Edit choices</Link>
            </div>
            <p>{roles.find(([key]) => key === intent.role)?.[1]}</p>
            <ul className="selected-goals">
              {goals.filter(([key]) => intent.goals.includes(key)).map(([key, label]) => <li key={key}>{label}</li>)}
            </ul>
          </div>
          {status.password && <section aria-labelledby="email-heading">
            <h2 id="email-heading">{register ? "Create an account with email" : "Sign in with email"}</h2>
            <form className="account-form" action="/account-api/password" method="post">
              <input type="hidden" name="role" value={intent.role} />
              <input type="hidden" name="goals" value={intent.goals.join(",")} />
              <input type="hidden" name="operation" value={register ? "register" : "login"} />
              {emailError && <Notice tone="error">{emailError}</Notice>}
              <label>Email <Input name="email" type="email" required autoComplete="email" maxLength={254} /></label>
              <label>Password <Input name="password" type="password" required autoComplete={register ? "new-password" : "current-password"} /></label>
              <Button type="submit">{register ? "Create account" : "Sign in"}</Button>
            </form>
            <Link href={`/login/${intent.portal}?${intentQuery(intent)}&mode=${register ? "login" : "register"}`}>
              {register ? "Already have an account? Sign in" : "New to NODE0? Create an account"}
            </Link>
          </section>}
          {status.providers.length > 0 && status.origin ? (
            <div className="account-actions">
              {status.providers.map((provider) => (
                <a className="action-link" key={provider} href={`${status.origin}/account-api/start?${new URLSearchParams({
                  role: intent.role, goals: intent.goals.join(","), provider,
                })}`}>Continue with {providerNames[provider] ?? provider}</a>
              ))}
            </div>
          ) : !status.password && <p className="notice" role="status">Sign-in is unavailable right now. You can still browse the directory.</p>}
        </section>
        <SetupGraph role={roles.find(([key]) => key === intent.role)?.[1]}
          purposes={goals.filter(([key]) => intent.goals.includes(key)).map(([, label]) => label)} />
      </div>
    </main>
  );
}
