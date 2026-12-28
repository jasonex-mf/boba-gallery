import { useSyncExternalStore } from "react";

const STORAGE_KEY = "boba-gallery:last-gallery";

/** Remembers the gallery address on screen, filters included, for this tab. */
export function rememberGallery() {
  const { pathname, search } = window.location;
  try {
    window.sessionStorage.setItem(STORAGE_KEY, pathname + search);
  } catch {
    // Storage is blocked, so the way back is the unfiltered home page.
  }
}

function readLastGallery() {
  try {
    return window.sessionStorage.getItem(STORAGE_KEY) ?? "/";
  } catch {
    return "/";
  }
}

// It only changes while a gallery is on screen, never while it is being read.
const subscribe = () => () => {};

/** The last gallery this tab showed, or the home page if there was none. */
export function useLastGallery(): string {
  return useSyncExternalStore(subscribe, readLastGallery, () => "/");
}
