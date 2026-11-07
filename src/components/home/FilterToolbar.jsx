import { VENUES, SORT_OPTIONS } from "../../utils/constants";

const CATEGORY_TABS = [
  { label: "All", value: "All" },
  { label: "Web Dev", value: "Web Development" },
  { label: "AI & ML", value: "AI & Machine Learning" },
  { label: "DevOps", value: "DevOps & Cloud" },
  { label: "Security", value: "Cyber Security" },
  { label: "Mobile", value: "Mobile Development" },
];

export default function FilterToolbar({
  selectedCategory,
  onSelectCategory,
  selectedVenue,
  onSelectVenue,
  sortBy,
  onSelectSort,
  viewMode,
  onToggleViewMode,
}) {
  return (
    <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 pb-4 border-b border-white/5">
      {/* Category Pills */}
      <div className="flex flex-wrap items-center gap-2" id="eventFilters">
        {CATEGORY_TABS.map((tab) => {
          const isActive = selectedCategory === tab.value;
          return (
            <button
              key={tab.value}
              type="button"
              onClick={() => onSelectCategory(tab.value)}
              className={`px-4 py-2 rounded-full font-black text-xs uppercase tracking-wider transition cursor-pointer select-none ${
                isActive
                  ? "bg-[#d4f831] text-[#0e0f17]"
                  : "bg-[#171825] text-slate-300 hover:text-white border border-white/5"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Secondary Controls: Venue Filter, Date Sort, and Grid/List Switcher */}
      <div className="flex flex-wrap items-center gap-2.5 w-full lg:w-auto justify-between lg:justify-end">
        {/* Venue Filter Dropdown */}
        <div className="relative">
          <select
            id="venueFilterSelect"
            value={selectedVenue}
            onChange={(e) => onSelectVenue(e.target.value)}
            className="appearance-none bg-[#171825] border border-white/10 hover:border-white/20 rounded-2xl px-3.5 py-2 pr-8 text-xs font-bold text-slate-300 focus:outline-none focus:border-[#d4f831] cursor-pointer shadow-sm"
          >
            <option value="all">📍 All Venues</option>
            {VENUES.map((v) => (
              <option key={v} value={v}>
                📍 {v}
              </option>
            ))}
          </select>
          <span className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-500 text-[10px]">
            ▼
          </span>
        </div>

        {/* Date & Popularity Sort Dropdown */}
        <div className="relative">
          <select
            id="dateSortSelect"
            value={sortBy}
            onChange={(e) => onSelectSort(e.target.value)}
            className="appearance-none bg-[#171825] border border-white/10 hover:border-white/20 rounded-2xl px-3.5 py-2 pr-8 text-xs font-bold text-slate-300 focus:outline-none focus:border-[#d4f831] cursor-pointer shadow-sm"
          >
            {SORT_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
          <span className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-500 text-[10px]">
            ▼
          </span>
        </div>

        {/* Layout Switcher (Grid vs List View) */}
        <div className="flex items-center gap-1.5 p-1 rounded-2xl bg-[#171825] border border-white/10 shrink-0">
          <button
            type="button"
            onClick={() => onToggleViewMode("grid")}
            title="Grid View"
            aria-label="Grid View"
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl cursor-pointer text-xs uppercase tracking-wider transition select-none ${
              viewMode === "grid"
                ? "bg-[#d4f831] text-[#0e0f17] font-black"
                : "text-slate-400 hover:text-white font-bold"
            }`}
          >
            <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M4 4h6v6H4V4zm10 0h6v6h-6V4zM4 14h6v6H4v-6zm10 0h6v6h-6v-6z" />
            </svg>
            <span>Grid</span>
          </button>
          <button
            type="button"
            onClick={() => onToggleViewMode("list")}
            title="List View"
            aria-label="List View"
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl cursor-pointer text-xs uppercase tracking-wider transition select-none ${
              viewMode === "list"
                ? "bg-[#d4f831] text-[#0e0f17] font-black"
                : "text-slate-400 hover:text-white font-bold"
            }`}
          >
            <svg
              className="w-3.5 h-3.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
            <span>List</span>
          </button>
        </div>
      </div>
    </div>
  );
}

