import { afterEach, describe, expect, test, vi } from "vitest";
import { DRINKS, type BobaDrink } from "@/lib/drinks";
import {
  findShop,
  getMenuCheckedLabel,
  getShop,
  getShopDrinks,
} from "@/lib/shops";

describe("findShop", () => {
  test("finds a shop by its slug", () => {
    expect(findShop("molly-tea")?.name).toBe("Molly Tea");
  });

  test("returns nothing for an unknown slug", () => {
    expect(findShop("not-a-shop")).toBeUndefined();
    expect(findShop("toString")).toBeUndefined();
  });
});

describe("getMenuCheckedLabel", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  test.each(["America/Los_Angeles", "UTC", "Pacific/Auckland"])(
    "shows the same month in %s",
    (timeZone) => {
      vi.stubEnv("TZ", timeZone);
      const shop = getShop("chagee");

      expect(getMenuCheckedLabel({ ...shop, lastVerified: "2026-12-01" })).toBe(
        "Menu checked December 2026"
      );
      expect(getMenuCheckedLabel({ ...shop, lastVerified: "2026-12-31" })).toBe(
        "Menu checked December 2026"
      );
    }
  );

  test("gives no label when the menu has not been checked", () => {
    expect(
      getMenuCheckedLabel({ ...getShop("chagee"), lastVerified: undefined })
    ).toBeUndefined();
  });
});

describe("getShopDrinks", () => {
  test("returns only the shop's visible drinks", () => {
    const drink = (overrides: Partial<BobaDrink>): BobaDrink => ({
      ...DRINKS[0],
      shopSlug: "chagee",
      status: "current",
      ...overrides,
    });
    const drinks = [
      drink({ id: "current" }),
      drink({ id: "seasonal", status: "seasonal" }),
      drink({ id: "discontinued", status: "discontinued" }),
      drink({ id: "other-shop", shopSlug: "heytea" }),
    ];

    expect(getShopDrinks("chagee", drinks).map(({ id }) => id)).toEqual([
      "current",
      "seasonal",
    ]);
  });
});
