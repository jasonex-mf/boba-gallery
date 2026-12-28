import type { MetadataRoute } from "next";
import { DRINKS, getVisibleDrinks } from "@/lib/drinks";
import { SHOPS, getShop } from "@/lib/shops";
import { getSiteUrl } from "@/lib/site";

/** Lists every page for search engines, at /sitemap.xml. */
export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();

  return [
    { url: siteUrl },
    ...SHOPS.map((shop) => ({
      url: `${siteUrl}/shops/${shop.slug}`,
      lastModified: shop.lastVerified,
    })),
    ...getVisibleDrinks(DRINKS).map((drink) => ({
      url: `${siteUrl}/drinks/${drink.id}`,
      lastModified: getShop(drink.shopSlug).lastVerified,
    })),
  ];
}
