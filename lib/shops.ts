import { getVisibleDrinks, type BobaDrink } from "@/lib/drinks";

interface ShopRecord {
  /** Used in the shop's page address, so keep it short, lowercase and stable. */
  slug: string;
  name: string;
  website: string;
  /**
   * Date (YYYY-MM-DD) someone last checked the drinks against the shop's US
   * menu. Never guess it: leave it out until that has really happened. The
   * tests fail until every shop has one, so unchecked menus aren't published.
   */
  lastVerified?: string;
}

/** Listed in the order they appear in the gallery. */
const SHOP_RECORDS = [
  {
    slug: "chagee",
    name: "Chagee",
    website: "https://www.chagee.us/",
    lastVerified: "2026-12-25",
  },
  {
    slug: "gong-cha",
    name: "Gong cha",
    website: "https://www.gong-cha.com/usa/us-en",
    lastVerified: "2026-12-25",
  },
  {
    slug: "happy-lemon",
    name: "Happy Lemon",
    website: "https://www.happylemonusa.com/",
    lastVerified: "2026-12-25",
  },
  {
    slug: "heytea",
    name: "HeyTea",
    website: "https://www.heytea.com/",
    lastVerified: "2026-12-25",
  },
  {
    slug: "kung-fu-tea",
    name: "Kung Fu Tea",
    website: "https://www.kungfutea.com/",
    lastVerified: "2026-12-25",
  },
  {
    slug: "molly-tea",
    name: "Molly Tea",
    website: "https://usa.mollytea.com/",
    lastVerified: "2026-12-25",
  },
] as const satisfies readonly ShopRecord[];

export type ShopSlug = (typeof SHOP_RECORDS)[number]["slug"];

export interface Shop extends ShopRecord {
  slug: ShopSlug;
}

export const SHOPS: readonly Shop[] = SHOP_RECORDS;

const SHOPS_BY_SLUG = Object.fromEntries(
  SHOPS.map((shop) => [shop.slug, shop])
) as Record<ShopSlug, Shop>;

export function getShop(slug: ShopSlug): Shop {
  return SHOPS_BY_SLUG[slug];
}

/** Looks up a shop from untrusted text, such as a page address. */
export function findShop(slug: string): Shop | undefined {
  return SHOPS.find((shop) => shop.slug === slug);
}

/** The drinks to show on a shop's page. */
export function getShopDrinks(
  slug: ShopSlug,
  drinks: BobaDrink[]
): BobaDrink[] {
  return getVisibleDrinks(drinks).filter((drink) => drink.shopSlug === slug);
}

const monthAndYear = new Intl.DateTimeFormat("en-US", {
  month: "long",
  year: "numeric",
  // Dates without a time are read as UTC, so they must be shown in UTC too.
  timeZone: "UTC",
});

/** For example "Menu checked December 2026", or nothing if never checked. */
export function getMenuCheckedLabel({ lastVerified }: Shop) {
  return lastVerified
    ? `Menu checked ${monthAndYear.format(new Date(lastVerified))}`
    : undefined;
}
