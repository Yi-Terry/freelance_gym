import { AddToCartButton } from "@/components/cart/AddToCartButton";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { PRODUCTS, formatPrice } from "@/lib/data";
import { cx } from "@/lib/cx";
import styles from "./Merch.module.css";

export function Merch() {
  return (
    <section id="merch" className="section" aria-labelledby="merch-title">
      <div className="container">
        <SectionHeader
          eyebrow="Shop"
          title="FORGE merchandise"
          titleId="merch-title"
          lead="Rep the gym in and out of the gym. Members save up to 10%."
        />

        <div className="grid grid--4">
          {PRODUCTS.map((product) => (
            <article key={product.id} className={cx("card", styles.product)}>
              {/* Placeholder: replace emoji with product photography via next/image */}
              <div className={styles.media} aria-hidden="true">{product.emoji}</div>
              <div className={styles.body}>
                <h3 className={styles.name}>{product.name}</h3>
                <p className={styles.price}>{formatPrice(product.price)}</p>
                <AddToCartButton product={product} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
