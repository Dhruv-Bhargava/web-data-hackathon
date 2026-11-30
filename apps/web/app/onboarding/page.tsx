import { redirect } from "next/navigation";
import { intentQuery, readIntent } from "../intent";
import { OnboardingForm } from "./form";

export default async function Onboarding({ searchParams }: {
  searchParams: Promise<Record<string, string | string[] | undefined>>
}) {
  const values = await searchParams;
  const intent = readIntent(values.role, values.goal);
  if (intent && values.edit !== "1") redirect(`/login/${intent.portal}?${intentQuery(intent)}`);

  return (
    <main id="main-content" className="setup-page">
      <OnboardingForm role={values.role} selected={values.goal}
        editing={values.edit === "1"} signInError={values.error === "sign-in"} />
    </main>
  );
}
