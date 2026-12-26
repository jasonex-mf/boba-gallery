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
