"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Heart, Search, Shuffle, X } from "lucide-react";
import type { BobaDrink, DrinkCategory } from "@/lib/drinks";
import { useFavorites } from "@/lib/favorites";
import {
  DEFAULT_FILTERS,
  applyFilters,
  readFilters,
  writeFilters,
  type Filters,
} from "@/lib/filters";
import { FLAVORS, hasFlavor } from "@/lib/flavors";
import { rememberGallery } from "@/lib/last-gallery";
import {
  getMenuCheckedLabel,
  getShop,
  type Shop,
  type ShopSlug,
} from "@/lib/shops";
import { cn } from "@/lib/utils";
import { DrinkCard } from "@/components/DrinkCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";

interface GalleryProps {
  drinks: BobaDrink[];
  categories: DrinkCategory[];
  shops: readonly Shop[];
  /** On a shop's own page, hide the shop filter and heading. */
  singleShop?: boolean;
}

/** Browsable drinks, with the filters kept in the URL so they can be shared. */
export function Gallery(props: GalleryProps) {
  return (
    // The URL's filters are unknown when the page is prerendered, so the
    // prerendered HTML shows every drink.
    <Suspense fallback={<GalleryView {...props} filters={DEFAULT_FILTERS} />}>
      <UrlFilteredGallery {...props} />
    </Suspense>
  );
}

function UrlFilteredGallery(props: GalleryProps) {
  const searchParams = useSearchParams();
  const urlFilters = readFilters(searchParams);
  // useSearchParams updates slightly after the URL does. Keeping the search
  // text here as well stops fast typing from losing letters.
  const [query, setQuery] = useState(urlFilters.query);

  useEffect(() => {
    const restoreQuery = () => setQuery(readCurrentFilters().query);
    window.addEventListener("popstate", restoreQuery);
    return () => window.removeEventListener("popstate", restoreQuery);
  }, []);

  // Lets a drink's page link back here with the same filters.
  useEffect(rememberGallery, [searchParams]);

  return (
    <GalleryView
      {...props}
      filters={{
        query,
        // An old link may name a category or flavor this page doesn't offer.
        category:
          props.categories.find((known) => known === urlFilters.category) ??
          "All",
        flavor:
          getFlavors(props.drinks).find(
            (known) => known === urlFilters.flavor
          ) ?? "All",
        shop: props.singleShop ? "All" : urlFilters.shop,
        favoritesOnly: urlFilters.favoritesOnly,
      }}
      onFiltersChange={(changes) => updateUrl("pushState", changes)}
      onQueryChange={(newQuery) => {
        setQuery(newQuery);
        // Typing shouldn't add a Back button step for every letter.
        updateUrl("replaceState", { query: newQuery });
      }}
      onClear={() => {
        setQuery("");
        updateUrl("pushState", DEFAULT_FILTERS);
      }}
    />
  );
}

/** Only the flavors that at least one of these drinks has. */
function getFlavors(drinks: BobaDrink[]) {
  return FLAVORS.filter((flavor) =>
    drinks.some((drink) => hasFlavor(drink, flavor))
  );
}

/** Makes a dropdown match the buttons beside it, dark when its filter is on. */
function getDropdownStyle(isOn: boolean) {
  return cn(
    "rounded-full font-medium",
    isOn
      ? "border-transparent bg-primary text-primary-foreground hover:bg-primary/80 dark:bg-primary dark:hover:bg-primary/80 [&_svg]:text-primary-foreground"
      : "border-border bg-background text-foreground hover:bg-muted dark:border-input"
  );
}

function readCurrentFilters() {
  return readFilters(new URLSearchParams(window.location.search));
}

/**
 * Uses the browser's history directly because every drink is already on the
 * page, so there is nothing to ask the server for. Next.js notices the change
 * and updates useSearchParams. Starts from the live URL because the rendered
 * filters can be slightly behind it.
 */
function updateUrl(
  method: "pushState" | "replaceState",
  changes: Partial<Filters>
) {
  const { pathname, search, hash } = window.location;
  const params = writeFilters(new URLSearchParams(search), {
    ...readCurrentFilters(),
    ...changes,
  }).toString();

  window.history[method](
    null,
    "",
    `${pathname}${params ? `?${params}` : ""}${hash}`
  );
}

