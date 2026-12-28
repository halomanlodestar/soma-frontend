import Image from "next/image";

import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

const bannerHeight = "h-52 sm:h-64 lg:h-[clamp(19rem,25vw,26rem)]";

export function CoverBanner({ src, alt, loading }: {
  src?: string;
  alt: string;
  loading?: boolean;
}) {
  if (loading) {
    return <Skeleton className={cn(bannerHeight, "w-full rounded-none")} />;
  }

  return (
    <div className={cn(bannerHeight, "relative w-full overflow-hidden bg-muted")}>
      {src && (
        <Image
          src={src}
          alt={alt}
          fill
          sizes="100vw"
          className="object-cover object-center"
          priority
        />
      )}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-background/50 to-transparent"
      />
    </div>
  );
}
