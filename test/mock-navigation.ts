import { useMemo, useSyncExternalStore } from "react";

/**
 * Stand-in for next/navigation in component tests. Like Next.js, it updates
 * useSearchParams when the page calls history.pushState or replaceState.
 * router.push only changes the address; it doesn't load the new page.
 *
 *   vi.mock("next/navigation", () => import("@/test/mock-navigation"));
 */
const listeners = new Set<() => void>();
const notify = () => listeners.forEach((listener) => listener());

for (const method of ["pushState", "replaceState"] as const) {
  const original = window.history[method].bind(window.history);
  window.history[method] = (...args) => {
    original(...args);
    notify();
  };
}
window.addEventListener("popstate", notify);

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

const router = {
  push: (url: string) => window.history.pushState(null, "", url),
};

export function useRouter() {
  return router;
}

export function useSearchParams() {
  const search = useSyncExternalStore(subscribe, () => window.location.search);
  return useMemo(() => new URLSearchParams(search), [search]);
}
