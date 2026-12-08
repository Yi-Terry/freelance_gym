"use server";

import { isPlanId, LOCATION_NAMES } from "@/lib/data";

/**
 * Server Actions for the account forms.
 *
 * PROTOTYPE: these validate input and return a message, but do not create
 * sessions or store users. Wire them to a real auth provider (Auth.js,
 * Clerk, Supabase, etc.) and Stripe Checkout before launch. Never trust
 * client-side validation alone — keep validating here.
 */

export type FieldErrors = Partial<Record<string, string>>;

export type AuthState =
  | { status: "idle" }
  | { status: "error"; message?: string; fieldErrors: FieldErrors; values: Record<string, string> }
  | { status: "success"; message: string };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_PASSWORD = 8;

const str = (fd: FormData, key: string) => {
  const v = fd.get(key);
  return typeof v === "string" ? v.trim() : "";
};

export async function signIn(_prev: AuthState, formData: FormData): Promise<AuthState> {
  const email = str(formData, "email");
  const password = str(formData, "password");

  const fieldErrors: FieldErrors = {};
  if (!EMAIL_RE.test(email)) fieldErrors.email = "Enter a valid email address.";
  if (!password) fieldErrors.password = "Enter your password.";

  if (Object.keys(fieldErrors).length) {
    return { status: "error", fieldErrors, values: { email } };
  }

  // TODO: verify credentials with your auth provider and set a session cookie.
  return { status: "success", message: "Prototype: sign-in accepted. Connect this to your auth provider." };
}

export async function signUp(_prev: AuthState, formData: FormData): Promise<AuthState> {
  const values = {
    plan: str(formData, "plan"),
    name: str(formData, "name"),
    email: str(formData, "email"),
    location: str(formData, "location"),
  };
  const password = str(formData, "password");
  const terms = formData.get("terms") === "on";

  const fieldErrors: FieldErrors = {};
  if (!isPlanId(values.plan)) fieldErrors.plan = "Choose a membership plan.";
  if (values.name.length < 2) fieldErrors.name = "Enter your full name.";
  if (!EMAIL_RE.test(values.email)) fieldErrors.email = "Enter a valid email address.";
  if (!LOCATION_NAMES.includes(values.location)) fieldErrors.location = "Choose a home location.";
  if (password.length < MIN_PASSWORD) fieldErrors.password = `Use at least ${MIN_PASSWORD} characters.`;
  if (!terms) fieldErrors.terms = "You must accept the membership terms.";

  if (Object.keys(fieldErrors).length) {
    return { status: "error", fieldErrors, values };
  }

  // TODO: create the user, then redirect to Stripe Checkout for the chosen plan.
  return {
    status: "success",
    message: `Prototype: account created for the ${values.plan} plan. Next step would be payment (e.g. Stripe Checkout).`,
  };
}
