import { Link } from "react-router-dom";
import { formatCurrency, formatDate } from "../../utils/formatters";

export default function AttendeesHeader({
  event,
  attendeesCount,
  totalRevenue,
}) {
  const formattedDate = formatDate(event.date_time);

  return (
    <div className="bg-[#171825] border border-white/5 rounded-[2.5rem] p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-2xl relative overflow-hidden">
      <div className="space-y-1.5">
        <Link
          to="/organizer/events"
          className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#d4f831] hover:underline mb-1"
        >
          <span>←</span>
          <span>Back to Manage Events</span>
        </Link>
        <div className="flex flex-wrap items-center gap-2.5">
          <h1 className="text-2xl sm:text-3xl font-black uppercase text-white tracking-tight">
            Registered{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-200 to-[#d4f831]">
              Attendees
            </span>
          </h1>
          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            {attendeesCount} Confirmed RSVPs
          </span>
        </div>
        <p className="text-xs text-slate-400">
          {event.title} • {formattedDate} • {event.venue}
        </p>
      </div>

      {/* Revenue Badge */}
      <div className="flex items-center gap-4 bg-[#12131e] px-5 py-3 rounded-2xl border border-white/5 shrink-0 self-end md:self-center">
        <div>
          <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
            Total Collected
          </span>
          <span className="text-xl sm:text-2xl font-black text-[#d4f831]">
            {formatCurrency(totalRevenue)}
          </span>
        </div>
        <div className="h-8 w-px bg-white/10" />
        <div>
          <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
            Payout Status
          </span>
          <span className="text-xs font-bold text-emerald-400">
            Stripe Verified
          </span>
        </div>
      </div>
    </div>
  );
}

