import Link from "next/link";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { PLANS, formatPrice } from "@/lib/data";
import { cx } from "@/lib/cx";
import styles from "./PricingPlans.module.css";

export function PricingPlans() {
  return (
    <section id="plans" className="section section--alt" aria-labelledby="plans-title">
      <div className="container">
        <SectionHeader
          center
          eyebrow="Sign up"
          title="Choose your plan"
          titleId="plans-title"
          lead="Every membership includes all locations, unlimited classes, and a free intro session with a coach."
        />

        <div className="grid grid--3">
          {PLANS.map((plan) => (
            <article key={plan.id} className={cx("card", styles.plan, plan.featured && styles.featured)}>
              {plan.featured && <span className={styles.badge}>Most popular</span>}
              <h3 className={styles.name}>{plan.name}</h3>
              <p className="text-muted">{plan.blurb}</p>
              <p className={styles.price}>
                {formatPrice(plan.monthlyPrice)}
                <small>/mo</small>
              </p>
              <p className={styles.billing}>{plan.billing}</p>
              <ul className={styles.features}>
                {plan.features.map((f) => <li key={f}>{f}</li>)}
              </ul>
              <Link
                href={`/login?tab=signup&plan=${plan.id}`}
                className={cx("btn btn--block", plan.featured ? "btn--primary" : "btn--outline")}
              >
                Choose {plan.name}
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
