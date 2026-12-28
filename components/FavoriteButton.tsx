"use client";

import { Heart } from "lucide-react";
import { toggleFavorite, useFavorites } from "@/lib/favorites";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export function FavoriteButton({
  drink,
  className,
}: {
  drink: { id: string; name: string };
  className?: string;
}) {
  const isFavorite = useFavorites().has(drink.id);

  return (
    <Button
      variant="secondary"
      size="icon-lg"
      // The label stays the same because aria-pressed says whether it's on.
      aria-label={`Save ${drink.name} to favorites`}
      aria-pressed={isFavorite}
      className={cn("rounded-full shadow-sm", className)}
      onClick={() => toggleFavorite(drink.id)}
    >
      <Heart
        aria-hidden
        className={isFavorite ? "fill-red-500 text-red-500" : undefined}
      />
    </Button>
  );
}
