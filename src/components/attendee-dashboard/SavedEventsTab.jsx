import { Link } from "react-router-dom";
import { formatDate, resolveImageUrl } from "../../utils/formatters";

function getCategoryBadgeClass(category) {
  switch (category) {
    case "Web Development":
    case "Mobile Development":
      return "bg-[#d4f831]/10 text-[#d4f831]";
    case "AI & Machine Learning":
      return "bg-[#7c5cfc]/20 text-[#7c5cfc]";
    case "DevOps & Cloud":
      return "bg-emerald-500/10 text-emerald-400";
    case "Cyber Security":
      return "bg-rose-500/10 text-rose-400";
    case "Data Engineering":
      return "bg-amber-500/10 text-amber-400";
    default:
      return "bg-[#d4f831]/10 text-[#d4f831]";
  }
}

export default function SavedEventsTab({ events, onRemoveBookmark }) {
  if (!events || events.length === 0) {
    return (
      <div className="bg-[#171825] border border-white/5 rounded-[2rem] p-12 text-center shadow-xl space-y-4">
        <div className="w-16 h-16 rounded-2xl bg-white/5 text-3xl flex items-center justify-center mx-auto text-slate-400">
          📌
        </div>
        <div className="space-y-1">
          <h3 className="text-lg font-black uppercase text-white tracking-wide">
            No Saved Events
          </h3>
          <p className="text-xs text-slate-400 max-w-md mx-auto">
            You haven&apos;t bookmarked any workshops yet. Save events you&apos;re interested in to easily access them here.
          </p>
        </div>
        <div>
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#d4f831] text-[#0e0f17] font-black text-xs uppercase tracking-wider hover:bg-[#c5ea24] transition shadow-lg shadow-[#d4f831]/20"
          >
            Discover Events
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div id="tabContentSaved" className="space-y-4">
      {events.map((event) => {
        const totalSeats = event.total_seats ?? event.capacity ?? 50;
        const bookedSeats = event.booked_seats ?? event.seats_booked ?? 0;
        const remainingSeats = Math.max(0, totalSeats - bookedSeats);
        const formattedDate = formatDate(event.date_time);

        return (
          <div
            key={event.id}
            className="bg-[#171825] border border-white/5 rounded-[2rem] p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-xl hover:border-white/10 transition"
          >
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
              <img
                src={resolveImageUrl(event.banner_url)}
                alt={event.title}
                className="w-24 h-24 rounded-2xl object-cover shrink-0"
              />
              <div className="space-y-1">
                <span
                  className={`px-2.5 py-0.5 rounded text-[10px] font-black uppercase ${getCategoryBadgeClass(
                    event.category
                  )}`}
                >
                  {event.category}
                </span>
                <h3 className="text-base font-black uppercase text-white tracking-wide">
                  {event.title}
                </h3>
                <p className="text-xs text-slate-400">
                  {formattedDate} • {event.venue}
                </p>
                <p className="text-[11px] text-[#d4f831] font-bold">
                  {totalSeats} Total Seats • {remainingSeats} Seats Remaining
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3 shrink-0 self-end sm:self-center">
              <Link
                to={`/events/${event.id}`}
                className="px-5 py-2.5 rounded-full bg-[#d4f831] text-[#0e0f17] font-black text-xs uppercase tracking-wider hover:bg-[#c5ea24] transition shadow-md"
              >
                Book Seat ↗
              </Link>
              <button
                type="button"
                onClick={() => onRemoveBookmark(event.id)}
                className="p-2.5 rounded-full bg-white/5 hover:bg-white/10 text-[#d4f831] transition cursor-pointer"
                title="Remove Bookmark"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                </svg>
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}
