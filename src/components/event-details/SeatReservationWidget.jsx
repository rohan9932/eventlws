import { Link } from "react-router-dom";
import { formatDateTime, resolveImageUrl, getInitials } from "../../utils/formatters";

export default function SeatReservationWidget({
  event,
  isRegistered,
  onBookSeat,
  onCancelRegistration,
  onOpenOrganizer,
}) {
  const total = event.total_seats || 50;
  const booked = event.booked_seats || event.seats_booked || 0;
  const pct =
    event.capacity_percentage ||
    Math.min(100, Math.round((booked / total) * 100));
  const seatsLeft = Math.max(0, total - booked);
  const isSoldOut = seatsLeft === 0;

  const isFree = Number(event.price) === 0;
  const priceDisplay = isFree ? "Free" : `$${Number(event.price).toFixed(2)}`;

  const organizer = event.organizer || {
    id: event.organizer_id,
    name: event.organizer_name,
    avatar: event.organizer_avatar,
    bio: "Event Organizer",
  };

  return (
    <div className="bg-[#171825] border border-white/5 rounded-[2rem] p-8 space-y-6 shadow-xl sticky top-28">
      {/* Header */}
      <div className="flex items-center justify-between">
        <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">
          Seat Reservation
        </span>
        <span className="text-xs font-black text-[#d4f831] uppercase">
          {priceDisplay}{" "}
          <span className="text-[10px] text-slate-400 font-medium">
            / Standard Pass
          </span>
        </span>
      </div>

      {/* Seat Capacity Progress */}
      <div className="p-5 bg-[#0e0f17]/80 rounded-2xl border border-white/5">
        <div className="flex items-center justify-between text-xs mb-2">
          <span className="text-slate-400 font-medium">Capacity Filled</span>
          <span id="capacityPercentText" className="font-black text-[#d4f831]">
            {pct}%
          </span>
        </div>
        <div className="w-full bg-[#171825] rounded-full h-2 overflow-hidden mb-2">
          <div
            id="capacityProgressBar"
            className="bg-[#d4f831] h-2 rounded-full transition-all duration-500"
            style={{ width: `${pct}%` }}
          />
        </div>
        <p id="seatsLeftText" className="text-[11px] text-slate-400 text-center">
          {booked} / {total} seats booked ({seatsLeft} seats left)
        </p>
      </div>

      {/* Booking Action Button Wrapper */}
      <div id="bookingActionWrapper">
        {isRegistered ? (
          <button
            type="button"
            onClick={onCancelRegistration}
            className="w-full py-4 rounded-full bg-rose-500/20 hover:bg-rose-500/30 text-rose-400 border border-rose-500/30 font-black text-xs uppercase tracking-wider transition shadow-lg cursor-pointer"
          >
            Cancel Registration
          </button>
        ) : isSoldOut ? (
          <button
            type="button"
            disabled
            className="w-full py-4 rounded-full bg-slate-800 text-slate-500 font-black text-xs uppercase tracking-wider cursor-not-allowed"
          >
            Sold Out
          </button>
        ) : (
          <button
            type="button"
            onClick={onBookSeat}
            id="bookSeatCtaBtn"
            className="w-full py-4 rounded-full bg-[#d4f831] hover:bg-[#c5ea24] text-[#0e0f17] font-black text-xs uppercase tracking-wider transition shadow-lg shadow-[#d4f831]/10 flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>Book Seat & Pay {priceDisplay}</span>
            <span>↗</span>
          </button>
        )}
      </div>

      {/* Date & Venue Info */}
      <div className="space-y-3 pt-6 border-t border-white/5 text-xs text-slate-300">
        <div className="flex items-center gap-3">
          <span className="text-[#d4f831]">📅</span>
          <span>{formatDateTime(event.date_time)}</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-[#d4f831]">📍</span>
          <span>{event.venue}</span>
        </div>
      </div>

      {/* Host & Organizer Card */}
      <div className="pt-6 border-t border-white/5">
        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block mb-3">
          Host & Organizer
        </span>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => onOpenOrganizer(organizer)}
              className="w-10 h-10 rounded-full overflow-hidden bg-[#7c5cfc] flex items-center justify-center text-white text-xs font-black shrink-0 border border-[#d4f831]/30 cursor-pointer hover:opacity-80 transition"
              title="View quick profile"
            >
              {organizer.avatar ? (
                <img
                  src={resolveImageUrl(organizer.avatar)}
                  alt={organizer.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                getInitials(organizer.name)
              )}
            </button>
            <div>
              <button
                type="button"
                onClick={() => onOpenOrganizer(organizer)}
                className="text-xs font-bold text-white hover:text-[#d4f831] transition text-left cursor-pointer"
              >
                {organizer.name}
              </button>
              <span className="text-[10px] text-slate-400 block">
                {organizer.bio || "Event Organizer"}
              </span>
            </div>
          </div>
          <Link
            to={`/organizers/${organizer.id || 1}`}
            className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-[#d4f831] hover:text-[#0e0f17] text-slate-300 text-[11px] font-bold transition flex items-center gap-1 cursor-pointer"
          >
            Profile ↗
          </Link>
        </div>
      </div>
    </div>
  );
}

