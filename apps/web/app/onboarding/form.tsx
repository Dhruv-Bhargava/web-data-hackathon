"use client";

import { useState } from "react";
import { goals, readIntent, roles } from "../intent";

const portalLabels = {
  student: "Student login",
  founder: "Founder account claim login",
  general: "General login",
};

export function OnboardingForm({
  role, selected,
}: { role?: string | string[]; selected?: string | string[] }) {
  const [portal, setPortal] = useState(readIntent(role, selected)?.portal);

  return (
    <form className="account-form onboarding-form" action="/onboarding" onChange={(event) => {
      const data = new FormData(event.currentTarget);
      const intent = readIntent(String(data.get("role") ?? ""), data.getAll("goal").map(String));
      setPortal(intent?.portal);
    }}>
      <fieldset>
        <legend>Who are you?</legend>
        {roles.map(([key, label]) => (
          <label className="choice" key={key}>
            <input name="role" value={key} type="radio" required defaultChecked={role === key} />
            {label}
          </label>
        ))}
      </fieldset>
      <fieldset aria-describedby="purpose-hint">
        <legend>What do you want to do on NODE0?</legend>
        <p id="purpose-hint" className="purpose-hint">Choose all that apply.</p>
        {goals.map(([key, label]) => (
          <label className="choice" key={key}>
            <input name="goal" value={key} type="checkbox" defaultChecked={Array.isArray(selected) ? selected.includes(key) : selected === key} />
            {label}
          </label>
        ))}
      </fieldset>
      <div className="form-actions">
        <button type="submit">Continue to sign in <span aria-hidden="true">↗</span></button>
        <p aria-live="polite">{portal ? portalLabels[portal] : ""}</p>
      </div>
    </form>
  );
}
