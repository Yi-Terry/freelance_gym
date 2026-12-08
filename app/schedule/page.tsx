import type { Metadata } from "next";
import { ScheduleBoard } from "@/components/schedule/ScheduleBoard";
import { PageHero } from "@/components/ui/PageHero";
import { CLASSES } from "@/lib/data";

export const metadata: Metadata = {
  title: "Class Schedule",
  description: "Weekly class schedule. Filter by day and class type.",
};

export default function SchedulePage() {
  // In production, fetch from the booking system here (server-side) and pass it down.
  const classes = CLASSES;

  return (
    <>
      <PageHero
        eyebrow="Schedule"
        title="Class schedule"
        lead="Pick a day, filter by class type, and reserve your spot. Classes open for booking 7 days in advance."
      />
      <section className="section" style={{ paddingTop: "var(--space-8)" }} aria-label="Weekly classes">
        <div className="container">
          <ScheduleBoard classes={classes} />
        </div>
      </section>
    </>
  );
}
