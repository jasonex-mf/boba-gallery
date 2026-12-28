import type { BobaDrink } from "@/lib/drinks";

/**
 * Words that put a drink under each flavor. They are looked up in its name,
 * ingredients and tags. Only list tastes and textures here, never dietary
 * claims such as "no dairy": people with allergies could rely on those.
 */
const FLAVOR_WORDS = {
  Floral: ["floral", "jasmine", "osmanthus", "gardenia", "champaca"],
  Fruity: [
    "fruity",
    "peach",
    "mango",
    "guava",
    "grape",
    "strawberry",
    "passion fruit",
  ],
  Citrus: ["citrus", "lemon", "lemonade", "grapefruit", "yuzu"],
  Nutty: ["nutty", "pistachio"],
  Roasted: ["roasted", "toasty", "smoky"],
  Creamy: ["creamy", "whipped cream", "puff cream", "cheese"],
  "Brown sugar & caramel": ["brown sugar", "caramel"],
  Chewy: ["chewy", "boba", "bobo", "pearl", "pearls", "mochi", "taro ball"],
} as const satisfies Record<string, readonly string[]>;

export type Flavor = keyof typeof FLAVOR_WORDS;

export const FLAVORS = Object.keys(FLAVOR_WORDS) as Flavor[];

const FLAVOR_PATTERNS = Object.fromEntries(
  FLAVORS.map((flavor) => [
    flavor,
    // Whole words only, so "grape" doesn't match "grapefruit".
    new RegExp(`\\b(${FLAVOR_WORDS[flavor].join("|")})\\b`, "i"),
  ])
) as Record<Flavor, RegExp>;

export function hasFlavor(drink: BobaDrink, flavor: Flavor): boolean {
  return [drink.name, ...drink.ingredients, ...drink.tags].some((text) =>
    FLAVOR_PATTERNS[flavor].test(text)
  );
}
