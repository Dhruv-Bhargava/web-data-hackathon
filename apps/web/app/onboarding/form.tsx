"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { goals, intentQuery, readIntent, roles } from "../intent";
import { SetupGraph } from "./graph";

const steps = ["Profile", "Role", "Purpose"];

export function OnboardingForm({ role, selected, editing, signInError }: {
  role?: string | string[]; selected?: string | string[]; editing: boolean; signInError: boolean;
}) {
  const router = useRouter();
  const heading = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);
  const initialRole = roles.find(([key]) => key === role)?.[0] ?? "";
  const [step, setStep] = useState(editing ? (initialRole ? 2 : 1) : 0);
  const [name, setName] = useState("");
  const [affiliation, setAffiliation] = useState("");
  const [currentRole, setRole] = useState<string>(initialRole);
  const [selectedGoals, setGoals] = useState<string[]>(Array.isArray(selected) ? selected : selected ? [selected] : []);
  const [error, setError] = useState("");
  const roleLabel = roles.find(([key]) => key === currentRole)?.[1];
  const intent = readIntent(currentRole, selectedGoals);
  const [title, description] = [
    ["Make it yours", "Preview a profile with your name and college or company."],
    ["Who are you?", "Choose the role that best describes you."],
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
        {signInError && <p role="alert">Sign-in could not be completed. Please try again.</p>}
        <form className="setup-form account-form" onSubmit={advance}>
          {step === 0 && <>
            <label>Display name <input autoComplete="name" maxLength={48} value={name} onChange={(event) => setName(event.target.value)} /></label>
            <label>College or company <input autoComplete="organization" maxLength={64} value={affiliation} onChange={(event) => setAffiliation(event.target.value)} /></label>
            <p className="setup-hint">Both fields are optional and used for this preview.</p>
          </>}
          {step === 1 && <fieldset aria-label="Who are you?">
            {roles.map(([key, label]) => <label className="choice" key={key}>
              <input name="role" type="radio" value={key} checked={currentRole === key} required onChange={() => setRole(key)} />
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
          {error && <p role="alert">{error}</p>}
          <div className="setup-actions">
            {step > 0 && <button className="button-secondary" type="button" onClick={() => move(step - 1)}>Back</button>}
            <button type="submit">{step === 2 ? "Continue to sign in" : "Continue"}</button>
          </div>
        </form>
        <Link href="/discover">Browse without signing in</Link>
      </section>
    </div>
  );
}
