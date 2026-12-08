import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";

export default function NotFound() {
  return (
    <>
      <PageHero eyebrow="404" title="Page not found" lead="That page skipped leg day. Let’s get you back on track." />
      <div className="container" style={{ paddingBottom: "var(--space-24)" }}>
        <Link href="/" className="btn btn--primary">Back to home</Link>
      </div>
    </>
  );
}
