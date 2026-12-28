"use client";

import Link from "next/link";
import { useLastGallery } from "@/lib/last-gallery";

/** Goes back to the home or shop page the visitor came from, filters kept. */
export function BackToGalleryLink() {
  return (
    <Link
      href={useLastGallery()}
      className="text-sm font-medium text-foreground/80 hover:text-foreground hover:underline"
    >
      ← Back to drinks
    </Link>
  );
}
