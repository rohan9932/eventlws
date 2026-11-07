export function LoadingSpinner({ size }) {
  const sizeClasses =
    size === "sm"
      ? "w-4 h-4 border-2"
      : size === "lg"
      ? "w-10 h-10 border-3"
      : "w-6 h-6 border-2";

  return (
    <div
      className={`inline-block ${sizeClasses} border-[#d4f831] border-t-transparent rounded-full animate-spin`}
      role="status"
      aria-label="Loading"
    />
  );
}

export function EventCardSkeleton({ viewMode }) {
  if (viewMode === "list") {
    return (
      <div className="bg-[#171825] border border-white/5 rounded-[2rem] p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-xl animate-pulse">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 w-full">
          <div className="w-24 h-24 rounded-2xl bg-white/5 shrink-0" />
          <div className="space-y-2.5 flex-1 w-full">
            <div className="flex gap-2">
              <div className="w-20 h-4 rounded bg-white/5" />
              <div className="w-16 h-4 rounded bg-white/5" />
            </div>
            <div className="w-3/4 h-5 rounded bg-white/5" />
            <div className="w-1/2 h-3.5 rounded bg-white/5" />
            <div className="w-1/3 h-3 rounded bg-white/5" />
          </div>
        </div>
        <div className="w-28 h-9 rounded-full bg-white/5 shrink-0 self-end sm:self-center" />
      </div>
    );
  }

  return (
    <div className="bg-[#171825] border border-white/5 rounded-[2rem] overflow-hidden flex flex-col justify-between shadow-xl animate-pulse h-full">
      <div className="p-4">
        <div className="w-full h-48 rounded-2xl bg-white/5" />
      </div>
      <div className="p-6 pt-2 space-y-4">
        <div className="flex items-center justify-between">
          <div className="w-24 h-5 rounded-full bg-white/5" />
          <div className="w-16 h-5 rounded-full bg-white/5" />
        </div>
        <div className="w-3/4 h-6 rounded-lg bg-white/5" />
        <div className="w-full h-4 rounded bg-white/5" />
        <div className="space-y-2 pt-2">
          <div className="w-full h-2 rounded-full bg-white/5" />
          <div className="w-1/2 h-3 rounded bg-white/5" />
        </div>
      </div>
      <div className="p-6 pt-0 border-t border-white/5 flex items-center justify-between">
        <div className="w-24 h-4 rounded bg-white/5" />
        <div className="w-28 h-9 rounded-full bg-white/5" />
      </div>
    </div>
  );
}

export function EventDetailsSkeleton() {
  return (
    <div className="max-w-[1440px] xl:max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-10 py-10 flex-1 w-full space-y-10 animate-pulse">
      {/* Header bar skeleton */}
      <div className="flex items-center justify-between py-2 border-b border-white/5">
        <div className="w-32 h-4 rounded bg-white/5" />
        <div className="flex gap-3">
          <div className="w-28 h-9 rounded-full bg-white/5" />
          <div className="w-28 h-9 rounded-full bg-white/5" />
        </div>
      </div>

      {/* Banner skeleton */}
      <div className="h-80 sm:h-96 rounded-[2rem] bg-white/5 overflow-hidden" />

      {/* 2-Column Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-[#171825] border border-white/5 rounded-[2rem] p-8 space-y-4">
            <div className="w-48 h-6 rounded bg-white/5" />
            <div className="w-full h-4 rounded bg-white/5" />
            <div className="w-full h-4 rounded bg-white/5" />
            <div className="w-3/4 h-4 rounded bg-white/5" />
          </div>
          <div className="bg-[#171825] border border-white/5 rounded-[2rem] p-8 space-y-4">
            <div className="w-40 h-6 rounded bg-white/5" />
            <div className="w-full h-20 rounded bg-white/5" />
          </div>
        </div>

        {/* Right Column Reservation Skeleton */}
        <div>
          <div className="bg-[#171825] border border-white/5 rounded-[2rem] p-8 space-y-6">
            <div className="flex justify-between">
              <div className="w-24 h-4 rounded bg-white/5" />
              <div className="w-20 h-4 rounded bg-white/5" />
            </div>
            <div className="w-full h-16 rounded-2xl bg-white/5" />
            <div className="w-full h-12 rounded-full bg-white/5" />
            <div className="space-y-3 pt-4 border-t border-white/5">
              <div className="w-3/4 h-4 rounded bg-white/5" />
              <div className="w-1/2 h-4 rounded bg-white/5" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LoadingSpinner;

