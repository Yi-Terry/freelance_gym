import type { Metadata } from "next";
import { Suspense } from "react";
import { AuthPanel } from "@/components/auth/AuthPanel";
import { AuthPanelFromUrl } from "@/components/auth/AuthPanelFromUrl";
import { SectionHeader } from "@/components/ui/SectionHeader";

export const metadata: Metadata = {
  title: "Member Account",
  description: "Sign in to your FORGE Fitness account or create a new one.",
};

export default function LoginPage() {
  return (
    <section className="section" style={{ paddingTop: "var(--space-16)" }}>
      <div className="container">
        <SectionHeader
          as="h1"
          center
          eyebrow="Account"
          title="Member account"
          titleId="account-title"
          lead="Sign in to book classes and sessions, or create a new account."
        />
        {/* Reading ?tab needs the request URL, so it sits in a Suspense
            boundary; the default panel is prerendered as the fallback. */}
        <Suspense fallback={<AuthPanel />}>
          <AuthPanelFromUrl />
        </Suspense>
      </div>
    </section>
  );
}
