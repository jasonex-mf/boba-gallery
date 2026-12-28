import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CATEGORIES, DRINKS } from "@/lib/drinks";
import {
  SHOPS,
  findShop,
  getMenuCheckedLabel,
  getShopDrinks,
} from "@/lib/shops";
import { Gallery } from "@/components/Gallery";
import { PageShell } from "@/components/PageShell";

// Every shop page is built ahead of time; any other address is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return SHOPS.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/shops/[slug]">): Promise<Metadata> {
  const shop = findShop((await params).slug);
  if (!shop) notFound();

  return {
    title: `${shop.name} drinks | Boba Gallery`,
    description: `Browse boba drinks from ${shop.name}'s US menu.`,
    alternates: { canonical: `/shops/${shop.slug}` },
  };
}

export default async function ShopPage({ params }: PageProps<"/shops/[slug]">) {
  const shop = findShop((await params).slug);
  if (!shop) notFound();

  const drinks = getShopDrinks(shop.slug, DRINKS);
  const menuChecked = getMenuCheckedLabel(shop);

  return (
    <PageShell
      nav={
        <Link
          href="/"
          className="text-sm font-medium text-foreground/80 hover:text-foreground hover:underline"
        >
          ← All shops
        </Link>
      }
    >
      <div className="flex flex-col items-center gap-3 text-center">
        <h1 className="font-heading text-4xl font-bold tracking-tight text-foreground">
          {shop.name}
        </h1>
        <a
          href={shop.website}
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-foreground underline underline-offset-4"
        >
          Visit website
        </a>
        {menuChecked && (
          <p className="text-sm font-medium text-foreground/70">
            {menuChecked}
          </p>
        )}
      </div>

      <Gallery
        singleShop
        drinks={drinks}
        categories={CATEGORIES.filter((category) =>
          drinks.some((drink) => drink.categories.includes(category))
        )}
        shops={[shop]}
      />
    </PageShell>
  );
}
