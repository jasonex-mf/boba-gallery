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
    expect(
      screen.getByRole("combobox", { name: "Shop" }).textContent
    ).toContain("Molly Tea");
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

describe("Gallery actions", () => {
  beforeEach(() => {
    window.localStorage.clear();
    window.dispatchEvent(new StorageEvent("storage", { key: null }));
  });

  afterEach(cleanup);

  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }));

  test("the search box has a label", () => {
    renderAt("/");

    expect(screen.getByLabelText("Search drinks and shops")).toBe(searchBox());
  });

  test("saves favorites and shows only those", () => {
    renderAt("/");

    click("My favorites");
    expect(screen.getByText(/no favorites here yet/i)).toBeDefined();
    click("My favorites");

    click(`Save ${DRINKS[0].name} to favorites`);
    expect(window.localStorage.getItem("boba-gallery:favorites")).toBe(
      JSON.stringify([DRINKS[0].id])
    );

    click("My favorites");
    expect(window.location.search).toBe("?favorites=1");
    expect(screen.getAllByRole("img")).toHaveLength(1);
  });

  test("a flavor can be chosen and reset from its dropdown", async () => {
    renderAt("/");
    const flavorSelect = () => screen.getByRole("combobox", { name: "Flavor" });
    const choose = async (name: string) => {
      fireEvent.click(flavorSelect());
      const option = await screen.findByRole("option", { name });
      fireEvent.pointerDown(option, { pointerType: "mouse" });
      fireEvent.click(option);
    };

    await choose("Nutty");
    expect(window.location.search).toBe("?flavor=Nutty");
    expect(flavorSelect().textContent).toContain("Nutty");

    await choose("All flavors");
    expect(window.location.search).toBe("");
  });

  test("only dropdowns with a choice made are highlighted", () => {
    renderAt("/?flavor=Nutty");
    const isHighlighted = (name: string) =>
      screen
        .getByRole("combobox", { name })
        .classList.contains("bg-primary");

    expect(isHighlighted("Flavor")).toBe(true);
    expect(isHighlighted("Shop")).toBe(false);

    click("Clear filters");
    expect(isHighlighted("Flavor")).toBe(false);
  });

  test("clears every filter at once", () => {
    renderAt("/?q=nothing-matches&category=Matcha&flavor=Nutty&shop=chagee");

    click("Clear filters");

    expect(window.location.search).toBe("");
    expect(searchBox().value).toBe("");
    expect(shopHeadings()).toHaveLength(SHOPS.length);
    expect(screen.queryByRole("button", { name: "Clear filters" })).toBeNull();
  });

  test("Surprise me opens a drink that matches the filters", () => {
    renderAt("/?category=Matcha&shop=kung-fu-tea");

    click("Surprise me");

    const id = window.location.pathname.replace("/drinks/", "");
    const drink = DRINKS.find((known) => known.id === id);
    expect(drink?.shopSlug).toBe("kung-fu-tea");
    expect(drink?.categories).toContain("Matcha");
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

    expect(screen.queryByRole("combobox", { name: "Shop" })).toBeNull();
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
