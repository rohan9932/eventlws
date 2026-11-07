export default function Pagination({
  currentPage,
  totalPages,
  totalEvents,
  pageSize,
  onPageChange,
}) {
  const start = totalEvents === 0 ? 0 : (currentPage - 1) * pageSize + 1;
  const end = Math.min(currentPage * pageSize, totalEvents);

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div
      id="eventsPaginationWrapper"
      className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-white/5"
    >
      <div
        id="paginationInfo"
        className="text-xs text-slate-400 font-medium order-2 sm:order-1"
      >
        Showing <span className="text-white font-bold">{start}</span> to{" "}
        <span className="text-white font-bold">{end}</span> of{" "}
        <span className="text-white font-bold">{totalEvents}</span> events
      </div>

      <div
        id="paginationControls"
        className="flex items-center gap-1.5 order-1 sm:order-2"
      >
        {/* Prev Button */}
        {currentPage <= 1 ? (
          <span className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold uppercase tracking-wider opacity-30 cursor-not-allowed text-slate-500 bg-[#171825]/50 border border-white/5 select-none">
            <span>←</span>
            <span className="hidden sm:inline">Prev</span>
          </span>
        ) : (
          <button
            type="button"
            onClick={() => onPageChange(currentPage - 1)}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition bg-[#171825] hover:bg-white/10 text-slate-300 hover:text-white border border-white/10 cursor-pointer shadow-sm select-none"
          >
            <span>←</span>
            <span className="hidden sm:inline">Prev</span>
          </button>
        )}

        {/* Page Numbers */}
        {pages.map((p) => {
          const isActive = p === currentPage;
          if (isActive) {
            return (
              <span
                key={p}
                className="w-8 h-8 rounded-xl font-black text-xs bg-[#d4f831] text-[#0e0f17] shadow-lg shadow-[#d4f831]/20 flex items-center justify-center cursor-default select-none"
              >
                {p}
              </span>
            );
          }
          return (
            <button
              key={p}
              type="button"
              onClick={() => onPageChange(p)}
              className="w-8 h-8 rounded-xl font-bold text-xs bg-[#171825] hover:bg-white/10 text-slate-300 hover:text-white border border-white/5 transition flex items-center justify-center cursor-pointer select-none"
            >
              {p}
            </button>
          );
        })}

        {/* Next Button */}
        {currentPage >= totalPages ? (
          <span className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold uppercase tracking-wider opacity-30 cursor-not-allowed text-slate-500 bg-[#171825]/50 border border-white/5 select-none">
            <span className="hidden sm:inline">Next</span>
            <span>→</span>
          </span>
        ) : (
          <button
            type="button"
            onClick={() => onPageChange(currentPage + 1)}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition bg-[#171825] hover:bg-white/10 text-slate-300 hover:text-white border border-white/10 cursor-pointer shadow-sm select-none"
          >
            <span className="hidden sm:inline">Next</span>
            <span>→</span>
          </button>
        )}
      </div>
    </div>
  );
}

