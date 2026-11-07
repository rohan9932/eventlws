import { useState, useEffect, useCallback } from "react";
import { createPortal } from "react-dom";
import { Link } from "react-router-dom";
import { STATIC_MOCK_EVENTS } from "../../utils/constants";
import { formatDate, resolveImageUrl } from "../../utils/formatters";

const SEARCH_TAGS = [
  { label: "All", value: "All" },
  { label: "Web Dev", value: "Web Development" },
  { label: "AI & ML", value: "AI & Machine Learning" },
  { label: "DevOps", value: "DevOps & Cloud" },
  { label: "Security", value: "Cyber Security" },
];

export default function SearchModal({ isOpen, onClose }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTag, setSelectedTag] = useState("All");

  const handleClose = useCallback(() => {
    setSearchQuery("");
    setSelectedTag("All");
    onClose();
  }, [onClose]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        handleClose();
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, handleClose]);

  if (!isOpen) return null;

  const filteredEvents = STATIC_MOCK_EVENTS.filter((evt) => {
    const matchesTag =
      selectedTag === "All" || evt.category === selectedTag;

    const query = searchQuery.trim().toLowerCase();
    if (!query) return matchesTag;

    const matchesQuery =
      evt.title?.toLowerCase().includes(query) ||
      evt.description?.toLowerCase().includes(query) ||
      evt.venue?.toLowerCase().includes(query) ||
      evt.organizer_name?.toLowerCase().includes(query);

    return matchesTag && matchesQuery;
  });

  return createPortal(
    <div
      className="fixed inset-0 z-50 bg-[#0e0f17]/85 backdrop-blur-md p-4 flex items-start justify-center pt-16 sm:pt-24 transition-all"
      onClick={handleClose}
    >
      <div
        className="relative w-full max-w-2xl bg-[#171825] border border-white/10 rounded-[2rem] shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-150"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Bar */}
        <div className="p-4 sm:p-5 border-b border-white/5 flex items-center gap-3">
          <svg
            className="w-5 h-5 text-[#d4f831] shrink-0"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2.5"
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
          <input
            id="searchInputField"
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search tech workshops, topics, organizers, or venues..."
            autoFocus
            className="w-full bg-transparent text-sm sm:text-base text-white placeholder-slate-500 focus:outline-none"
          />
          <button
            type="button"
            onClick={handleClose}
            className="p-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition cursor-pointer"
            aria-label="Close search modal"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        {/* Quick Categories */}
        <div className="px-5 py-3 bg-[#12131e]/50 border-b border-white/5 flex items-center gap-2 overflow-x-auto text-[11px] font-bold uppercase tracking-wider text-slate-400">
          <span className="text-[10px] text-slate-500 shrink-0">Tags:</span>
          {SEARCH_TAGS.map((tag) => {
            const isActive = selectedTag === tag.value;
            return (
              <button
                key={tag.value}
                type="button"
                onClick={() => setSelectedTag(tag.value)}
                className={`px-2.5 py-1 rounded-full transition shrink-0 cursor-pointer ${
                  isActive
                    ? "bg-[#d4f831] text-[#0e0f17] font-black"
                    : "bg-white/5 hover:bg-white/10 text-slate-300"
                }`}
              >
                {tag.label}
              </button>
            );
          })}
        </div>

        {/* Search Results Container */}
        <div
          id="searchResultsList"
          className="p-4 max-h-[380px] overflow-y-auto space-y-2"
        >
          {filteredEvents.length === 0 ? (
            <div className="py-12 text-center text-slate-500 text-xs">
              No workshops or topics found matching "{searchQuery}"
            </div>
          ) : (
            filteredEvents.map((evt) => (
              <Link
                key={evt.id}
                to={`/events/${evt.id}`}
                onClick={handleClose}
                className="flex items-center gap-4 p-3 rounded-2xl hover:bg-white/5 transition group"
              >
                <img
                  src={resolveImageUrl(evt.banner_url)}
                  alt={evt.title}
                  className="w-14 h-14 rounded-xl object-cover shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded text-[9px] font-black uppercase bg-[#d4f831]/10 text-[#d4f831]">
                      {evt.category}
                    </span>
                    <span className="text-[11px] text-slate-400">
                      {formatDate(evt.date_time)}
                    </span>
                  </div>
                  <h4 className="text-xs sm:text-sm font-bold text-white group-hover:text-[#d4f831] transition truncate">
                    {evt.title}
                  </h4>
                  <p className="text-[11px] text-slate-400 truncate">
                    {evt.organizer_name} • {evt.venue}
                  </p>
                </div>
                <span className="text-slate-500 group-hover:text-[#d4f831] group-hover:translate-x-1 transition text-sm">
                  ➔
                </span>
              </Link>
            ))
          )}
        </div>

        {/* Footer Shortcut Hint */}
        <div className="px-5 py-2.5 bg-[#12131e] border-t border-white/5 flex items-center justify-between text-[11px] text-slate-500">
          <span>
            Press{" "}
            <kbd className="px-1.5 py-0.5 rounded bg-white/5 text-slate-400 font-mono text-[10px]">
              ESC
            </kbd>{" "}
            to close
          </span>
          <span className="text-[#d4f831] font-bold">Portal Search Active</span>
        </div>
      </div>
    </div>,
    document.body
  );
}
