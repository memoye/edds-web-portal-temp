import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-background px-4">
      <div className="mx-auto flex w-full max-w-2xl flex-col items-center space-y-8">
        {/* Loading Icon */}
        <div className="flex size-24 items-center justify-center">
          <div className="size-16 animate-spin rounded-full border-4 border-muted border-t-primary" />
        </div>

        {/* Loading Text */}
        <div className="flex flex-col items-center gap-3">
          <Skeleton className="h-6 w-32" />
          <Skeleton className="h-4 w-64" />
        </div>

        {/* Optional: Loading Cards Skeleton */}
        <div className="grid w-full gap-4 pt-8 sm:grid-cols-2">
          <Skeleton className="h-32 w-full rounded-lg" />
          <Skeleton className="h-32 w-full rounded-lg" />
        </div>
      </div>
    </div>
  );
}
