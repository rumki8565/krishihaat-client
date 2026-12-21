import {
  StatGridSkeleton,
  TableSkeleton,
} from "@/components/dashboard/data-state";
import { Skeleton } from "@/components/ui/skeleton";

export default function DashboardLoading(): React.JSX.Element {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <Skeleton className="h-9 w-64 max-w-full" />
        <Skeleton className="h-5 w-80 max-w-full" />
      </div>
      <StatGridSkeleton count={4} />
      <TableSkeleton />
    </div>
  );
}
