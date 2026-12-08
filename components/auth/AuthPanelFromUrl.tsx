"use client";

import { useSearchParams } from "next/navigation";
import { AuthPanel } from "./AuthPanel";

/** Supports deep links like /login?tab=signup (used by "Join now" and "Book a session"). */
export function AuthPanelFromUrl() {
  const initialTab = useSearchParams().get("tab") === "signup" ? "signup" : "login";
  // key: remount with the right tab if the user follows another link to this page
  return <AuthPanel key={initialTab} initialTab={initialTab} />;
}
