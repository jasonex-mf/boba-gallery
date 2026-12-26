import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, test } from "vitest";
import Home from "@/app/page";
import { DRINKS } from "@/lib/drinks";

describe("home page", () => {
  beforeEach(() => {
    render(<Home />);
  });

  afterEach(cleanup);

  test("shows the title and every drink", () => {
    expect(
      screen.getByRole("heading", { level: 1, name: "Boba Gallery" })
    ).toBeDefined();
    expect(screen.getAllByRole("img")).toHaveLength(
      DRINKS.filter((drink) => drink.imageUrl).length
    );
  });

  test("shows a message when a search matches nothing", () => {
    fireEvent.change(screen.getByPlaceholderText(/search drinks/i), {
      target: { value: "no drink has this name" },
    });

    expect(screen.queryAllByRole("img")).toHaveLength(0);
    expect(screen.getByText("No drinks match that filter yet.")).toBeDefined();
  });
});
