import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <main className="site-wrap py-10 sm:py-14">
      <div className="max-w-3xl"><Skeleton className="h-4 w-28" /><Skeleton className="mt-3 h-10 w-4/5" /><Skeleton className="mt-3 h-5 w-full" /></div>
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"><Skeleton className="h-64 w-full" /><Skeleton className="h-64 w-full" /><Skeleton className="h-64 w-full" /></div>
    </main>
  );
}
