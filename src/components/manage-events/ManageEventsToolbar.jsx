import { Link } from "react-router-dom";

export default function ManageEventsToolbar({
  currentTab,
  onTabChange,
  searchQuery,
  onSearchChange,
  counts,
}) {
  return (
    <div className="space-y-8">
      {/* Top Title Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <Link
            to="/organizer/dashboard"
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#d4f831] hover:underline mb-2"
          >
            <span>←</span>
            <span>Back to Dashboard</span>
          </Link>
          <h1 className="text-3xl font-black uppercase text-white tracking-tight">
            Manage Hosted{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-200 to-[#d4f831]">
              Events
            </span>
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Publish/unpublish events, edit outlines, view attendee registrations, or delete workshops
          </p>
        </div>
        <Link
          to="/organizer/events/create"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#d4f831] text-[#0e0f17] font-black text-xs uppercase tracking-wider hover:bg-[#c5ea24] transition shadow-lg shadow-[#d4f831]/15 shrink-0"
        >
          <span>+ Create Event</span>
          <span className="w-5 h-5 rounded-full bg-[#0e0f17] text-[#d4f831] flex items-center justify-center text-[10px]">
            ↗
          </span>
        </Link>
      </div>

      {/* Filter Tabs & Quick Search */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/5 pb-4">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onTabChange("all")}
            className={`px-4 py-2 rounded-full font-black text-xs uppercase tracking-wider transition cursor-pointer ${
              currentTab === "all"
                ? "bg-[#d4f831] text-[#0e0f17]"
                : "bg-[#171825] text-slate-400 hover:text-white border border-white/5"
            }`}
          >
            All Events ({counts.all})
          </button>
          <button
            type="button"
            onClick={() => onTabChange("published")}
            className={`px-4 py-2 rounded-full font-black text-xs uppercase tracking-wider transition cursor-pointer ${
              currentTab === "published"
                ? "bg-[#d4f831] text-[#0e0f17]"
                : "bg-[#171825] text-slate-400 hover:text-white border border-white/5"
            }`}
          >
            Published ({counts.published})
          </button>
          <button
            type="button"
            onClick={() => onTabChange("drafts")}
            className={`px-4 py-2 rounded-full font-black text-xs uppercase tracking-wider transition cursor-pointer ${
              currentTab === "drafts"
                ? "bg-[#d4f831] text-[#0e0f17]"
                : "bg-[#171825] text-slate-400 hover:text-white border border-white/5"
            }`}
          >
            Drafts ({counts.drafts})
          </button>
        </div>

        <div className="relative w-full sm:w-64">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Filter by event title..."
            className="w-full text-xs bg-[#171825] border border-white/10 rounded-full px-4 py-2.5 pl-9 text-white placeholder-slate-500 focus:outline-none focus:border-[#d4f831]"
          />
          <svg
            className="w-4 h-4 text-slate-500 absolute left-3 top-3 pointer-events-none"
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
      </div>
    </div>
  );
}

