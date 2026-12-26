import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";
import Home from "@/app/page";
import { DRINKS } from "@/lib/drinks";

vi.mock("next/navigation", () => import("@/test/mock-navigation"));

vi.mock("@/lib/drinks", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/lib/drinks")>();
  return {
    ...actual,
    DRINKS: [
      ...actual.DRINKS,
      {
        ...actual.DRINKS[0],
        id: "discontinued-fixture",
        name: "Discontinued Fixture",
        status: "discontinued",
      },
    ],
  };
});

describe("home page", () => {
  beforeEach(() => {
    window.history.replaceState(null, "", "/");
    render(<Home />);
  });

  afterEach(cleanup);

  test("shows the title and a photo for every visible drink", () => {
    expect(
      screen.getByRole("heading", { level: 1, name: "Boba Gallery" })
    ).toBeDefined();
    expect(screen.getAllByRole("img")).toHaveLength(
      DRINKS.filter(
        (drink) => drink.imageUrl && drink.status !== "discontinued"
      ).length
    );
  });

  test("hides discontinued drinks", () => {
    expect(screen.queryByText("Discontinued Fixture")).toBeNull();
  });

  test("groups drinks under shop names", () => {
    for (const name of ["Chagee", "HeyTea", "Molly Tea"]) {
      expect(screen.getByRole("heading", { level: 2, name })).toBeDefined();
    }
  });

  test("shows a message when a search matches nothing", () => {
    fireEvent.change(screen.getByPlaceholderText(/search drinks/i), {
      target: { value: "no drink has this name" },
    });

    expect(screen.queryAllByRole("img")).toHaveLength(0);
    expect(screen.getByText("No drinks match that filter yet.")).toBeDefined();
  });

  test("finds drinks by shop name", () => {
    fireEvent.change(screen.getByPlaceholderText(/search drinks/i), {
      target: { value: "molly tea" },
    });

    expect(screen.getByRole("heading", { name: "Molly Tea" })).toBeDefined();
    expect(screen.queryByRole("heading", { name: "Chagee" })).toBeNull();
  });
});
