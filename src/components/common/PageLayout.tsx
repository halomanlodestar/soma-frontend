import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type PageHeaderProps = {
  eyebrow: string;
  title: string;
  description?: ReactNode;
  action?: ReactNode;
  children?: ReactNode;
};

export function PageHeader({
  eyebrow,
  title,
  description,
  action,
  children,
}: PageHeaderProps) {
  return (
    <header className="border-b border-border">
      <div className="site-wrap py-10 sm:py-14">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="min-w-0 max-w-3xl">
            <p className="mb-3 text-xs font-medium uppercase tracking-[0.16em] wrap-anywhere text-primary">
              {eyebrow}
            </p>
            <h1 className="text-pretty font-heading text-3xl font-medium tracking-[-0.04em] wrap-anywhere sm:text-4xl">
              {title}
            </h1>
            {description && (
              <p className="mt-3 max-w-xl text-sm leading-6 text-muted-foreground">
                {description}
              </p>
            )}
          </div>
          {action && <div className="flex min-w-0 flex-wrap items-center gap-3 sm:shrink-0">{action}</div>}
        </div>
        {children}
      </div>
    </header>
  );
}

export function PageBody({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className="site-wrap pt-8 sm:pt-10">
      <div className={cn("min-w-0", className)}>{children}</div>
    </div>
  );
}

export function BackLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="group inline-flex items-center gap-2 rounded-sm text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring"
    >
      <ArrowLeft
        className="size-4 motion-safe:transition-transform motion-safe:group-hover:-translate-x-1"
        aria-hidden="true"
      />
      {children}
    </Link>
  );
}
