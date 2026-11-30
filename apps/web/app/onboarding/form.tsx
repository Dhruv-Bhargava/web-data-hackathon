"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { goals, intentQuery, readIntent, roles } from "../intent";
import { SetupGraph } from "./graph";

const steps = ["Role", "Profile", "Purpose"];
const industries = ["AI", "SaaS", "FinTech", "EdTech", "Healthcare", "Sustainability"];

export function OnboardingForm({ role, selected, editing, submissionError, account, destination }: {
  role?: string | string[]; selected?: string | string[]; editing: boolean; submissionError?: string;
  account?: { csrf: string; profile?: { name?: string; affiliation?: string; designation?: string; location?: string; roles?: string[]; interests?: string[] } } | null;
  destination?: string;
}) {
  const router = useRouter();
  const heading = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);
  const initialRole = roles.find(([key]) => key === role)?.[0] ?? "";
  const [step, setStep] = useState(editing && initialRole ? 2 : 0);
  const [name, setName] = useState(account?.profile?.name ?? "");
  const [affiliation, setAffiliation] = useState(account?.profile?.affiliation ?? "");
  const [designation, setDesignation] = useState(account?.profile?.designation ?? "");
  const [location, setLocation] = useState(account?.profile?.location ?? "");
  const [interests, setInterests] = useState(account?.profile?.interests ?? []);
  const [extraRoles, setExtraRoles] = useState(account?.profile?.roles?.slice(1) ?? []);
  const [currentRole, setRole] = useState<string>(initialRole);
  const [selectedGoals, setGoals] = useState<string[]>(Array.isArray(selected) ? selected : selected ? [selected] : []);
  const [error, setError] = useState("");
  const roleLabel = roles.find(([key]) => key === currentRole)?.[1];
  const intent = readIntent(currentRole, selectedGoals);
  const [title, description] = [
    ["Who are you?", "Choose the role that best describes you."],
    ["Make it yours", "Add your professional information or continue without it."],
    ["What brings you to NODE0?", "Choose every purpose that applies."],
  ][step];

  useEffect(() => {
    if (moved.current) heading.current?.focus();
  }, [step]);

  function move(next: number) {
    moved.current = true;
    setError("");
    setStep(next);
  }

  function advance(event: FormEvent<HTMLFormElement>) {
    if (account && step === 2 && intent) return;
    event.preventDefault();
    if (step < 2) {
      move(step + 1);
    } else if (intent) {
      router.push(`/login/${intent.portal}?${intentQuery(intent)}`);
    } else {
      setError("Choose at least one purpose to continue.");
    }
  }

  return (
    <div className="setup-layout">
      <SetupGraph name={name.trim()} affiliation={affiliation.trim()} role={roleLabel}
        purposes={goals.filter(([key]) => selectedGoals.includes(key)).map(([, label]) => label)} />
      <section className="setup-panel">
        <ol className="setup-steps" aria-label="Setup progress">
          {steps.map((label, index) => <li key={label} aria-current={index === step ? "step" : undefined}>{label}</li>)}
        </ol>
        <h1 ref={heading} tabIndex={-1}>{title}</h1>
        <p className="setup-description">{description}</p>
        {submissionError && <p role="alert">{submissionError}</p>}
        <form className="setup-form account-form" action={account ? "/account-api/onboarding" : undefined} method="post" onSubmit={advance}>
          {account && step === 2 && <>
            {destination && <input name="next" value={destination} type="hidden" />}
            {[[ "csrf", account.csrf ], ["name", name], ["affiliation", affiliation], ["designation", designation], ["location", location], ["role", currentRole]].map(([key, value]) => <input key={key} name={key} value={value} type="hidden" />)}
            {extraRoles.filter((role) => role !== currentRole).map((role) => <input key={role} name="role" value={role} type="hidden" />)}
          </>}
          {step === 1 && <>
            <label>Display name <input autoComplete="name" maxLength={48} value={name} onChange={(event) => setName(event.target.value)} /></label>
            <label>College or company <input autoComplete="organization" maxLength={64} value={affiliation} onChange={(event) => setAffiliation(event.target.value)} /></label>
            {account && <>
              <label>Designation <input autoComplete="organization-title" value={designation} maxLength={80} onChange={(event) => setDesignation(event.target.value)} /></label>
              <label>Location <input autoComplete="address-level2" value={location} maxLength={100} onChange={(event) => setLocation(event.target.value)} /></label>
            </>}
            <p className="setup-hint">{account ? "These fields are optional and saved privately." : "These optional fields are used for the preview."}</p>
          </>}
          {step === 0 && <fieldset aria-label="Who are you?">
            {roles.map(([key, label]) => <label className="choice" key={key}>
              <input name="role" type="radio" value={key} checked={currentRole === key} required onChange={() => setRole(key)} />
              {label}
            </label>)}
          </fieldset>}
          {account && step === 0 && currentRole && <fieldset>
            <legend>Other roles you identify with</legend>
            {roles.filter(([key]) => key !== currentRole).map(([key, label]) => <label className="choice" key={key}>
              <input type="checkbox" checked={extraRoles.includes(key)} onChange={(event) =>
                setExtraRoles(event.target.checked ? [...extraRoles, key] : extraRoles.filter((role) => role !== key))} />
              {label}
            </label>)}
          </fieldset>}
          {step === 2 && <fieldset aria-label="What brings you to NODE0?">
            {goals.map(([key, label]) => <label className="choice" key={key}>
              <input name="goal" type="checkbox" value={key} checked={selectedGoals.includes(key)} onChange={(event) => {
                setError("");
                setGoals(event.target.checked ? [...selectedGoals, key] : selectedGoals.filter((goal) => goal !== key));
              }} />
              {label}
            </label>)}
          </fieldset>}
          {account && step === 2 && <fieldset>
            <legend>Industry interests</legend>
            {industries.map((industry) => <label className="choice" key={industry}>
              <input type="checkbox" name="interest" value={industry} checked={interests.includes(industry)} onChange={(event) =>
                setInterests(event.target.checked ? [...interests, industry] : interests.filter((value) => value !== industry))} />
              {industry}
            </label>)}
          </fieldset>}
          {error && <p role="alert">{error}</p>}
          <div className="setup-actions">
            {step > 0 && <button className="button-secondary" type="button" onClick={() => move(step - 1)}>Back</button>}
            <button type="submit">{step === 2 ? (account ? "Save and continue" : "Continue to sign in") : "Continue"}</button>
          </div>
        </form>
        <Link href="/discover">Browse without signing in</Link>
      </section>
    </div>
  );
}
