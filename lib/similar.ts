import { getVisibleDrinks, type BobaDrink } from "@/lib/drinks";

function countShared(a: readonly string[], b: readonly string[]) {
  return a.filter((value) => b.includes(value)).length;
}

/** Drinks from any shop that share the most tags, ingredients and categories. */
export function getSimilarDrinks(
  drink: BobaDrink,
  drinks: BobaDrink[],
  limit = 3
): BobaDrink[] {
  return getVisibleDrinks(drinks)
    .filter((other) => other.id !== drink.id)
    .map((other) => ({
      other,
      score:
        2 * countShared(drink.tags, other.tags) +
        2 * countShared(drink.ingredients, other.ingredients) +
        countShared(drink.categories, other.categories),
    }))
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ other }) => other);
}
