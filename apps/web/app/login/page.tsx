import Link from "next/link";
import { redirect } from "next/navigation";
import { accountStatus, getAccount } from "../account";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Notice } from "../ui/notice";
import { SetupGraph } from "../onboarding/graph";
import { accountDestination } from "../intent";

const names: Record<string, string> = { google: "Google", github: "GitHub", oidc: "your organization" };

export default async function Login({ searchParams }: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const values = await searchParams;
  const target = accountDestination(values.next);
  const register = values.mode === "register";
  const account = await getAccount();
  if (account) redirect(account.onboarding_pending ? `/onboarding?${new URLSearchParams({ next: target })}` : target);
  const status = await accountStatus();
  const error = values.email_error ?? values.error;
  const message = error === "limited" ? "Too many attempts. Try again in 15 minutes."
    : error === "credentials" ? "The email or password is incorrect."
    : error === "expired" ? "Sign in to continue to your workspace."
    : error ? "We couldn't complete sign-in or registration. Check your details and try again." : null;

  return (
    <main id="main-content" className="setup-page">
      <div className="setup-layout">
        <section className="setup-panel setup-portal">
          <Link href="/">Back to NODE0</Link>
          <h1>{register ? "Create your account" : "Sign in to NODE0"}</h1>
          <p>{register ? "Set up your profile after creating an account." : "Return to your saved research and projects."}</p>
          {message && <Notice tone={error === "expired" ? "info" : "error"}>{message}</Notice>}
          {status.password && <form className="account-form" action="/account-api/password" method="post">
            <input type="hidden" name="operation" value={register ? "register" : "login"} />
            <input type="hidden" name="next" value={target} />
            <label>Email <Input name="email" type="email" required maxLength={254} autoComplete="email" /></label>
            <label>Password <Input name="password" type="password" required autoComplete={register ? "new-password" : "current-password"} /></label>
            <Button type="submit">{register ? "Create account" : "Sign in"}</Button>
          </form>}
          {status.origin && status.providers.map((provider) => <div key={provider}>
            <Button asChild variant="secondary"><a href={`${status.origin}/account-api/start?${new URLSearchParams({ provider, next: target })}`}>Continue with {names[provider] ?? provider}</a></Button>
          </div>)}
          {!status.password && !status.providers.length && <Notice>Sign-in is temporarily unavailable.</Notice>}
          <p><Link href={`/login?${new URLSearchParams({ mode: register ? "login" : "register", next: target })}`}>
            {register ? "Already have an account? Sign in" : "New to NODE0? Create an account"}
          </Link></p>
          <p><Link href="/discover">Browse without signing in</Link></p>
        </section>
        <SetupGraph purposes={[]} />
      </div>
    </main>
  );
}
