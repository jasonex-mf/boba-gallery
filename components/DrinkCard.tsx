import Link from "next/link";
import type { BobaDrink } from "@/lib/drinks";
import { getShop } from "@/lib/shops";
import { DrinkImage } from "@/components/DrinkImage";
import { FavoriteButton } from "@/components/FavoriteButton";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

export function DrinkCard({ drink }: { drink: BobaDrink }) {
  return (
    <Card className="relative gap-0border-none bg-card/90 py-0 shadow-sm ring-1 ring-amber-900/8 transition-shadow hover:shadow-md hover:ring-amber-900/12">
      <div className="relative aspect-square w-full overflow-hidden bg-muted">
        <DrinkImage src={drink.imageUrl} alt={drink.name} />
        <FavoriteButton
          drink={drink}
          className="absolute right-3 top-3 z-10"
        />
      </div>

      <CardContent className="flex flex-col gap-3 p-6">
        <div className="flex flex-col gap-2">
          <div className="flex flex-wrap gap-1.5">
            {drink.status === "seasonal" && (
              <Badge variant="secondary">Seasonal</Badge>
            )}
            {drink.categories.map((category) => (
              <Badge
                key={category}
                variant="default"
                className="w-fit uppercase tracking-wide"
              >
                {category}
              </Badge>
            ))}
          </div>
          <h2 className="font-heading text-lg font-semibold text-foreground">
            {/* The link's ::after covers the card, so all of it is clickable. */}
            <Link
              href={`/drinks/${drink.id}`}
              className="underline-offset-4 outline-none after:absolute after:inset-0 after:rounded-xl hover:underline focus-visible:after:ring-3 focus-visible:after:ring-ring focus-visible:after:ring-inset"
            >
              {drink.name}
            </Link>
          </h2>
          <p className="text-sm leading-6 text-muted-foreground">
            {drink.description}
          </p>
        </div>

        <div className="flex flex-col gap-1.5">
          <h3 className="text-xs font-bold uppercase tracking-wide text-foreground">
            What&apos;s in it
          </h3>
          <ul className="flex flex-wrap gap-1.5">
            {drink.ingredients.map((ingredient) => (
              <li key={ingredient}>
                <Badge variant="outline">{ingredient}</Badge>
              </li>
            ))}
          </ul>
        </div>

        <a
          href={drink.menuUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="relative z-10 w-fit text-xs font-medium text-muted-foreground/70 hover:text-foreground hover:underline"
        >
          via {getShop(drink.shopSlug).name}
        </a>
      </CardContent>
    </Card>
  );
}
