import { useEffect } from "react";
import { createPortal } from "react-dom";
import { Link } from "react-router-dom";
import { STATIC_MOCK_EVENTS } from "../../utils/constants";
import { formatDate, resolveImageUrl, getInitials } from "../../utils/formatters";

export default function OrganizerModal({ organizer, isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen || !organizer) return null;

  // Filter events hosted by this organizer from static data
  const hostedEvents = STATIC_MOCK_EVENTS.filter(
    (evt) =>
      evt.organizer_id === organizer.id ||
      evt.organizer_name === organizer.name
  );

  return createPortal(
    <div
      className="fixed inset-0 z-50 bg-[#0e0f17]/85 backdrop-blur-md p-4 flex items-center justify-center transition-all animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-xl bg-[#141522] border border-white/10 rounded-3xl shadow-2xl overflow-hidden max-h-[85vh] flex flex-col animate-in zoom-in-95 duration-150"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header with gradient */}
        <div className="relative p-6 bg-gradient-to-r from-purple-900/30 via-slate-900/40 to-[#0e0f17] border-b border-white/5 flex items-start justify-between">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl overflow-hidden border-2 border-[#d4f831]/40 shadow-lg bg-[#7c5cfc] flex items-center justify-center shrink-0">
              {organizer.avatar ? (
                <img
                  src={resolveImageUrl(organizer.avatar)}
                  alt={organizer.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <span className="text-xl font-black text-white">
                  {getInitials(organizer.name)}
                </span>
              )}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base sm:text-lg font-black text-white">
                  {organizer.name}
                </h3>
                <span className="px-2 py-0.5 rounded text-[9px] font-black uppercase bg-[#d4f831]/20 text-[#d4f831] border border-[#d4f831]/30">
                  Verified Host
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-1 line-clamp-2">
                {organizer.bio || "Leading tech community and event organizer."}
              </p>
              <div className="flex items-center gap-3 mt-2 text-[11px] text-slate-400">
                {organizer.email && <span>✉ {organizer.email}</span>}
                {organizer.website && (
                  <a
                    href={organizer.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#d4f831] hover:underline flex items-center gap-1"
                  >
                    🌐 Website ↗
                  </a>
                )}
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-slate-400 hover:text-white transition cursor-pointer"
            aria-label="Close modal"
          >
            ✕
          </button>
        </div>

        {/* Hosted Events List */}
        <div className="p-6 overflow-y-auto flex-1 space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="text-xs font-black uppercase text-slate-400 tracking-wider">
              Hosted Events ({hostedEvents.length})
            </h4>
          </div>
          <div className="space-y-3">
            {hostedEvents.length === 0 ? (
              <p className="text-xs text-slate-500 py-4 text-center">
                No published events found for this organizer.
              </p>
            ) : (
              hostedEvents.map((evt) => {
                const total = evt.total_seats || 50;
                const booked = evt.booked_seats || evt.seats_booked || 0;
                const pct = evt.capacity_percentage || Math.round((booked / total) * 100);

                return (
                  <div
                    key={evt.id}
                    className="flex items-center gap-4 p-3 rounded-2xl bg-white/[0.03] border border-white/5 hover:border-white/10 transition group"
                  >
                    <img
                      src={resolveImageUrl(evt.banner_url)}
                      alt={evt.title}
                      className="w-16 h-16 rounded-xl object-cover shrink-0 border border-white/5"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="px-2 py-0.5 rounded text-[8px] font-black uppercase bg-[#d4f831]/10 text-[#d4f831]">
                          {evt.category}
                        </span>
                        <span className="text-[10px] text-slate-400">
                          📅 {formatDate(evt.date_time)}
                        </span>
                      </div>
                      <h4 className="text-xs sm:text-sm font-bold text-white group-hover:text-[#d4f831] transition truncate">
                        <Link to={`/events/${evt.id}`} onClick={onClose}>
                          {evt.title}
                        </Link>
                      </h4>
                      <div className="flex items-center gap-3 mt-1.5 text-[10px] text-slate-400">
                        <span className="truncate">📍 {evt.venue}</span>
                        <span>•</span>
                        <span className="shrink-0">
                          {booked}/{total} seats ({pct}%)
                        </span>
                      </div>
                    </div>
                    <Link
                      to={`/events/${evt.id}`}
                      onClick={onClose}
                      className="px-3 py-1.5 rounded-xl bg-white/5 hover:bg-[#d4f831] hover:text-[#0e0f17] text-white text-[11px] font-bold uppercase transition shrink-0"
                    >
                      View
                    </Link>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-3 bg-[#10111d] border-t border-white/5 flex items-center justify-between text-[11px] text-slate-500">
          <Link
            to={`/organizers/${organizer.id || 1}`}
            onClick={onClose}
            className="text-[#d4f831] hover:underline font-bold flex items-center gap-1"
          >
            <span>View Full Verified Showcase</span>
            <span>↗</span>
          </Link>
          <button
            type="button"
            onClick={onClose}
            className="text-slate-400 hover:text-white transition font-bold cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}

