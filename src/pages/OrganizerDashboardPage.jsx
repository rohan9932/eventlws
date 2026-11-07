import { useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import { STATIC_MOCK_EVENTS } from "../utils/constants";
import OrganizerMetrics from "../components/organizer-dashboard/OrganizerMetrics";
import HostedEventsOverview from "../components/organizer-dashboard/HostedEventsOverview";

const INITIAL_HOSTED_EVENTS = [
  STATIC_MOCK_EVENTS[0], // React 19 (published, 42/50)
  STATIC_MOCK_EVENTS[1], // Next.js 15 (published, 48/60)
  STATIC_MOCK_EVENTS[2], // Tailwind CSS v4 (published, 36/45)
  {
    id: 10,
    title: "Mastering TypeScript: Type-Level Wizardry for Frontend Leads",
    description:
      "Deep dive into conditional types, template literal types, mapped types, and branded types for robust enterprise software.",
    category: "Web Development",
    date_time: "2026-12-10T14:00:00",
    venue: "Dhanmondi Tech Center, Dhaka",
    total_seats: 40,
    booked_seats: 0,
    seats_booked: 0,
    capacity_percentage: 0,
    price: 39.0,
    banner_url:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1200&auto=format&fit=crop&q=80",
    status: "draft",
    organizer_id: 1,
    organizer_name: "Reactive Accelerator Community",
  },
];

export default function OrganizerDashboardPage() {
  const [events, setEvents] = useState(INITIAL_HOSTED_EVENTS);

  const totalEvents = events.length;
  const activeEvents = events.filter((e) => e.status === "published").length;
  const draftEvents = events.filter((e) => e.status === "draft").length;
  const totalAttendees = events.reduce(
    (sum, e) => sum + (e.booked_seats || 0),
    0
  );
  const totalPublishedCapacity = events
    .filter((e) => e.status === "published")
    .reduce((sum, e) => sum + (e.total_seats || 0), 0);
  const fillRate = totalPublishedCapacity
    ? Math.round((totalAttendees / totalPublishedCapacity) * 100)
    : 0;

  const handlePublish = (eventId) => {
    setEvents((prev) =>
      prev.map((e) =>
        e.id === eventId ? { ...e, status: "published" } : e
      )
    );
    toast.success("Event successfully published to the public marketplace!");
  };

  return (
    <main className="max-w-[1440px] xl:max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-10 py-10 sm:py-12 flex-1 w-full space-y-10">
      {/* Organizer Header Banner */}
      <div className="bg-[#171825] border border-white/5 rounded-[2.5rem] p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-2xl relative overflow-hidden">
        <div className="absolute -top-24 -right-24 w-48 h-48 bg-[#7c5cfc]/20 rounded-full blur-3xl pointer-events-none" />

        <div className="flex items-center gap-5 relative">
          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-[#7c5cfc] text-white font-black text-2xl flex items-center justify-center shrink-0 shadow-lg shadow-[#7c5cfc]/30">
            RC
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="text-2xl sm:text-3xl font-black uppercase text-white tracking-tight">
                Reactive{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-200 to-[#d4f831]">
                  Accelerator Community
                </span>
              </h1>
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase bg-[#7c5cfc]/20 text-[#7c5cfc] border border-[#7c5cfc]/30">
                Verified Organizer
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-1">
              organizer@eventlws.com • Leading tech workshop community in Bangladesh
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
