import { describe, expect, test } from "vitest";
import { DRINKS } from "@/lib/drinks";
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
});
