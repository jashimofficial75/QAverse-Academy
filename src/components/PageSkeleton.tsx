export function PageSkeleton() {
  return (
    <div className="mx-auto max-w-5xl animate-pulse px-4 py-10" aria-busy="true">
      <div className="h-4 w-32 rounded bg-line" />
      <div className="mt-6 h-9 w-2/3 rounded bg-line" />
      <div className="mt-8 space-y-4">
        {Array.from({ length: 4 }).map((_, i) => <div key={i} className="h-32 rounded-xl bg-line/70" />)}
      </div>
    </div>
  );
}
