import { Link } from "react-router-dom";
import { formatDateTime, resolveImageUrl } from "../../utils/formatters";

export default function EventCard({
  event,
  onOpenOrganizer,
  onToggleBookmark,
}) {
  const total = event.total_seats || 50;
  const booked = event.booked_seats || event.seats_booked || 0;
  const pct =
    event.capacity_percentage ||
    Math.min(100, Math.round((booked / total) * 100));

  const isFree = Number(event.price) === 0;
  const priceDisplay = isFree ? "Free" : `$${Number(event.price).toFixed(2)} USD`;

  const organizerData = event.organizer || {
    id: event.organizer_id,
    name: event.organizer_name,
    avatar: event.organizer_avatar,
  };

  return (
    <div className="event-card group" data-category={event.category}>
      {/* Thumbnail */}
      <div className="card-thumb relative rounded-2xl overflow-hidden">
        <img
          src={resolveImageUrl(event.banner_url)}
          alt={event.title}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#171825] via-transparent to-black/30" />

        {/* Category Badge */}
        <div className="absolute top-3 left-3">
          <span className="px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider bg-[#d4f831] text-[#0e0f17]">
            {event.category}
          </span>
        </div>

        {/* Bookmark Action */}
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            onToggleBookmark(event.id);
          }}
          title={event.is_bookmarked ? "Remove Bookmark" : "Bookmark Event"}
          className={`absolute top-3 right-3 p-2.5 rounded-full bg-black/60 backdrop-blur-md border border-white/10 transition shadow-md cursor-pointer ${
            event.is_bookmarked
              ? "text-rose-500"
              : "text-slate-300 hover:text-rose-500"
          }`}
        >
          <svg
            className="w-4 h-4 fill-current"
            viewBox="0 0 24 24"
            fill={event.is_bookmarked ? "currentColor" : "none"}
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

        {/* Date Time Badge */}
        <div className="absolute bottom-3 left-3 flex items-center gap-1.5 text-[11px] font-bold text-white bg-black/60 backdrop-blur-md px-3 py-1 rounded-full border border-white/10">
          <span className="text-[#d4f831]">📅</span>
          <span>{formatDateTime(event.date_time)}</span>
        </div>
      </div>

      {/* Content */}
      <div className="card-content">
        <div>
          {/* Venue */}
          <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-1.5">
            <svg
              className="w-3.5 h-3.5 text-[#7c5cfc] shrink-0"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
              />
            </svg>
            <span className="truncate">{event.venue}</span>
          </div>

          {/* Title */}
          <h3 className="text-base sm:text-lg font-black uppercase text-white group-hover:text-[#d4f831] transition line-clamp-2 leading-snug">
            <Link to={`/events/${event.id}`}>{event.title}</Link>
          </h3>

          {/* Host */}
          <div className="flex flex-wrap items-center gap-2 mt-2">
            <span className="text-xs text-slate-400">By</span>
            <button
              type="button"
              onClick={() => onOpenOrganizer(organizerData)}
              className="text-xs font-bold text-slate-200 hover:text-[#d4f831] hover:underline transition cursor-pointer"
            >
              {event.organizer_name}
            </button>
            <span className="text-slate-600 text-[10px]">•</span>
            <button
              type="button"
              onClick={() => onOpenOrganizer(organizerData)}
              className="inline-flex items-center gap-1 text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#7c5cfc]/20 text-[#7c5cfc] hover:bg-[#7c5cfc] hover:text-white border border-[#7c5cfc]/30 transition shadow-sm cursor-pointer"
            >
              <span>View Organiser</span>
              <span>↗</span>
            </button>
          </div>

          {/* Description */}
          <p className="card-desc text-xs text-slate-400 mt-2 line-clamp-2 leading-relaxed">
            {event.description}
          </p>
        </div>

        {/* Capacity Progress Bar */}
        <div className="mt-4 pt-3 border-t border-white/5 space-y-1.5">
          <div className="flex items-center justify-between text-[11px] font-bold">
            <span className="text-slate-400">Seats Reserved</span>
            <span className="text-[#d4f831]">
              {booked} / {total} ({pct}%)
            </span>
          </div>
          <div className="w-full h-1.5 bg-black/40 rounded-full overflow-hidden">
            <div
              className="h-full bg-[#d4f831] rounded-full transition-all duration-500"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="card-footer">
        <div className="flex flex-col">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
            Pass Price
          </span>
          <span className="text-xs font-black uppercase text-[#d4f831]">
            {priceDisplay}
          </span>
        </div>
        <Link
          to={`/events/${event.id}`}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#7c5cfc] hover:bg-[#6c4ce8] text-white font-black text-xs uppercase tracking-wider transition shadow-md"
        >
          <span>Book Seat</span>
          <span className="w-4 h-4 rounded-full bg-white/20 flex items-center justify-center text-[10px]">
            ↗
          </span>
        </Link>
      </div>
    </div>
  );
}

