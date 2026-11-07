import { Link } from "react-router-dom";
import { formatDateTime, resolveImageUrl } from "../../utils/formatters";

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

export default function ManageEventCard({ event, onTogglePublish, onDelete }) {
  const isDraft = event.status === "draft";
  const totalSeats = event.total_seats || 50;
  const bookedSeats = event.booked_seats || 0;
  const pct = Math.min(
    100,
    Math.round((bookedSeats / (totalSeats || 1)) * 100)
  );
  const formattedDateTime = formatDateTime(event.date_time);

  return (
    <div
      className={`manage-event-card bg-[#171825] border border-white/5 rounded-[2.5rem] p-6 sm:p-7 shadow-xl hover:border-white/10 transition ${
        isDraft ? "opacity-80" : ""
      }`}
      data-status={event.status}
    >
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
          <img
            src={resolveImageUrl(event.banner_url)}
            alt={event.title}
            className="w-24 h-24 rounded-2xl object-cover shrink-0"
          />
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              {isDraft ? (
                <span className="status-badge px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase bg-amber-500/10 text-amber-400 border border-amber-500/20">
                  Draft Mode
                </span>
              ) : (
                <span className="status-badge px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  Published
                </span>
              )}
              <span
                className={`px-2.5 py-0.5 rounded text-[10px] font-black uppercase ${getCategoryBadgeClass(
                  event.category
                )}`}
              >
                {event.category}
              </span>
              <span className="text-[11px] text-slate-400 font-mono">
                #EV-{event.id}
              </span>
            </div>
            <h3 className="event-title text-base sm:text-lg font-black uppercase text-white tracking-wide">
              {event.title}
            </h3>
            <p className="text-xs text-slate-400">
              {formattedDateTime} • {event.venue}
            </p>

            {/* Capacity Bar */}
            <div className="flex items-center gap-3 pt-1">
              <div className="w-36 bg-[#12131e] h-2 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-300 ${
                    isDraft ? "bg-amber-400" : "bg-[#d4f831]"
                  }`}
                  style={{ width: isDraft ? "0%" : `${pct}%` }}
                />
              </div>
              <span
                className={`text-[11px] font-black ${
                  isDraft ? "text-amber-400" : "text-[#d4f831]"
                }`}
              >
                {isDraft
                  ? `0 / ${totalSeats} seats booked (0%)`
                  : `${bookedSeats} / ${totalSeats} seats booked (${pct}%)`}
              </span>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-wrap items-center gap-2.5 shrink-0 self-end lg:self-center">
          {isDraft ? (
            <span className="px-4 py-2.5 rounded-full bg-white/5 text-slate-400 font-black text-xs uppercase tracking-wider">
              Attendees (0)
            </span>
          ) : (
            <Link
              to={`/organizer/events/${event.id}/attendees`}
              className="px-4 py-2.5 rounded-full bg-[#7c5cfc]/20 hover:bg-[#7c5cfc]/30 text-[#7c5cfc] font-black text-xs uppercase tracking-wider transition"
            >
              Attendees ({bookedSeats})
            </Link>
          )}

          {isDraft ? (
            <button
              type="button"
              onClick={() => onTogglePublish(event.id)}
              className="publish-toggle-btn px-4 py-2.5 rounded-full bg-[#d4f831] hover:bg-[#c5ea24] text-[#0e0f17] font-black text-xs uppercase tracking-wider transition shadow-md cursor-pointer"
            >
              Publish Now
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onTogglePublish(event.id)}
              className="publish-toggle-btn px-4 py-2.5 rounded-full bg-[#12131e] border border-white/10 hover:border-amber-400 text-slate-300 hover:text-white font-bold text-xs uppercase tracking-wider transition cursor-pointer"
            >
              Unpublish
            </button>
          )}

          <Link
            to={`/organizer/events/${event.id}/edit`}
            className="px-4 py-2.5 rounded-full bg-[#12131e] border border-white/10 hover:border-[#d4f831] text-slate-300 hover:text-white font-bold text-xs uppercase tracking-wider transition"
          >
            Edit
          </Link>

          <button
            type="button"
            onClick={() => onDelete(event)}
            className="px-4 py-2.5 rounded-full bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/20 font-bold text-xs uppercase tracking-wider transition cursor-pointer"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

