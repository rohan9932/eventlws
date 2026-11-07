export default function AttendeesSearchBar({
  searchQuery,
  onSearchChange,
  onExportCsv,
}) {
  return (
    <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
      <div className="relative flex-1 max-w-md">
        <input
          id="attendeeSearchInput"
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search participant by name, email, or card..."
          className="w-full text-xs bg-[#171825] border border-white/10 rounded-full px-4 py-3 pl-10 text-white placeholder-slate-500 focus:outline-none focus:border-[#d4f831] transition"
        />
        <svg
          className="w-4 h-4 text-slate-500 absolute left-3.5 top-3.5 pointer-events-none"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>
      </div>

      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onExportCsv}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#171825] border border-white/10 hover:border-[#d4f831] text-xs font-bold uppercase tracking-wider text-white transition cursor-pointer"
        >
          <svg
            className="w-3.5 h-3.5 text-[#d4f831]"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
            />
          </svg>
          <span>Export CSV</span>
        </button>
      </div>
    </div>
  );
}

