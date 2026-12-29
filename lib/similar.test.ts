import { expect, test } from "vitest";
import { DRINKS } from "@/lib/drinks";
import { getSimilarDrinks } from "@/lib/similar";

const base = {
  ...DRINKS[0],
  categories: ["Matcha" as const],
  ingredients: ["Matcha"],
  tags: ["mango"],
};

test("puts the closest drinks first and skips unrelated ones", () => {
  const drink = { ...base, id: "drink" };
  const close = { ...base, id: "close" };
  const distant = { ...base, id: "distant", ingredients: [], tags: [] };
  const unrelated = {
    ...distant,
    id: "unrelated",
    categories: ["Milk Tea" as const],
  };

  expect(
    getSimilarDrinks(drink, [unrelated, distant, drink, close])
  ).toEqual([close, distant]);
});

test("leaves out discontinued drinks", () => {
  const gone = { ...base, id: "gone", status: "discontinued" as const };

  expect(getSimilarDrinks({ ...base, id: "drink" }, [gone])).toEqual([]);
});