function GalleryView({
  drinks,
  categories,
  shops,
  singleShop = false,
  filters,
  onFiltersChange,
  onQueryChange,
  onClear,
}: GalleryProps & {
  filters: Filters;
  onFiltersChange?: (changes: Partial<Omit<Filters, "query">>) => void;
  onQueryChange?: (query: string) => void;
  onClear?: () => void;
}) {
  const router = useRouter();
  const favorites = useFavorites();
  const filteredDrinks = applyFilters(drinks, filters, favorites);
  const isFiltered = writeFilters(new URLSearchParams(), filters).size > 0;
  const hasNoFavorites =
    filters.favoritesOnly && !drinks.some((drink) => favorites.has(drink.id));

  const shopGroups = shops
    .map((shop) => ({
      shop,
      drinks: filteredDrinks.filter((drink) => drink.shopSlug === shop.slug),
    }))
    .filter((group) => group.drinks.length > 0);

  function openRandomDrink() {
    const index = Math.floor(Math.random() * filteredDrinks.length);
    router.push(`/drinks/${filteredDrinks[index].id}`);
  }

  return (
    <div className="flex w-full flex-col gap-8">
      <div className="flex flex-col items-center gap-4">
        <div className="flex w-full max-w-md items-center gap-2">
          <div className="relative min-w-0 flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="text"
              aria-label={
                singleShop ? "Search drinks" : "Search drinks and shops"
              }
              value={filters.query}
              onChange={(event) => onQueryChange?.(event.target.value)}
              placeholder={
                singleShop
                  ? "Search drinks, flavors..."
                  : "Search drinks, flavors, shops..."
              }
              className="rounded-full pl-9"
            />
          </div>
          {isFiltered && (
            <Button
              variant="outline"
              className="rounded-full"
              onClick={onClear}
            >
              <X aria-hidden />
              Clear filters
            </Button>
          )}
        </div>

        <Tabs
          value={filters.category}
          onValueChange={(value) =>
            onFiltersChange?.({ category: value as Filters["category"] })
          }
        >
          {/* The list and buttons size themselves so they can wrap onto more lines. */}
          <TabsList className="flex-wrap justify-center bg-transparent p-0 gap-2 group-data-horizontal/tabs:h-auto text-foreground">
            {(["All", ...categories] as const).map((category) => (
              <TabsTrigger
                key={category}
                value={category}
                className="h-auto flex-none rounded-full border border-foreground/25 bg-card/80 px-4 py-1.5 font-semibold text-foreground hover:bg-card hover:text-foreground data-active:bg-foreground data-active:text-background data-active:shadow-none dark:border-foreground/30 dark:data-active:bg-foreground dark:data-active:text-background"
              >
                {category}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <Select
            value={filters.flavor}
            onValueChange={(value) =>
              onFiltersChange?.({ flavor: value ?? "All" })
            }
          >
            <SelectTrigger
              aria-label="Flavor"
              className={getDropdownStyle(filters.flavor !== "All")}
            >
              <SelectValue>
                {(value: Filters["flavor"]) =>
                  value === "All" ? "All flavors" : value
                }
              </SelectValue>
            </SelectTrigger>
            {/* Some flavor names are wider than the closed dropdown. */}
            <SelectContent className="w-auto">
              <SelectItem value="All">All flavors</SelectItem>
              {getFlavors(drinks).map((flavor) => (
                <SelectItem key={flavor} value={flavor}>
                  {flavor}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {!singleShop && (
            <Select
              value={filters.shop}
              onValueChange={(value) =>
                onFiltersChange?.({ shop: value ?? "All" })
              }
            >
              <SelectTrigger
                aria-label="Shop"
                className={getDropdownStyle(filters.shop !== "All")}
              >
                <SelectValue>
                  {(value: ShopSlug | "All") =>
                    value === "All" ? "All shops" : getShop(value).name
                  }
                </SelectValue>
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="All">All shops</SelectItem>
                {shops.map((shop) => (
                  <SelectItem key={shop.slug} value={shop.slug}>
                    {shop.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
          <Button
            variant={filters.favoritesOnly ? "default" : "outline"}
            aria-pressed={filters.favoritesOnly}
            className="rounded-full"
            onClick={() =>
              onFiltersChange?.({ favoritesOnly: !filters.favoritesOnly })
            }
          >
            <Heart
              aria-hidden
              className={filters.favoritesOnly ? "fill-current" : undefined}
            />
            My favorites
          </Button>
          <Button
            variant="outline"
            className="rounded-full"
            disabled={filteredDrinks.length === 0}
            onClick={openRandomDrink}
          >
            <Shuffle aria-hidden />
            Surprise me
          </Button>
        </div>
      </div>

      {shopGroups.length === 0 ? (
        <p className="text-center text-sm text-muted-foreground">
          {hasNoFavorites
            ? "No favorites here yet. Tap the heart on a drink to save it."
            : "No drinks match that filter yet."}
        </p>
      ) : (
        <div className="flex w-full flex-col gap-12">
          {shopGroups.map(({ shop, drinks: shopDrinks }) => (
            <section key={shop.slug} className="flex flex-col gap-5">
              <div className="flex flex-col gap-3">
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  {!singleShop && (
                    <h2 className="font-heading text-2xl font-bold tracking-tight text-foreground">
                      <Link
                        href={`/shops/${shop.slug}`}
                        className="underline-offset-4 hover:underline"
                      >
                        {shop.name}
                      </Link>
                    </h2>
                  )}
                  <span className="text-sm font-medium text-foreground/70">
                    {shopDrinks.length}{" "}
                    {shopDrinks.length === 1 ? "drink" : "drinks"}
                  </span>
                  {!singleShop && shop.lastVerified && (
                    <span className="text-sm text-foreground/70">
                      {getMenuCheckedLabel(shop)}
                    </span>
                  )}
                </div>
                <Separator />
              </div>

              <div className="grid w-full grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {shopDrinks.map((drink) => (
                  <DrinkCard key={drink.id} drink={drink} />
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
