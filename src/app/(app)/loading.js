import { Skeleton } from '@/components/ui';

// Shown inside the shell while a dashboard page loads: heading, then rows shaped like link cards.
export default function Loading() {
  return (
    <div className="grid gap-4" aria-busy="true" aria-label="Loading">
      <Skeleton className="h-9 w-48" />
      <Skeleton className="h-4 w-72 max-w-full" />
      <div className="mt-4 grid gap-3">
        {[0, 1, 2].map((i) => <Skeleton key={i} className="h-28 rounded-panel" />)}
      </div>
    </div>
  );
}
