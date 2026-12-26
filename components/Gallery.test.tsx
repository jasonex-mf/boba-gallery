import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
} from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";
import { Gallery } from "@/components/Gallery";
import { CATEGORIES, DRINKS } from "@/lib/drinks";
import { SHOPS } from "@/lib/shops";

vi.mock("next/navigation", () => import("@/test/mock-navigation"));

function renderAt(url: string) {
  window.history.replaceState(null, "", url);
  render(<Gallery drinks={DRINKS} categories={CATEGORIES} shops={SHOPS} />);
}

const searchBox = () =>
  screen.getByPlaceholderText<HTMLInputElement>(/search drinks/i);
const shopHeadings = () =>
  SHOPS.map((shop) => shop.name).filter((name) =>
    screen.queryByRole("heading", { level: 2, name })
  );

describe("Gallery filters in the URL", () => {
  beforeEach(() => {
    window.history.replaceState(null, "", "/");
  });

  afterEach(cleanup);

  test("starts from the filters in the URL", () => {
    renderAt("/?category=Matcha&shop=molly-tea&q=champaca");

    expect(searchBox().value).toBe("champaca");
    expect(
      screen.getByRole("tab", { name: "Matcha" }).getAttribute("aria-selected")
    ).toBe("true");
    expect(screen.getByRole("combobox").textContent).toContain("Molly Tea");
    expect(shopHeadings()).toEqual(["Molly Tea"]);
    expect(screen.getAllByRole("img")).toHaveLength(1);
  });

  test("typing updates the URL without adding history entries", () => {
    renderAt("/");
    const entries = window.history.length;

    fireEvent.change(searchBox(), { target: { value: "man" } });
    fireEvent.change(searchBox(), { target: { value: "mango" } });

    expect(window.location.search).toBe("?q=mango");
    expect(window.history.length).toBe(entries);
  });

  test("choosing a category keeps the search and adds a history entry", () => {
    renderAt("/?q=jasmine");
    const entries = window.history.length;

    fireEvent.click(screen.getByRole("tab", { name: "Matcha" }));

    expect(window.location.search).toBe("?q=jasmine&category=Matcha");
    expect(window.history.length).toBe(entries + 1);
    expect(
      screen.getByRole("tab", { name: "Matcha" }).getAttribute("aria-selected")
    ).toBe("true");
  });

  test("clearing the last filter leaves a clean address", () => {
    renderAt("/?q=jasmine");

    fireEvent.change(searchBox(), { target: { value: "" } });

    expect(window.location.pathname + window.location.search).toBe("/");
  });

  test("the Back button restores the search text", () => {
    renderAt("/?q=mango");

    act(() => {
      window.history.replaceState(null, "", "/?q=jasmine");
      window.dispatchEvent(new PopStateEvent("popstate"));
    });

    expect(searchBox().value).toBe("jasmine");
  });
});

describe("Gallery shops", () => {
  afterEach(cleanup);

  test("shop headings link to the shop's page", () => {
    renderAt("/");

    expect(
      screen.getByRole("link", { name: "Molly Tea" }).getAttribute("href")
    ).toBe("/shops/molly-tea");
  });

  test("shows when a menu was checked, only for checked shops", () => {
    window.history.replaceState(null, "", "/");
    render(
      <Gallery
        drinks={DRINKS}
        categories={CATEGORIES}
        shops={SHOPS.map((shop) => ({
          ...shop,
          lastVerified: shop.slug === "chagee" ? "2026-12-01" : undefined,
        }))}
      />
    );

    expect(screen.getAllByText(/menu checked/i)).toHaveLength(1);
    expect(screen.getByText("Menu checked December 2026")).toBeDefined();
  });

  test("a single shop's gallery has no shop filter and ignores the shop in the URL", () => {
    window.history.replaceState(null, "", "/shops/chagee?shop=molly-tea");
    const chageeDrinks = DRINKS.filter((drink) => drink.shopSlug === "chagee");
    render(
      <Gallery
        singleShop
        drinks={chageeDrinks}
        categories={CATEGORIES}
        shops={SHOPS.filter((shop) => shop.slug === "chagee")}
      />
    );

    expect(screen.queryByRole("combobox")).toBeNull();
    expect(screen.queryByRole("link", { name: "Chagee" })).toBeNull();
    for (const drink of chageeDrinks) {
      expect(screen.getByRole("heading", { name: drink.name })).toBeDefined();
    }
  });

  test("a category the shop doesn't sell falls back to All", () => {
    window.history.replaceState(null, "", "/shops/gong-cha?category=Matcha");
    const drinks = DRINKS.filter((drink) => drink.shopSlug === "gong-cha");
    render(
      <Gallery
        singleShop
        drinks={drinks}
        categories={["Milk Tea"]}
        shops={SHOPS.filter((shop) => shop.slug === "gong-cha")}
      />
    );

    expect(
      screen.getByRole("tab", { name: "All" }).getAttribute("aria-selected")
    ).toBe("true");
    expect(screen.getAllByRole("img")).toHaveLength(drinks.length);
  });
});
