import { Skeleton } from "@/components/ui/skeleton";

export default function BatchDetailsLoading(): React.JSX.Element {
  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <Skeleton className="mb-6 h-8 w-40" />
      <div className="mb-8 space-y-3">
        <Skeleton className="h-6 w-32" />
        <Skeleton className="h-10 w-full max-w-xl" />
        <Skeleton className="h-6 w-40" />
      </div>
      <div className="grid gap-8 lg:grid-cols-[3fr_2fr]">
        <div className="space-y-6">
          <Skeleton className="aspect-[4/3] w-full rounded-2xl" />
          <Skeleton className="h-6 w-48" />
          <Skeleton className="h-24 w-full" />
        </div>
        <div className="space-y-6">
          <Skeleton className="h-72 w-full rounded-2xl" />
          <Skeleton className="h-52 w-full rounded-2xl" />
        </div>
      </div>
    </main>
  );
}
