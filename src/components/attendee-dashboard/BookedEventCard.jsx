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

export default function BookedEventCard({ event, onCancel }) {
  const targetId = event.id || event.event_id;
  const hostName =
    event.organizer_name || event.organizer?.name || "Reactive Accelerator Community";
  const formattedDateTime = formatDateTime(event.date_time);
  const brand = event.card_brand ? event.card_brand.toUpperCase() : "Card";
  const last4 = event.card_last4 || "4242";
  const amount = event.amount_paid ?? event.price;
  const paymentText =
    amount && Number(amount) > 0
      ? `💳 PAID $${Number(amount).toFixed(2)} • ${brand} •••• ${last4}`
      : "💳 FREE RSVP • Confirmed";

  return (
    <div className="bg-[#171825] border border-white/5 rounded-[2rem] p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-xl hover:border-white/10 transition">
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
        <img
          src={resolveImageUrl(event.banner_url)}
          alt={event.title}
          className="w-24 h-24 rounded-2xl object-cover shrink-0"
        />
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`px-2.5 py-0.5 rounded text-[10px] font-black uppercase ${getCategoryBadgeClass(
                event.category
              )}`}
            >
              {event.category}
            </span>
            <span className="px-2.5 py-0.5 rounded text-[10px] font-black uppercase bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              {paymentText}
            </span>
          </div>
          <h3 className="text-base font-black uppercase text-white tracking-wide">
            {event.title}
          </h3>
          <p className="text-xs text-slate-400">
            {formattedDateTime} • {event.venue}
          </p>
          <p className="text-[11px] text-slate-500">
            Host: {hostName} • 1 Seat Confirmed
          </p>
        </div>
      </div>
      <div className="flex items-center gap-3 shrink-0 self-end sm:self-center">
        <Link
          to={`/events/${targetId}`}
          className="px-5 py-2.5 rounded-full bg-[#12131e] border border-white/10 hover:border-[#d4f831] text-xs font-bold uppercase tracking-wider text-white transition"
        >
          View Event
        </Link>
        <button
          type="button"
          onClick={() => onCancel(targetId)}
          className="px-5 py-2.5 rounded-full bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/20 text-xs font-bold uppercase tracking-wider transition cursor-pointer"
        >
          Cancel Seat
        </button>
      </div>
    </div>
  );
}
