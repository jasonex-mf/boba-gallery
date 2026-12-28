import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/PageShell";

export const metadata: Metadata = {
  title: "Page not found | Boba Gallery",
};

export default function NotFound() {
  return (
    <PageShell>
      <div className="flex flex-col items-center gap-3 text-center">
        <h1 className="font-heading text-4xl font-bold tracking-tight text-foreground">
          Page not found
        </h1>
        <p className="max-w-lg text-lg font-medium leading-7 text-foreground/80">
          We couldn&apos;t find that page, shop or drink.
        </p>
        <Link
          href="/"
          className="font-medium text-foreground underline underline-offset-4"
        >
          Browse all drinks
        </Link>
      </div>
    </PageShell>
  );
}
