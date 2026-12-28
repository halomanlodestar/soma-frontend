/** @format */

"use client";

import { useState } from "react";
import Image from "next/image";

import { publishedImagePrefix } from "@/lib/published-images";
import { cn } from "@/lib/utils";

interface MediaImageProps {
  src: string;
  alt: string;
  width?: number | null;
  height?: number | null;
  sizes: string;
  priority?: boolean;
  className?: string;
}

export function MediaImage({
  src,
  alt,
  width,
  height,
  sizes,
  priority = false,
  className,
}: MediaImageProps) {
  const [originalFallback, setOriginalFallback] = useState<string | null>(null);
  const [settledSrc, setSettledSrc] = useState<string | null>(null);
  const optimize = src.startsWith(publishedImagePrefix) && originalFallback !== src;
  const hasDimensions =
    typeof width === "number" &&
    width > 0 &&
    typeof height === "number" &&
    height > 0;

  if (!hasDimensions) {
    return (
      // eslint-disable-next-line @next/next/no-img-element -- Legacy media does not have dimensions required for a correct next/image ratio.
      <img src={src} alt={alt} className={cn("h-auto w-full", className)} />
    );
  }

  return (
    <div
      className={cn("relative w-full overflow-hidden bg-muted", className)}
      style={{ aspectRatio: `${width} / ${height}` }}
    >
      <div
        aria-hidden="true"
        className={cn(
          "absolute inset-0 animate-pulse bg-muted-foreground/10 transition-opacity duration-200 motion-reduce:animate-none motion-reduce:transition-none",
          settledSrc === src && "opacity-0",
        )}
      />
      <Image
        key={optimize ? "optimized" : "original"}
        src={src}
        alt={alt}
        width={width}
        height={height}
        sizes={sizes}
        priority={priority}
        unoptimized={!optimize}
        onLoad={() => setSettledSrc(src)}
        onError={() => {
          // A large original can exceed the optimizer's upstream timeout.
          if (optimize) setOriginalFallback(src);
          else setSettledSrc(src);
        }}
        className="relative h-full w-full object-contain"
      />
    </div>
  );
}
