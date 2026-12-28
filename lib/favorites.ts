import { useSyncExternalStore } from "react";

const STORAGE_KEY = "boba-gallery:favorites";
const NO_FAVORITES: ReadonlySet<string> = new Set();

const listeners = new Set<() => void>();
let favorites: ReadonlySet<string> | undefined;

function readStorage(): ReadonlySet<string> {
  try {
    const saved: unknown = JSON.parse(
      window.localStorage.getItem(STORAGE_KEY) ?? "[]"
    );
    return new Set(
      Array.isArray(saved) ? saved.filter((id) => typeof id === "string") : []
    );
  } catch {
    // Storage is blocked or the saved text is damaged.
    return NO_FAVORITES;
  }
}

function getFavorites() {
  return (favorites ??= readStorage());
}

function setFavorites(next: ReadonlySet<string>) {
  favorites = next;
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

if (typeof window !== "undefined") {
  // Fires when another tab changes the favorites. The key is null when all
  // storage was cleared.
  window.addEventListener("storage", ({ key }) => {
    if (key === STORAGE_KEY || key === null) setFavorites(readStorage());
  });
}

/** Ids of the visitor's favorite drinks, saved in their browser. */
export function useFavorites(): ReadonlySet<string> {
  return useSyncExternalStore(subscribe, getFavorites, () => NO_FAVORITES);
}

export function toggleFavorite(id: string) {
  const next = new Set(getFavorites());
  if (!next.delete(id)) next.add(id);

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify([...next]));
  } catch {
    // Storage is blocked or full, so favorites last until the page is closed.
  }
  setFavorites(next);
}
