import { CATEGORIES, type BobaDrink, type DrinkCategory } from "@/lib/drinks";
import { SHOPS, getShop, type ShopSlug } from "@/lib/shops";

export interface Filters {
  category: DrinkCategory | "All";
  shop: ShopSlug | "All";
  query: string;
}

export const DEFAULT_FILTERS: Filters = {
  category: "All",
  shop: "All",
  query: "",
};

/** Reads filters from the URL. Unknown categories and shops become "All". */
export function readFilters(params: Pick<URLSearchParams, "get">): Filters {
  const category = params.get("category");
  const shop = params.get("shop");

  return {
    category: CATEGORIES.find((known) => known === category) ?? "All",
    shop: SHOPS.find((known) => known.slug === shop)?.slug ?? "All",
    query: params.get("q") ?? "",
  };
}

/** Returns a copy of the URL parameters with the filters applied to it. */
export function writeFilters(
  params: URLSearchParams,
  filters: Filters
): URLSearchParams {
  const next = new URLSearchParams(params);
  const values = {
    category: filters.category === "All" ? "" : filters.category,
    shop: filters.shop === "All" ? "" : filters.shop,
    q: filters.query.trim(),
  };

  for (const [name, value] of Object.entries(values)) {
    if (value) {
      next.set(name, value);
    } else {
      next.delete(name);
    }
  }
  return next;
}

/** Ignores case, extra spaces and the curly apostrophes phones type. */
function normalizeText(text: string): string {
  return text
    .trim()
    .toLowerCase()
    .replace(/\s+/g, " ")
    .replace(/[\u2018\u2019]/g, "'");
}

export function applyFilters(
  drinks: BobaDrink[],
  { category, shop, query }: Filters
): BobaDrink[] {
  const normalizedQuery = normalizeText(query);

  return drinks.filter((drink) => {
    if (category !== "All" && !drink.categories.includes(category)) {
      return false;
    }
    if (shop !== "All" && drink.shopSlug !== shop) {
      return false;
    }
    const searchableText = [
      drink.name,
      drink.description,
      getShop(drink.shopSlug).name,
      ...drink.ingredients,
      ...drink.tags,
    ].join(" ");
    return normalizeText(searchableText).includes(normalizedQuery);
  });
}
