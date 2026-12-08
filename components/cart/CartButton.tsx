"use client";

import { cartCount, useCart } from "@/lib/cart-store";
import { PRODUCTS } from "@/lib/data";
import { showToast } from "@/lib/toast-store";
import styles from "./CartButton.module.css";

export function CartButton() {
  const items = useCart();
  const count = cartCount(items);

  // Prototype: a toast summary stands in for a real cart drawer / checkout.
  const summarize = () => {
    if (!count) return showToast("Your cart is empty");
    const names = items.map((i) => {
      const name = PRODUCTS.find((p) => p.id === i.productId)?.name ?? i.productId;
      return i.quantity > 1 ? `${name} ×${i.quantity}` : name;
    });
    showToast(`Cart: ${names.join(", ")}`);
  };

  return (
    <button
      type="button"
      className={styles.button}
      aria-label={`Cart, ${count} item${count === 1 ? "" : "s"}`}
      onClick={summarize}
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M6 6h15l-1.5 9h-12z" />
        <path d="M6 6 5 3H2" />
        <circle cx="9" cy="20" r="1.5" />
        <circle cx="18" cy="20" r="1.5" />
      </svg>
      {count > 0 && <span className={styles.count} aria-hidden="true">{count}</span>}
    </button>
  );
}
