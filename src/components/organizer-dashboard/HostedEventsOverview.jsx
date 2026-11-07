import { Link } from "react-router-dom";
import { formatCurrency, formatDate, resolveImageUrl } from "../../utils/formatters";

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

export default function HostedEventsOverview({ events, onPublish }) {
  return (
    <div className="bg-[#171825] border border-white/5 rounded-[2.5rem] overflow-hidden shadow-2xl">
      <div className="p-6 sm:p-8 border-b border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-black uppercase text-white tracking-wide">
            Your Hosted Tech Events
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Overview of active capacity, ticket sales, and participant rosters
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Link
            to="/organizer/events"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#12131e] border border-white/10 hover:border-[#d4f831] text-xs font-bold uppercase tracking-wider text-white transition"
          >
            <span>Manage All ({events.length})</span>
            <span className="text-[#d4f831]">↗</span>
          </Link>
        </div>
      </div>

      {events.length === 0 ? (
        <div className="p-12 text-center text-slate-400 space-y-3">
          <p className="text-sm">No hosted events yet.</p>
          <Link
            to="/organizer/events/create"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#d4f831] text-[#0e0f17] font-black text-xs uppercase tracking-wider hover:bg-[#c5ea24] transition shadow-md"
          >
            + Create Your First Event
          </Link>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#12131e]/70 text-slate-400 uppercase font-black tracking-wider text-[11px]">
              <tr>
                <th className="p-4 pl-6 sm:pl-8">Event Details</th>
                <th className="p-4">Category</th>
                <th className="p-4">Date & Venue</th>
                <th className="p-4">Seat Capacity</th>
                <th className="p-4">Status</th>
                <th className="p-4 pr-6 sm:pr-8 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-slate-300">
              {events.map((event) => {
                const isDraft = event.status === "draft";
                const totalSeats = event.total_seats || 50;
                const bookedSeats = event.booked_seats || 0;
                const pct = Math.min(
                  100,
                  Math.round((bookedSeats / (totalSeats || 1)) * 100)
                );
                const formattedDate = formatDate(event.date_time);

                return (
                  <tr
                    key={event.id}
                    className="hover:bg-white/[0.02] transition"
                  >
                    <td className="p-4 pl-6 sm:pl-8">
                      <div className="flex items-center gap-3">
                        <img
                          src={resolveImageUrl(event.banner_url)}
                          alt={event.title}
                          className={`w-12 h-12 rounded-xl object-cover shrink-0 ${
                            isDraft ? "opacity-60" : ""
                          }`}
                        />
                        <div>
                          <Link
                            to={
                              isDraft
                                ? `/organizer/events/${event.id}/edit`
                                : `/events/${event.id}`
                            }
                            className="font-bold text-white hover:text-[#d4f831] transition block text-xs sm:text-sm"
                          >
                            {event.title}
                          </Link>
                          {isDraft ? (
                            <span className="text-[11px] text-amber-400">
                              Draft Mode • Not visible to public
                            </span>
                          ) : (
                            <span className="text-[11px] text-slate-500">
                              ID: #EV-{event.id} • {formatCurrency(event.price)} Ticket
                            </span>
                          )}
                        </div>
                      </div>
                    </td>

                    <td className="p-4">
                      <span
                        className={`px-2.5 py-0.5 rounded text-[10px] font-black uppercase ${getCategoryBadgeClass(
                          event.category
                        )}`}
                      >
                        {event.category}
                      </span>
                    </td>

                    <td className="p-4">
                      <span className="block font-semibold text-white">
                        {formattedDate}
                      </span>
                      <span className="text-[11px] text-slate-400">
                        {event.venue}
                      </span>
                    </td>

                    <td className="p-4">
                      {isDraft ? (
                        <span className="text-xs text-slate-400 font-bold">
                          0 / {totalSeats} seats
                        </span>
                      ) : (
                        <div className="space-y-1 w-32">
                          <div className="flex items-center justify-between text-[11px] font-bold">
                            <span className="text-[#d4f831]">
                              {bookedSeats} / {totalSeats}
                            </span>
                            <span className="text-slate-400">{pct}%</span>
                          </div>
                          <div className="w-full bg-[#12131e] h-1.5 rounded-full overflow-hidden">
                            <div
                              className="bg-[#d4f831] h-full rounded-full transition-all duration-300"
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                        </div>
                      )}
                    </td>

                    <td className="p-4">
                      {isDraft ? (
                        <span className="px-2.5 py-1 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20 font-black text-[10px] uppercase">
                          Draft
                        </span>
                      ) : (
                        <span className="px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-black text-[10px] uppercase">
                          Published
                        </span>
                      )}
                    </td>

                    <td className="p-4 pr-6 sm:pr-8 text-right space-x-2">
                      {isDraft ? (
                        <button
                          type="button"
                          onClick={() => onPublish(event.id)}
                          className="inline-flex items-center px-3 py-1.5 rounded-full bg-[#d4f831] text-[#0e0f17] font-black uppercase text-[10px] transition hover:bg-[#c5ea24] cursor-pointer"
                        >
                          Publish
                        </button>
                      ) : (
                        <Link
                          to={`/organizer/events/${event.id}/attendees`}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#7c5cfc]/20 hover:bg-[#7c5cfc]/30 text-[#7c5cfc] font-black uppercase text-[10px] transition"
                        >
                          <span>Attendees ({bookedSeats})</span>
                        </Link>
                      )}
                      <Link
                        to={`/organizer/events/${event.id}/edit`}
                        className="inline-flex items-center px-3 py-1.5 rounded-full bg-white/5 hover:bg-white/10 text-slate-300 font-bold uppercase text-[10px] transition"
                      >
                        Edit
                      </Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

