import { getAccount } from "../account";
import { redirect } from "next/navigation";
import { accountDestination, intentQuery, readIntent } from "../intent";
import { OnboardingForm } from "./form";

export default async function Onboarding({ searchParams }: {
  searchParams: Promise<Record<string, string | string[] | undefined>>
}) {
  const values = await searchParams;
  const account = await getAccount();
  const intent = readIntent(values.role, values.goal);
  if (!account && intent && values.edit !== "1") redirect(`/login/${intent.portal}?${intentQuery(intent)}`);

  return (
    <main id="main-content" className="setup-page">
      <OnboardingForm role={values.role ?? (account?.profile?.roles?.length ? account.role : undefined)}
        selected={values.goal ?? (account?.profile?.roles?.length ? account.goals : undefined)} account={account}
        destination={accountDestination(values.next)}
        editing={values.edit === "1"} submissionError={values.error === "sign-in"
          ? "Sign-in could not be completed. Please try again."
          : values.error === "answers" ? "Your preferences could not be saved. Check your selections and try again." : undefined} />
    </main>
  );
}
