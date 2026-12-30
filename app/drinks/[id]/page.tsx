import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DRINK_DETAILS } from "@/lib/drink-details";
import { DRINKS, getVisibleDrinks } from "@/lib/drinks";
import { FLAVORS, hasFlavor } from "@/lib/flavors";
import { getShop } from "@/lib/shops";
import { getSimilarDrinks } from "@/lib/similar";
import { BackToGalleryLink } from "@/components/BackToGalleryLink";
import { DrinkCard } from "@/components/DrinkCard";
import { DrinkImage } from "@/components/DrinkImage";
import { FavoriteButton } from "@/components/FavoriteButton";
import { PageShell } from "@/components/PageShell";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";

// Every drink page is built ahead of time; any other address is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return getVisibleDrinks(DRINKS).map(({ id }) => ({ id }));
}

function findDrink(id: string) {
  return getVisibleDrinks(DRINKS).find((drink) => drink.id === id);
}

export async function generateMetadata({
  params,
}: PageProps<"/drinks/[id]">): Promise<Metadata> {
  const drink = findDrink((await params).id);
  if (!drink) notFound();

  return {
    title: `${drink.name} from ${getShop(drink.shopSlug).name} | Boba Finder`,
    description: drink.description,
    alternates: { canonical: `/drinks/${drink.id}` },
    // Without a photo, the page keeps the site's own preview image.
    ...(drink.imageUrl && {
      openGraph: {
        siteName: "Boba Finder",
        type: "website",
        images: [{ url: drink.imageUrl, alt: drink.name }],
      },
    }),
  };
}

export default async function DrinkPage({ params }: PageProps<"/drinks/[id]">) {
  const drink = findDrink((await params).id);
  if (!drink) notFound();

  const shop = getShop(drink.shopSlug);
  const flavors = FLAVORS.filter((flavor) => hasFlavor(drink, flavor));
  const similarDrinks =getSimilarDrinks(drink, DRINKS);

  return (
    <PageShell nav={<BackToGalleryLink />}>
      <article className="grid w-full items-center gap-8 md:grid-cols-2">
        <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-muted shadow-sm">
          <DrinkImage
            src={drink.imageUrl}
            alt={drink.name}
            sizes="(min-width: 1152px) 540px, (min-width: 768px) 50vw, 100vw"
            eager
          />
        </div>

        <div className="flex flex-col gap-5">
          <div className="flex flex-wrap gap-1.5">
            {drink.status === "seasonal" && (
              <Badge variant="secondary">Seasonal</Badge>
            )}
            {drink.categories.map((category) => (
              <Badge key={category} className="uppercase tracking-wide">
                {category}
              </Badge>
            ))}
          </div>

          <div className="flex items-start justify-between gap-4">
            <h1 className="font-heading text-4xl font-bold tracking-tight text-foreground">
              {drink.name}
            </h1>
            <FavoriteButton drink={drink} />
          </div>

          <p className="font-medium text-foreground/80">
            From{" "}
            <Link
              href={`/shops/${shop.slug}`}
              className="text-foreground underline underline-offset-4"
            >
              {shop.name}
            </Link>
          </p>
          <div className="flex flex-col gap-3 text-foreground/80">
            <p className="text-lg leading-7">{drink.description}</p>
            {DRINK_DETAILS[drink.id] && (
              <p className="leading-7">{DRINK_DETAILS[drink.id]}</p>
            )}
          </div>

          {flavors.length > 0 && (
            <div className="flex flex-col gap-2">
              <h2 className="text-sm font-bold uppercase tracking-wide text-foreground">
                Flavors
              </h2>
              <ul className="flex flex-wrap gap-1.5">
                {flavors.map((flavor) => (
                  <li key={flavor}>
                    <Link
                      href={`/?flavor=${encodeURIComponent(flavor)}`}
                      className={buttonVariants({
                        variant: "outline",
                        size: "sm",
                        className: "rounded-full",
                      })}
                    >
                      {flavor}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="flex flex-col gap-2">
            <h2 className="text-sm font-bold uppercase tracking-wide text-foreground">
              What&apos;s in it
            </h2>
            <ul className="flex flex-wrap gap-1.5">
              {drink.ingredients.map((ingredient) => (
                <li key={ingredient}>
                  <Badge variant="outline">{ingredient}</Badge>
                </li>
              ))}
            </ul>
            <p className="text-sm text-foreground/70">
              Main ingredients only. Ask the shop about allergens.
            </p>
          </div>

          <a
            href={drink.menuUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-fit font-medium text-foreground underline underline-offset-4"
          >
            See the menu
          </a>
        </div>
      </article>

      {similarDrinks.length > 0 && (
        <section className="flex w-full flex-col gap-5">
          <h2 className="font-heading text-2xl font-bold tracking-tight text-foreground">
            Similar drinks
          </h2>
          <div className="grid w-full grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {similarDrinks.map((similar) => (
              <DrinkCard key={similar.id} drink={similar} />
            ))}
          </div>
        </section>
      )}
    </PageShell>
  );
}
