export default function AttendeeMetrics({ bookingsCount, savedCount, pastCount }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
      <div className="bg-[#171825] border border-white/5 rounded-[2rem] p-6 flex items-center justify-between shadow-xl">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Booked Seats</span>
          <h3 id="metricBookingsCount" className="text-3xl sm:text-4xl font-black text-white mt-1">
            {bookingsCount ?? 0}
          </h3>
          <span className="text-[10px] text-emerald-400 font-bold uppercase tracking-wider">Confirmed RSVPs</span>
        </div>
        <div className="w-14 h-14 rounded-2xl bg-[#d4f831]/10 text-[#d4f831] flex items-center justify-center text-2xl font-bold">
          🎫
        </div>
      </div>

      <div className="bg-[#171825] border border-white/5 rounded-[2rem] p-6 flex items-center justify-between shadow-xl">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Saved Workshops</span>
          <h3 id="metricSavedCount" className="text-3xl sm:text-4xl font-black text-[#7c5cfc] mt-1">
            {savedCount ?? 0}
          </h3>
          <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Bookmarked Events</span>
        </div>
        <div className="w-14 h-14 rounded-2xl bg-[#7c5cfc]/20 text-[#7c5cfc] flex items-center justify-center text-2xl font-bold">
          📌
        </div>
      </div>

      <div className="bg-[#171825] border border-white/5 rounded-[2rem] p-6 flex items-center justify-between shadow-xl">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Past Workshops</span>
          <h3 className="text-3xl sm:text-4xl font-black text-slate-300 mt-1">
            {pastCount ?? 0}
          </h3>
          <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">
            Completed Sessions
          </span>
        </div>
        <div className="w-14 h-14 rounded-2xl bg-white/5 text-slate-400 flex items-center justify-center text-2xl font-bold">
          🏆
        </div>
      </div>
    </div>
  );
}

