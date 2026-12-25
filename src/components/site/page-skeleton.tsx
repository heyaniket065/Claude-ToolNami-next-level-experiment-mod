import { Skeleton } from "@/components/ui/skeleton";

/**
 * Calm Ocean Wave Glass skeleton rendered while any route is loading.
 */
export function PageSkeleton() {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading page"
      data-testid="page-loading-skeleton"
      className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 lg:py-16"
    >
      <span className="sr-only">Loading content...</span>

      {/* Hero / Heading skeleton */}
      <div className="space-y-4">
        <Skeleton className="h-5 w-36 rounded-full" />
        <Skeleton className="h-11 w-full max-w-xl rounded-2xl" />
        <Skeleton className="h-5 w-full max-w-md rounded-xl" />
      </div>

      {/* Card grid skeleton — 1 column on mobile, responsive columns on desktop */}
      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <div
            key={index}
            className="ocean-glass overflow-hidden rounded-[24px] border border-border shadow-soft"
          >
            <Skeleton className="aspect-[16/10] w-full rounded-none" />
            <div className="space-y-3 p-5">
              <Skeleton className="h-5 w-2/3 rounded-lg" />
              <Skeleton className="h-4 w-full rounded-lg" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
