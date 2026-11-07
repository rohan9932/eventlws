export default function OrganizerMetrics({
  totalEvents,
  totalAttendees,
  activeEvents,
  draftEvents,
  fillRate,
}) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      <div className="bg-[#171825] border border-white/5 rounded-[2rem] p-6 shadow-xl">
        <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
          Total Hosted Events
        </span>
        <h3 className="text-3xl sm:text-4xl font-black text-white mt-2">
          {totalEvents}
        </h3>
        <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">
          Lifetime Workshops
        </span>
      </div>

      <div className="bg-[#171825] border border-white/5 rounded-[2rem] p-6 shadow-xl">
        <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
          Total Attendees / RSVPs
        </span>
        <h3 className="text-3xl sm:text-4xl font-black text-[#d4f831] mt-2">
          {totalAttendees}
        </h3>
        <span className="text-[10px] text-emerald-400 font-bold uppercase tracking-wider">
          {fillRate}% Seat Fill Rate
        </span>
      </div>

      <div className="bg-[#171825] border border-white/5 rounded-[2rem] p-6 shadow-xl">
        <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
          Published Active
        </span>
        <h3 className="text-3xl sm:text-4xl font-black text-[#7c5cfc] mt-2">
          {activeEvents}
        </h3>
        <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">
          Live & Accept RSVPs
        </span>
      </div>

      <div className="bg-[#171825] border border-white/5 rounded-[2rem] p-6 shadow-xl">
        <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
          Drafts Pending
        </span>
        <h3 className="text-3xl sm:text-4xl font-black text-amber-400 mt-2">
          {draftEvents}
        </h3>
        <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">
          In Preparation
        </span>
      </div>
    </div>
  );
}

