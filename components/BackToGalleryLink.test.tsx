import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";
import { BackToGalleryLink } from "@/components/BackToGalleryLink";
import { Gallery } from "@/components/Gallery";
import { CATEGORIES, DRINKS } from "@/lib/drinks";
import { SHOPS } from "@/lib/shops";

vi.mock("next/navigation", () => import("@/test/mock-navigation"));

function renderGalleryAt(url: string) {
  window.history.replaceState(null, "", url);
  render(<Gallery drinks={DRINKS} categories={CATEGORIES} shops={SHOPS} />);
}

function backAddress() {
  cleanup();
  render(<BackToGalleryLink />);
  return screen.getByRole("link").getAttribute("href");
}

describe("BackToGalleryLink", () => {
  beforeEach(() => window.sessionStorage.clear());
  afterEach(cleanup);

  test("goes to the home page when no gallery was open", () => {
    expect(backAddress()).toBe("/");
  });

  test("keeps the search and filters that were on", () => {
    renderGalleryAt("/");
    fireEvent.change(screen.getByPlaceholderText(/search drinks/i), {
      target: { value: "mango" },
    });
    fireEvent.click(screen.getByRole("tab", { name: "Fruit Tea" }));

    expect(backAddress()).toBe("/?q=mango&category=Fruit+Tea");
  });

  test("goes back to a shop's page if that's where the visitor was", () => {
    renderGalleryAt("/shops/chagee?flavor=Citrus");

    expect(backAddress()).toBe("/shops/chagee?flavor=Citrus");
  });

  test("forgets filters that were cleared", () => {
    renderGalleryAt("/?q=mango");
    fireEvent.click(screen.getByRole("button", { name: "Clear filters" }));

    expect(backAddress()).toBe("/");
  });
});
