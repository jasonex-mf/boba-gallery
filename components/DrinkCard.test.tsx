import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, test } from "vitest";
import { DrinkCard } from "@/components/DrinkCard";
import { DRINKS } from "@/lib/drinks";

describe("DrinkCard", () => {
  afterEach(cleanup);

  test("labels seasonal drinks", () => {
    render(<DrinkCard drink={{ ...DRINKS[0], status: "seasonal" }} />);

    expect(screen.getByText("Seasonal")).toBeDefined();
  });

  test("does not label current drinks", () => {
    render(<DrinkCard drink={{ ...DRINKS[0], status: "current" }} />);

    expect(screen.queryByText("Seasonal")).toBeNull();
  });

  test("does not show search tags", () => {
    render(<DrinkCard drink={{ ...DRINKS[0], tags: ["hidden-tag"] }} />);

    expect(screen.queryByText(/hidden-tag/)).toBeNull();
  });
});
