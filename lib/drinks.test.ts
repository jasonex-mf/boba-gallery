import { describe, expect, test } from "vitest";
import { DRINKS, getVisibleDrinks } from "@/lib/drinks";
import { SHOPS } from "@/lib/shops";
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

  test("every photo uses an allowed image host", () => {
    const blocked = DRINKS.filter(
      (drink) =>
        drink.imageUrl &&
        !allowedImageHosts.includes(new URL(drink.imageUrl).hostname)
    ).map((drink) => drink.id);

    expect(blocked).toEqual([]);
  });

  test("has no drinks or photos from Chagee China", () => {
    const chinaHost = "img-official-prod-cn.chagee.com";
    const chinaDrinks = DRINKS.filter(
      (drink) =>
        drink.id.startsWith("chagee-cn-") || drink.imageUrl.includes(chinaHost)
    ).map((drink) => drink.id);

    expect(chinaDrinks).toEqual([]);
    expect(allowedImageHosts).not.toContain(chinaHost);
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
