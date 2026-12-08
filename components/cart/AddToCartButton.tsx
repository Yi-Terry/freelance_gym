"use client";

import { addToCart } from "@/lib/cart-store";
import type { Product } from "@/lib/data";
import { showToast } from "@/lib/toast-store";

export function AddToCartButton({ product }: { product: Product }) {
  return (
    <button
      type="button"
      className="btn btn--outline btn--sm"
      onClick={() => {
        addToCart(product.id);
        showToast(`${product.name} added to cart`);
      }}
    >
      Add to cart
    </button>
  );
}
