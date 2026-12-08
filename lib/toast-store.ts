import { useSyncExternalStore } from "react";

/** Minimal global toast store. Swap for a library (e.g. sonner) if needs grow. */

interface ToastState {
  id: number;
  message: string;
}

let state: ToastState | null = null;
let timer: ReturnType<typeof setTimeout> | undefined;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());

export function showToast(message: string, durationMs = 2500) {
  state = { id: Date.now(), message };
  emit();
  clearTimeout(timer);
  timer = setTimeout(() => {
    state = null;
    emit();
  }, durationMs);
}

const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => listeners.delete(l);
};

export function useToast() {
  return useSyncExternalStore(subscribe, () => state, () => null);
}
