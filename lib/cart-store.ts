import { useSyncExternalStore } from "react";

/**
 * Prototype cart persisted to localStorage.
 * Replace with Shopify / Stripe (or a server-side cart) for production.
 */

export interface CartItem {
  productId: string;
  quantity: number;
}

const STORAGE_KEY = "forge-cart";
const EMPTY: CartItem[] = [];

const listeners = new Set<() => void>();
let cache: { raw: string | null; items: CartItem[] } = { raw: null, items: EMPTY };

function read(): CartItem[] {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (raw === cache.raw) return cache.items; // stable reference for React
  let items: CartItem[] = EMPTY;
  try {
    const parsed = raw ? JSON.parse(raw) : EMPTY;
    if (Array.isArray(parsed)) items = parsed;
  } catch {
    /* corrupted storage — fall back to empty cart */
  }
  cache = { raw, items };
  return items;
}

function write(items: CartItem[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  // Keep multiple tabs in sync
  const onStorage = (e: StorageEvent) => e.key === STORAGE_KEY && listener();
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

export function useCart() {
  return useSyncExternalStore(subscribe, read, () => EMPTY);
}

export function addToCart(productId: string) {
  const items = read();
  const existing = items.find((i) => i.productId === productId);
  write(
    existing
      ? items.map((i) => (i.productId === productId ? { ...i, quantity: i.quantity + 1 } : i))
      : [...items, { productId, quantity: 1 }],
  );
}

export const cartCount = (items: CartItem[]) => items.reduce((n, i) => n + i.quantity, 0);
