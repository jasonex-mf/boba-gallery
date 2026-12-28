"use client";

import { useState } from "react";
import Image from "next/image";

/** A drink's photo, or a placeholder when it has none or it fails to load. */
export function DrinkImage({
  src,
  alt,
  sizes = "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw",
  eager = false,
}: {
  src: string;
  alt: string;
  sizes?: string;
  /** Load right away, for a photo at the top of the page. */
  eager?: boolean;
}) {
  const [failedSrc, setFailedSrc] = useState<string>();

  if (!src || src === failedSrc) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center gap-1 border-2 border-dashed border-muted-foreground/30 text-muted-foreground">
        <span className="text-3xl">🧋</span>
        <span className="text-xs font-medium">Photo coming soon</span>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      loading={eager ? "eager" : "lazy"}
      className="object-cover"
      // next/image retries the photo after hydration when onError is set, so
      // this also catches photos that failed before the page was interactive.
      onError={() => setFailedSrc(src)}
    />
  );
}
