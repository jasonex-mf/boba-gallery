interface ShopRecord {
  /** Used in the shop's page address, so keep it short, lowercase and stable. */
  slug: string;
  name: string;
  website: string;
  /**
   * Date (YYYY-MM-DD) someone last checked the drinks against the shop's US
   * menu. Leave it out until that has really happened.
   */
  lastVerified?: string;
}

/** Listed in the order they appear in the gallery. */
const SHOP_RECORDS = [
  {
    slug: "chagee",
    name: "Chagee",
    website: "https://www.chagee.us/",
  },
  {
    slug: "heytea",
    name: "HeyTea",
    website: "https://www.heytea.com/",
  },
  {
    slug: "molly-tea",
    name: "Molly Tea",
    website: "https://usa.mollytea.com/",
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
