// Loading placeholders ("skeletons"): soft grey shapes about the size of what's
// coming, so the page doesn't jump when it arrives. The shapes are decoration
// (hidden from screen readers); screen readers hear the label instead.

export function Bone({ className = "" }: { className?: string }) {
  return <span aria-hidden="true" className={`skeleton block rounded-md ${className}`} />;
}

function Loading({ label, className = "", children }: { label: string; className?: string; children: React.ReactNode }) {
  return (
    <div role="status" className={className}>
      <span className="sr-only">{label}</span>
      {children}
    </div>
  );
}

// One MLA or MP card in the map's details panel
export function ResultSkeleton({ label, cards }: { label: string; cards: number }) {
  return (
    <Loading label={label} className="mt-3 space-y-3 sm:mt-5">
      {Array.from({ length: cards }, (_, i) => (
        <div key={i} className="space-y-3 rounded-xl border border-ink/10 p-3 sm:p-4">
          <Bone className="h-3 w-24" />
          <Bone className="h-6 w-48 max-w-full" />
          <Bone className="h-5 w-36 rounded-full" />
          <Bone className="h-4 w-40" />
          <Bone className="h-4 w-56 max-w-full" />
        </div>
      ))}
    </Loading>
  );
}

// The Explore page's search box, view switch and map
export function MapSkeleton({ label }: { label: string }) {
  return (
    <Loading label={label}>
      <div className="mx-auto w-full max-w-6xl space-y-3 px-4 pb-3 sm:px-6">
        <Bone className="h-5 w-32" />
        <Bone className="h-[46px] max-w-md rounded-full" />
        <Bone className="h-[42px] w-72 max-w-full rounded-full" />
      </div>
      <Bone className="h-[75vh] min-h-[420px] w-full rounded-none" />
    </Loading>
  );
}

// The Compare page's two search boxes
export function PickerSkeleton({ label }: { label: string }) {
  return (
    <Loading label={label} className="grid gap-5 pb-8 md:grid-cols-2 md:gap-8">
      {[0, 1].map((i) => (
        <div key={i} className="space-y-2">
          <Bone className="h-5 w-36" />
          <Bone className="h-[46px] max-w-md rounded-full" />
          <Bone className="h-4 w-28" />
        </div>
      ))}
    </Loading>
  );
}

// A comparison: two cards on phones, one wide table on larger screens
export function CompareSkeleton({ label }: { label: string }) {
  return (
    <Loading label={label} className="grid gap-4 md:grid-cols-2">
      {[0, 1].map((i) => (
        <div key={i} className="space-y-5 rounded-2xl border border-ink/10 bg-white p-4 shadow-sm">
          <Bone className="h-3 w-32" />
          <Bone className="h-7 w-44" />
          {Array.from({ length: 7 }, (_, n) => (
            <Bone key={n} className="h-4 w-full" />
          ))}
        </div>
      ))}
    </Loading>
  );
}

// One question of the daily game
export function QuestionSkeleton({ label }: { label: string }) {
  return (
    <Loading label={label} className="mt-6">
      <Bone className="h-5 w-48" />
      <div className="mt-4 rounded-2xl border border-ink/10 bg-white p-5 shadow-sm sm:p-6">
        <Bone className="h-4 w-28" />
        <Bone className="mt-3 h-6 w-full" />
        <Bone className="mt-2 h-6 w-2/3" />
        <div className="mt-6 flex gap-3">
          <Bone className="h-14 w-32 rounded-full" />
          <Bone className="h-14 w-32 rounded-full" />
        </div>
      </div>
    </Loading>
  );
}
