import { formatCurrency, formatDate } from "../../utils/formatters";

export default function AttendeeTableRow({ attendee }) {
  const initials = attendee.name
    ? attendee.name
        .split(" ")
        .map((part) => part[0])
        .join("")
        .substring(0, 2)
        .toUpperCase()
    : "AT";

  const cardholderName =
    attendee.card_holder_name || attendee.cardholder_name || attendee.name;
  const amountVal = attendee.amount_paid ?? attendee.amount ?? 49.0;
  const amountStr = formatCurrency(amountVal);
  const brand = (attendee.card_brand || "VISA").toUpperCase();
  const last4 = attendee.card_last4 || "4242";
  const formattedDate = formatDate(attendee.registered_at || attendee.date);
  const noteText = attendee.notes || attendee.note;

  return (
    <tr className="attendee-row hover:bg-white/[0.02] transition">
      <td className="p-4 pl-6 sm:pl-8">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-[#7c5cfc] text-white font-black flex items-center justify-center shrink-0 text-xs">
            {initials}
          </div>
          <div>
            <span className="attendee-name font-bold text-white block text-xs sm:text-sm">
              {attendee.name}
            </span>
            <span className="text-[10px] text-slate-500 font-mono">
              Cardholder: {cardholderName}
            </span>
          </div>
        </div>
      </td>
      <td className="p-4">
        <span className="attendee-email text-slate-300 font-mono text-xs">
          {attendee.email}
        </span>
      </td>
      <td className="p-4">
        <div className="space-y-1">
          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            PAID {amountStr}
          </span>
          <div className="text-[11px] text-slate-400 font-mono flex items-center gap-1.5">
            <span className="text-[#7c5cfc] font-black text-[10px]">{brand}</span>
            <span>•••• {last4}</span>
          </div>
        </div>
      </td>
      <td className="p-4 text-slate-400">{formattedDate}</td>
      <td className="p-4 pr-6 sm:pr-8 italic text-slate-300 max-w-xs">
        {noteText ? `"${noteText}"` : "—"}
      </td>
    </tr>
  );
}
