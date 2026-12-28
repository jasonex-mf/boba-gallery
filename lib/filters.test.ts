import { describe, expect, test } from "vitest";
import type { BobaDrink } from "@/lib/drinks";
import {
  DEFAULT_FILTERS,
  applyFilters,
  readFilters,
  writeFilters,
  type Filters,
} from "@/lib/filters";

function drink(overrides: Partial<BobaDrink>): BobaDrink {
  return {
    id: "drink",
    name: "Drink",
    categories: ["Milk Tea"],
    description: "",
    imageUrl: "",
    ingredients: [],
    tags: [],
    status: "current",
    shopSlug: "chagee",
    menuUrl: "https://www.chagee.us/",
    ...overrides,
  };
}

describe("reading and writing filters", () => {
  test("filters survive a round trip through the URL", () => {
    const filters: Filters = {
      category: "Milk Tea",
      shop: "molly-tea",
      flavor: "Brown sugar & caramel",
      favoritesOnly: true,
      query: "jasmine & peach",
    };
    const url = writeFilters(new URLSearchParams(), filters).toString();

    expect(readFilters(new URLSearchParams(url))).toEqual(filters);
  });

  test("an empty URL gives the default filters", () => {
    expect(readFilters(new URLSearchParams())).toEqual(DEFAULT_FILTERS);
  });

  test("unknown values fall back to All", () => {
    const params = new URLSearchParams("category=Soup&shop=not-a-shop&flavor=Soap");

    expect(readFilters(params)).toEqual(DEFAULT_FILTERS);
  });

  test("default values are left out of the URL", () => {
    const params = new URLSearchParams("category=Matcha&shop=chagee&q=lime");

    expect(writeFilters(params, DEFAULT_FILTERS).toString()).toBe("");
  });

  test("a search of only spaces is left out of the URL", () => {
    const params = writeFilters(new URLSearchParams(), {
      ...DEFAULT_FILTERS,
      query: "  ",
    });

    expect(params.toString()).toBe("");
  });

  test("other parameters are kept and the input is not changed", () => {
    const params = new URLSearchParams("ref=newsletter");
    const written = writeFilters(params, { ...DEFAULT_FILTERS, query: "lime" });

    expect(written.toString()).toBe("ref=newsletter&q=lime");
    expect(params.toString()).toBe("ref=newsletter");
  });
});

describe("applyFilters", () => {
  const drinks = [
    drink({ id: "a", categories: ["Matcha", "Milk Tea"], shopSlug: "chagee" }),
    drink({ id: "b", categories: ["Matcha"], shopSlug: "molly-tea" }),
    drink({
      id: "c",
      categories: ["Fruit Tea"],
      shopSlug: "molly-tea",
      ingredients: ["Mango"],
    }),
  ];
  const idsFor = (filters: Partial<Filters>) =>
    applyFilters(drinks, { ...DEFAULT_FILTERS, ...filters }).map(
      ({ id }) => id
    );

  test("default filters keep every drink", () => {
    expect(idsFor({})).toEqual(["a", "b", "c"]);
  });

  test("filters by category, including secondary categories", () => {
    expect(idsFor({ category: "Milk Tea" })).toEqual(["a"]);
  });

  test("filters by shop", () => {
    expect(idsFor({ shop: "molly-tea" })).toEqual(["b", "c"]);
  });

  test("searches ingredients and shop names, ignoring case and spaces", () => {
    expect(idsFor({ query: " MANGO " })).toEqual(["c"]);
    expect(idsFor({ query: "molly" })).toEqual(["b", "c"]);
  });

  test("search ignores extra spaces between words", () => {
    const slush = drink({ id: "slush", name: "Taro Slush" });

    expect(
      applyFilters([slush], { ...DEFAULT_FILTERS, query: "taro  slush" })
    ).toEqual([slush]);
  });

  test("search finds every word in any order", () => {
    const matcha = drink({ id: "matcha", name: "White Champaca Matcha" });
    const search = (query: string) =>
      applyFilters([matcha], { ...DEFAULT_FILTERS, query });

    expect(search("matcha champaca")).toEqual([matcha]);
    expect(search("matcha mango")).toEqual([]);
  });

  test("filters by flavor", () => {
    expect(idsFor({ flavor: "Fruity" })).toEqual(["c"]);
  });

  test("flavors match whole words only", () => {
    const grapefruit = drink({ name: "Grapefruit Tea" });
    const filterBy = (flavor: Filters["flavor"]) =>
      applyFilters([grapefruit], { ...DEFAULT_FILTERS, flavor });

    expect(filterBy("Citrus")).toEqual([grapefruit]);
    expect(filterBy("Fruity")).toEqual([]);
  });

  test("filters by favorites", () => {
    const filters = { ...DEFAULT_FILTERS, favoritesOnly: true };

    expect(applyFilters(drinks, filters, new Set(["b"]))).toEqual([drinks[1]]);
    expect(applyFilters(drinks, filters)).toEqual([]);
  });

  test("search treats curly and straight apostrophes the same", () => {
    const straight = drink({ id: "straight", name: "Earl Grey with 3 J's" });
    const curly = drink({ id: "curly", name: "Earl Grey with 3 J\u2019s" });

    for (const query of ["3 j's", "3 j\u2019s"]) {
      expect(
        applyFilters([straight, curly], { ...DEFAULT_FILTERS, query })
      ).toEqual([straight, curly]);
    }
  });

  test("combines all filters", () => {
    expect(
      idsFor({ category: "Matcha", shop: "molly-tea", query: "drink" })
    ).toEqual(["b"]);
    expect(idsFor({ category: "Matcha", query: "mango" })).toEqual([]);
  });
});
