import { Link } from "react-router-dom";
import OrganizerMetrics from "../components/organizer-dashboard/OrganizerMetrics";
import HostedEventsOverview from "../components/organizer-dashboard/HostedEventsOverview";
import {
  useOrganizerDashboard,
  useToggleEventStatus,
} from "../hooks/useOrganizerDashboard";
import { useAuth } from "../hooks/useAuth";
import { getInitials } from "../utils/formatters";

export default function OrganizerDashboardPage() {
  const { user } = useAuth();
  const { data } = useOrganizerDashboard();
  const { mutate: toggleStatus } = useToggleEventStatus();

  const events = data?.events || [];
  const stats = data?.stats || {};

  const totalEvents = stats.totalEvents ?? events.length;
  const activeEvents =
    stats.activeEvents ??
    events.filter((e) => e.status === "published").length;
  const draftEvents =
    stats.draftEvents ?? events.filter((e) => e.status === "draft").length;
  const totalAttendees =
    stats.totalAttendees ??
    events.reduce((sum, e) => sum + (e.seats_booked || e.booked_seats || 0), 0);

  const totalPublishedCapacity = events
    .filter((e) => e.status === "published")
    .reduce((sum, e) => sum + (e.total_seats || 0), 0);
  const fillRate = totalPublishedCapacity
    ? Math.round((totalAttendees / totalPublishedCapacity) * 100)
    : 0;

  const handlePublish = (eventId) => {
    toggleStatus({ id: eventId, status: "published" });
  };

  const organizerName = user?.name || "Reactive Accelerator Community";
  const organizerEmail = user?.email || "organizer@eventlws.com";
  const organizerBio =
    user?.bio || "Leading tech workshop community in Bangladesh";

  return (
    <main className="max-w-[1440px] xl:max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-10 py-10 sm:py-12 flex-1 w-full space-y-10">
      {/* Organizer Header Banner */}
      <div className="bg-[#171825] border border-white/5 rounded-[2.5rem] p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-2xl relative overflow-hidden">
        <div className="absolute -top-24 -right-24 w-48 h-48 bg-[#7c5cfc]/20 rounded-full blur-3xl pointer-events-none" />

        <div className="flex items-center gap-5 relative">
          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-[#7c5cfc] text-white font-black text-2xl flex items-center justify-center shrink-0 shadow-lg shadow-[#7c5cfc]/30">
            {getInitials(organizerName)}
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="text-2xl sm:text-3xl font-black uppercase text-white tracking-tight">
                {organizerName}
              </h1>
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase bg-[#7c5cfc]/20 text-[#7c5cfc] border border-[#7c5cfc]/30">
                Verified Organizer
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-1">
              {organizerEmail} • {organizerBio}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/organizer/events/create"
            className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-[#d4f831] text-[#0e0f17] font-black text-xs uppercase tracking-wider hover:bg-[#c5ea24] transition shadow-lg shadow-[#d4f831]/15"
          >
            <span>+ Create New Event</span>
            <span className="w-5 h-5 rounded-full bg-[#0e0f17] text-[#d4f831] flex items-center justify-center text-[10px]">
              ↗
            </span>
          </Link>
        </div>
      </div>

      {/* 4 Key Metrics Overview Cards */}
      <OrganizerMetrics
        totalEvents={totalEvents}
        totalAttendees={totalAttendees}
        activeEvents={activeEvents}
        draftEvents={draftEvents}
        fillRate={fillRate || 92}
      />

      {/* Hosted Events Table / Management */}
      <HostedEventsOverview events={events} onPublish={handlePublish} />
    </main>
  );
}
