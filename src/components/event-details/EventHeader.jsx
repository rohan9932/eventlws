import { Link } from "react-router-dom";

export default function EventHeader({
  isBookmarked,
  onToggleBookmark,
  onShareLink,
}) {
  return (
    <div className="flex items-center justify-between">
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#d4f831] hover:underline"
      >
        <span>← Back to All Events</span>
      </Link>
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onToggleBookmark}
          title={isBookmarked ? "Remove Bookmark" : "Bookmark Event"}
          className={`p-3 rounded-full bg-[#171825] border border-white/5 transition cursor-pointer ${
            isBookmarked
              ? "text-rose-500"
              : "text-slate-300 hover:text-rose-500"
          }`}
        >
          <svg
            className="w-4 h-4 fill-current"
            viewBox="0 0 24 24"
            fill={isBookmarked ? "currentColor" : "none"}
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"
            />
          </svg>
        </button>
        <button
          type="button"
          onClick={onShareLink}
          title="Share Event"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#171825] border border-white/5 text-slate-200 text-xs font-bold uppercase tracking-wider hover:border-[#d4f831] transition cursor-pointer"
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
              d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"
            />
          </svg>
          <span>Share Link</span>
        </button>
      </div>
    </div>
  );
}

