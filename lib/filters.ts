import { CATEGORIES, type BobaDrink, type DrinkCategory } from "@/lib/drinks";
import { FLAVORS, hasFlavor, type Flavor } from "@/lib/flavors";
import { SHOPS, getShop, type ShopSlug } from "@/lib/shops";

export interface Filters {
  category: DrinkCategory | "All";
  shop: ShopSlug | "All";
  flavor: Flavor | "All";
  /** Show only the visitor's favorite drinks. */
  favoritesOnly: boolean;
  query: string;
}

export const DEFAULT_FILTERS: Filters = {
  category: "All",
  shop: "All",
  flavor: "All",
  favoritesOnly: false,
  query: "",
};

/** Reads filters from the URL. Unknown categories, shops and flavors become "All". */
export function readFilters(params: Pick<URLSearchParams, "get">): Filters {
  const category = params.get("category");
  const shop = params.get("shop");
  const flavor = params.get("flavor");

  return {
    category: CATEGORIES.find((known) => known === category) ?? "All",
    shop: SHOPS.find((known) => known.slug === shop)?.slug ?? "All",
    flavor: FLAVORS.find((known) => known === flavor) ?? "All",
    favoritesOnly: params.get("favorites") === "1",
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
    flavor: filters.flavor === "All" ? "" : filters.flavor,
    favorites: filters.favoritesOnly ? "1" : "",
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

/** A search finds drinks that contain every word, in any order. */
export function applyFilters(
  drinks: BobaDrink[],
  { category, shop, flavor, favoritesOnly, query }: Filters,
  favorites: ReadonlySet<string> = new Set()
): BobaDrink[] {
  const words = normalizeText(query).split(" ");

  return drinks.filter((drink) => {
    if (category !== "All" && !drink.categories.includes(category)) {
      return false;
    }
    if (shop !== "All" && drink.shopSlug !== shop) {
      return false;
    }
    if (flavor !== "All" && !hasFlavor(drink, flavor)) {
      return false;
    }
    if (favoritesOnly && !favorites.has(drink.id)) {
      return false;
    }
    const searchableText = normalizeText(
      [
        drink.name,
        drink.description,
        getShop(drink.shopSlug).name,
        ...drink.ingredients,
        ...drink.tags,
      ].join(" ")
    );
    return words.every((word) => searchableText.includes(word));
  });
}
