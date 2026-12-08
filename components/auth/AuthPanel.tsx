"use client";

import { useActionState, useState } from "react";
import { signIn, signUp, type AuthState } from "@/app/login/actions";
import { Tabs } from "@/components/ui/Tabs";
import { LOCATION_NAMES, PLANS, formatPrice, type PlanId } from "@/lib/data";
import { Field } from "./Field";
import styles from "./AuthPanel.module.css";

export type AuthTab = "login" | "signup";

const TABS = [
  { value: "login", label: "Sign in" },
  { value: "signup", label: "Create account" },
] as const;

const tabId = (t: AuthTab) => `auth-tab-${t}`;
const panelId = (t: AuthTab) => `auth-panel-${t}`;
const INITIAL: AuthState = { status: "idle" };

interface Props {
  initialTab?: AuthTab;
  initialPlan?: PlanId;
}

export function AuthPanel({ initialTab = "login", initialPlan = "6-month" }: Props) {
  const [tab, setTab] = useState<AuthTab>(initialTab);

  return (
    <div className={styles.auth}>
      <Tabs label="Account options" items={TABS} selected={tab} onSelect={setTab} tabId={tabId} panelId={panelId} className={styles.tabs} />

      <div className="card" role="tabpanel" id={panelId("login")} aria-labelledby={tabId("login")} hidden={tab !== "login"}>
        <SignInForm />
      </div>
      <div className="card" role="tabpanel" id={panelId("signup")} aria-labelledby={tabId("signup")} hidden={tab !== "signup"}>
        <SignUpForm initialPlan={initialPlan} />
      </div>
    </div>
  );
}

function SignInForm() {
  const [state, action, pending] = useActionState(signIn, INITIAL);
  const errors = state.status === "error" ? state.fieldErrors : {};
  const values = state.status === "error" ? state.values : {};

  return (
    <form action={action} className={styles.form}>
      <Field id="login-email" label="Email" error={errors.email}>
        {(aria) => <input {...aria} className="input" id="login-email" name="email" type="email" autoComplete="email" required defaultValue={values.email} />}
      </Field>
      <Field id="login-password" label="Password" error={errors.password}>
        {(aria) => <input {...aria} className="input" id="login-password" name="password" type="password" autoComplete="current-password" required />}
      </Field>

      <div className={styles.row}>
        <label className={styles.checkbox}>
          <input type="checkbox" name="remember" /> Remember me
        </label>
        {/* TODO: password reset flow */}
        <a href="#">Forgot password?</a>
      </div>

      <button className="btn btn--primary btn--block" type="submit" disabled={pending}>
        {pending ? "Signing in…" : "Sign in"}
      </button>
      <Status state={state} />
    </form>
  );
}

function SignUpForm({ initialPlan }: { initialPlan: PlanId }) {
  const [state, action, pending] = useActionState(signUp, INITIAL);
  const errors = state.status === "error" ? state.fieldErrors : {};
  const values = state.status === "error" ? state.values : {};
  const selectedPlan = values.plan ?? initialPlan;

  return (
    // key resets uncontrolled inputs to the server-echoed values after an error
    <form action={action} className={styles.form} key={state.status === "error" ? JSON.stringify(values) : "fresh"}>
      <fieldset className={styles.planPicker}>
        <legend>Membership plan</legend>
        {PLANS.map((p) => (
          <div key={p.id}>
            <input type="radio" name="plan" id={`plan-${p.id}`} value={p.id} defaultChecked={p.id === selectedPlan} />
            <label htmlFor={`plan-${p.id}`}>
              <strong>{p.name}</strong>
              {formatPrice(p.monthlyPrice)}/mo
            </label>
          </div>
        ))}
      </fieldset>
      {errors.plan && <span className={styles.error}>{errors.plan}</span>}

      <Field id="signup-name" label="Full name" error={errors.name}>
        {(aria) => <input {...aria} className="input" id="signup-name" name="name" autoComplete="name" required minLength={2} defaultValue={values.name} />}
      </Field>
      <Field id="signup-email" label="Email" error={errors.email}>
        {(aria) => <input {...aria} className="input" id="signup-email" name="email" type="email" autoComplete="email" required defaultValue={values.email} />}
      </Field>
      <Field id="signup-location" label="Home location" error={errors.location}>
        {(aria) => (
          <select {...aria} className="input" id="signup-location" name="location" required defaultValue={values.location ?? ""}>
            <option value="" disabled>Select a location</option>
            {LOCATION_NAMES.map((n) => <option key={n}>{n}</option>)}
          </select>
        )}
      </Field>
      <Field id="signup-password" label="Password" hint="At least 8 characters." error={errors.password}>
        {(aria) => <input {...aria} className="input" id="signup-password" name="password" type="password" autoComplete="new-password" required minLength={8} />}
      </Field>

      <label className={styles.checkbox}>
        <input type="checkbox" name="terms" required aria-invalid={errors.terms ? true : undefined} /> I agree to the membership terms
      </label>
      {errors.terms && <span className={styles.error}>{errors.terms}</span>}

      <button className="btn btn--primary btn--block" type="submit" disabled={pending}>
        {pending ? "Creating account…" : "Continue to payment"}
      </button>
      <Status state={state} />
    </form>
  );
}

function Status({ state }: { state: AuthState }) {
  return (
    <p role="status" className={state.status === "success" ? styles.success : styles.statusEmpty}>
      {state.status === "success" ? state.message : state.status === "error" ? state.message : null}
    </p>
  );
}
