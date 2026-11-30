import Link from "next/link";
import { redirect } from "next/navigation";
import { intentQuery, readIntent } from "../intent";
import { OnboardingForm } from "./form";

export default async function Onboarding({
  searchParams,
}: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const values = await searchParams;
  const intent = readIntent(values.role, values.goal);
  if (intent && values.edit !== "1") redirect(`/login/${intent.portal}?${intentQuery(intent)}`);
  const incomplete = !intent && values.edit !== "1" && (values.role !== undefined || values.goal !== undefined);

  return (
    <main id="main-content" className="account-page">
      <h1>Get started on NODE0</h1>
      <p>Tell us what brings you here so we can take you to the right sign-in portal.</p>
      {values.error === "sign-in" && <p role="alert">Sign-in could not be completed. Please try again.</p>}
      {incomplete && <p role="alert">Choose a role and at least one purpose.</p>}
      <OnboardingForm role={values.role} selected={values.goal} />
      <Link href="/discover">Browse without signing in</Link>
    </main>
  );
}
