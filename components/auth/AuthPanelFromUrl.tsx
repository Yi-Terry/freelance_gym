"use client";

import { useSearchParams } from "next/navigation";
import { isPlanId } from "@/lib/data";
import { AuthPanel } from "./AuthPanel";

/** Supports deep links like /login?tab=signup&plan=12-month from the pricing cards. */
export function AuthPanelFromUrl() {
  const params = useSearchParams();
  const plan = params.get("plan");
  const initialPlan = isPlanId(plan) ? plan : undefined;
  const initialTab = params.get("tab") === "signup" || initialPlan ? "signup" : "login";

  // key: remount with fresh defaults if the user follows another plan link
  return <AuthPanel key={`${initialTab}-${initialPlan}`} initialTab={initialTab} initialPlan={initialPlan} />;
}
