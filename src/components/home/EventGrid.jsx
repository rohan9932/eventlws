import EventCard from "./EventCard";

export default function EventGrid({
  events,
  viewMode,
  onOpenOrganizer,
  onToggleBookmark,
}) {
  if (events.length === 0) {
    return (
      <div className="py-20 text-center rounded-3xl bg-[#171825]/50 border border-white/5 p-8">
        <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center mx-auto mb-3 text-slate-400 text-xl">
          🔍
        </div>
        <h3 className="text-base font-bold text-white mb-1">
          No Upcoming Events Found
        </h3>
        <p className="text-xs text-slate-400 max-w-sm mx-auto">
          We couldn't find any workshops matching your current filters. Try
          selecting another category or venue.
        </p>
      </div>
    );
  }

  const containerClass =
    viewMode === "list"
      ? "events-container-list transition-all duration-300"
      : "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 transition-all duration-300";

  return (
    <div id="eventsContainer" className={containerClass}>
      {events.map((evt) => (
        <EventCard
          key={evt.id}
          event={evt}
          onOpenOrganizer={onOpenOrganizer}
          onToggleBookmark={onToggleBookmark}
        />
      ))}
    </div>
  );
}
