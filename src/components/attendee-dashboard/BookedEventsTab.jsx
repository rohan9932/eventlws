import { Link } from "react-router-dom";
import BookedEventCard from "./BookedEventCard";

export default function BookedEventsTab({ events, onCancel }) {
  if (!events || events.length === 0) {
    return (
      <div className="bg-[#171825] border border-white/5 rounded-[2rem] p-12 text-center shadow-xl space-y-4">
        <div className="w-16 h-16 rounded-2xl bg-white/5 text-3xl flex items-center justify-center mx-auto text-slate-400">
          🎫
        </div>
        <div className="space-y-1">
          <h3 className="text-lg font-black uppercase text-white tracking-wide">
            No Booked Events Yet
          </h3>
          <p className="text-xs text-slate-400 max-w-md mx-auto">
            You haven&apos;t booked any event seats yet. Discover upcoming workshops and secure your digital pass!
          </p>
        </div>
        <div>
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#d4f831] text-[#0e0f17] font-black text-xs uppercase tracking-wider hover:bg-[#c5ea24] transition shadow-lg shadow-[#d4f831]/20"
          >
            Browse Workshops
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div id="tabContentBookings" className="space-y-4">
      {events.map((event) => (
        <BookedEventCard
          key={event.registration_id || event.id || event.event_id}
          event={event}
          onCancel={onCancel}
        />
      ))}
    </div>
  );
}
