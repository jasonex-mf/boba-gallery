import { describe, expect, test } from "vitest";
import { DRINK_DETAILS } from "@/lib/drink-details";
import { DRINKS, getVisibleDrinks } from "@/lib/drinks";
import { SHOPS, getShopDrinks } from "@/lib/shops";
import nextConfig from "@/next.config";

const allowedImageHosts = (nextConfig.images?.remotePatterns ?? []).map(
  (pattern) => pattern.hostname
);

describe("drink catalog", () => {
  test("drink ids are unique", () => {
    const ids = DRINKS.map((drink) => drink.id);
    const duplicates = ids.filter((id, index) => ids.indexOf(id) !== index);

    expect(duplicates).toEqual([]);
  });

  test("drink ids are safe to use in a URL", () => {
    for (const { id } of DRINKS) {
      expect(id).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
    }
  });

  test("every photo uses an allowed image host", () => {
    const blocked = DRINKS.filter(
      (drink) =>
        drink.imageUrl &&
        !allowedImageHosts.includes(new URL(drink.imageUrl).hostname)
    ).map((drink) => drink.id);

    expect(blocked).toEqual([]);
  });

  // The gallery covers US menus only, and Chagee's China menu is different.
  test("has no drinks or photos from Chagee China", () => {
    const chinaHost = "img-official-prod-cn.chagee.com";
    const chinaDrinks = DRINKS.filter(
      (drink) =>
        drink.id.startsWith("chagee-cn-") || drink.imageUrl.includes(chinaHost)
    ).map((drink) => drink.id);

    expect(chinaDrinks).toEqual([]);
    expect(allowedImageHosts).not.toContain(chinaHost);
  });

  test("every description is 50 to 90 characters long", () => {
    const wrongLength = DRINKS.filter(
      ({ description }) => description.length < 50 || description.length > 90
    ).map((drink) => drink.id);

    expect(wrongLength).toEqual([]);
  });

  test("every drink has short extra text for its own page", () => {
    expect(Object.keys(DRINK_DETAILS).sort()).toEqual(
      DRINKS.map((drink) => drink.id).sort()
    );
    const wrongLength = Object.entries(DRINK_DETAILS)
      .filter(([, text]) => text.length < 80 || text.length > 160)
      .map(([id]) => id);

    expect(wrongLength).toEqual([]);
  });

  test("matcha drinks are listed under Matcha, not Milk Tea", () => {
    const misplaced = DRINKS.filter(
      ({ ingredients, categories }) =>
        ingredients.some((ingredient) => /matcha/i.test(ingredient)) &&
        (!categories.includes("Matcha") || categories.includes("Milk Tea"))
    ).map((drink) => drink.id);

    expect(misplaced).toEqual([]);
  });

  test("tea lattes and cheese-topped teas are listed under Milk Tea", () => {
    const misplaced = DRINKS.filter(
      ({ name, categories }) =>
        /\btea latte\b|salted cheese/i.test(name) &&
        !categories.includes("Milk Tea")
    ).map((drink) => drink.id);

    expect(misplaced).toEqual([]);
  });

  test("no photo comes from a shop's test server", () => {
    const fromTestServer = DRINKS.filter(
      (drink) =>
        drink.imageUrl && /\btest\b/.test(new URL(drink.imageUrl).hostname)
    ).map((drink) => drink.id);

    expect(fromTestServer).toEqual([]);
  });

  test("every drink belongs to a known shop", () => {
    const slugs: string[] = SHOPS.map((shop) => shop.slug);
    const orphans = DRINKS.filter(
      (drink) => !slugs.includes(drink.shopSlug)
    ).map((drink) => drink.id);

    expect(orphans).toEqual([]);
  });
});

describe("shops", () => {
  test("every shop has at least one drink to show", () => {
    const empty = SHOPS.filter(
      (shop) => getShopDrinks(shop.slug, DRINKS).length === 0
    ).map((shop) => shop.slug);

    expect(empty).toEqual([]);
  });

  test("every shop has a real menu check date that is not in the future", () => {
    for (const { slug, lastVerified } of SHOPS) {
      expect(lastVerified, slug).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      const date = new Date(lastVerified!);
      // Catches dates that don't exist, such as February 30.
      expect(date.toISOString().slice(0, 10), slug).toBe(lastVerified);
      expect(date.getTime(), slug).toBeLessThanOrEqual(Date.now());
    }
  });

  test("slugs are unique and safe to use in a URL", () => {
    const slugs = SHOPS.map((shop) => shop.slug);

    expect(new Set(slugs).size).toBe(slugs.length);
    for (const slug of slugs) {
      expect(slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
    }
  });
});

describe("getVisibleDrinks", () => {
  test("drops discontinued drinks and keeps current and seasonal ones", () => {
    const [drink] = DRINKS;
    const visible = getVisibleDrinks([
      { ...drink, id: "current", status: "current" },
      { ...drink, id: "seasonal", status: "seasonal" },
      { ...drink, id: "discontinued", status: "discontinued" },
    ]);

    expect(visible.map(({ id }) => id)).toEqual(["current", "seasonal"]);
  });
});
