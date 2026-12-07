import { Skeleton } from '@/components/ui';

// Same shape as the page: heading, four stat tiles, the chart, the top links list.
export default function Loading() {
  return (
    <div className="grid gap-8" aria-busy="true" aria-label="Loading analytics">
      <div className="grid gap-2"><Skeleton className="h-9 w-64 max-w-full" /><Skeleton className="h-4 w-40" /></div>
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {[0, 1, 2, 3].map((i) => <Skeleton key={i} className="h-28 rounded-panel" />)}
      </div>
      <Skeleton className="h-80 rounded-panel" />
      <Skeleton className="h-48 rounded-panel" />
    </div>
  );
}
