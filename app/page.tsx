import type { Metadata } from "next";
import { CATEGORIES, DRINKS, getVisibleDrinks } from "@/lib/drinks";
import { SHOPS } from "@/lib/shops";
import { Gallery } from "@/components/Gallery";
import { PageShell } from "@/components/PageShell";

// Search engines treat filtered addresses, such as /?q=mango, as this page.
export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <PageShell>
      <div className="flex flex-col items-center gap-3 text-center">
        <h1 className="font-heading text-4xl font-bold tracking-tight text-foreground">
          Boba Gallery
        </h1>
        <p className="max-w-lg text-lg font-medium leading-7 text-foreground/80">
          Milk teas, fruit teas, and more from boba shops across the US.
          Browse by shop or category to find your next order.
        </p>
      </div>

      <Gallery
        drinks={getVisibleDrinks(DRINKS)}
        categories={CATEGORIES}
        shops={SHOPS}
      />
    </PageShell>
  );
}
