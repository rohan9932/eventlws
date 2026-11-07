import { useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { VERIFIED_ORGANIZERS, STATIC_MOCK_EVENTS } from "../utils/constants";
import { resolveImageUrl, formatCurrency, formatDateTime } from "../utils/formatters";

// Extra events defined specifically in organizer-profile.html template
const ORGANIZER_EXTRA_EVENTS = [
  {
    id: 101,
    title: "Practical Fine-Tuning of Open Source LLMs with LoRA",
    description: "Master QLoRA, parameter-efficient adaptations, and instruction tuning on custom enterprise datasets.",
    category: "AI & ML",
    date_time: "2026-11-27T10:00:00",
    venue: "Banani Club Auditorium, Dhaka",
    price: 89.0,
    booked_seats: 54,
    total_seats: 70,
    banner_url: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=800&auto=format&fit=crop&q=90",
    organizer_id: 2,
    status: "published",
  },
  {
    id: 102,
    title: "Zero to Production with Kubernetes & GitOps",
    description: "Production cluster provisioning, ArgoCD declarative deployments, Helm charts, and service meshes.",
    category: "DevOps & Cloud",
    date_time: "2026-11-28T17:00:00",
    venue: "Banani IT Park, Dhaka",
    price: 55.0,
    booked_seats: 32,
    total_seats: 40,
    banner_url: "https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?w=800&auto=format&fit=crop&q=90",
    organizer_id: 3,
    status: "published",
  },
  {
    id: 103,
    title: "Cloud Security & Penetration Testing Boot Camp",
    description: "Hands-on offensive security, AWS IAM privilege escalation, container escapes, and modern SIEM logging.",
    category: "Cyber Security",
    date_time: "2026-12-05T09:30:00",
    venue: "Uttara Convention Hall, Dhaka",
    price: 99.0,
    booked_seats: 34,
    total_seats: 50,
    banner_url: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&auto=format&fit=crop&q=90",
    organizer_id: 4,
    status: "published",
  },
  {
    id: 104,
    title: "Cross-Platform Mastery: Flutter 3.24 & Riverpod Flow",
    description: "Clean architecture, offline SQLite caching, reactive animations, and App Store submission pipelines.",
    category: "Mobile Development",
    date_time: "2026-12-12T16:00:00",
    venue: "Mohakhali DOHS Community Center, Dhaka",
    price: 45.0,
    booked_seats: 38,
    total_seats: 50,
    banner_url: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&auto=format&fit=crop&q=90",
    organizer_id: 5,
    status: "published",
  },
];

export default function OrganizerProfilePage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const parsedId = Number(id);
  const isValidParamId =
    !isNaN(parsedId) && VERIFIED_ORGANIZERS.some((o) => o.id === parsedId);

  const [selectedOrgId, setSelectedOrgId] = useState(1);

  const activeOrgId = isValidParamId ? parsedId : selectedOrgId;

  const activeOrganizer =
    VERIFIED_ORGANIZERS.find((o) => o.id === activeOrgId) ||
    VERIFIED_ORGANIZERS[0];

  const handleSelectOrganizer = (orgId) => {
    setSelectedOrgId(orgId);
    navigate(`/organizers/${orgId}`);
  };

  // Combine static events and template extra events for this organizer
  const allEvents = [...STATIC_MOCK_EVENTS, ...ORGANIZER_EXTRA_EVENTS];
  const hostedEvents = allEvents.filter(
    (e) =>
      e.organizer_id === activeOrganizer.id ||
      e.organizer?.id === activeOrganizer.id ||
      e.organizer_name === activeOrganizer.name
  );

  return (
    <div className="max-w-[1440px] xl:max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-10 py-10 flex-1 w-full space-y-10">
      {/* Back Link & Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#d4f831] hover:underline mb-2"
          >
            <span>← Back to All Events</span>
          </Link>
          <h1 className="text-3xl sm:text-5xl font-black uppercase text-white tracking-tight">
            VERIFIED{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-200 to-[#d4f831]">
              ORGANIZERS
            </span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1 max-w-xl font-normal">
            Browse trusted developer communities, research collectives, and cloud
            academies hosting premier technology events across Bangladesh.
          </p>
        </div>

        {/* Organizer Selector Pills */}
        <div className="flex flex-wrap items-center gap-2 bg-[#171825] p-2 rounded-2xl border border-white/5">
          {VERIFIED_ORGANIZERS.map((org) => {
            const isSelected = org.id === activeOrganizer.id;
            return (
              <button
                key={org.id}
                type="button"
                onClick={() => handleSelectOrganizer(org.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition select-none cursor-pointer border ${
                  isSelected
                    ? "bg-[#d4f831] text-[#0e0f17] border-[#d4f831] shadow-md shadow-[#d4f831]/20"
                    : "bg-white/5 text-slate-300 border-transparent hover:bg-white/10 hover:text-white"
                }`}
              >
                {org.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Organizer Panel */}
      <div className="space-y-8 animate-in fade-in duration-200">
        {/* Profile Banner Card */}
        <div className="relative bg-[#171825] border border-white/10 rounded-[2.5rem] p-8 sm:p-10 shadow-2xl overflow-hidden">
          <div className="absolute -right-20 -top-20 w-96 h-96 bg-[#7c5cfc]/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-8 border-b border-white/5">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
              <img
                src={resolveImageUrl(activeOrganizer.avatar)}
                alt={activeOrganizer.name}
                className="w-24 h-24 rounded-3xl object-cover border-4 border-[#d4f831]/40 shadow-xl shrink-0"
              />
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <h2 className="text-2xl sm:text-3xl font-black text-white">
                    {activeOrganizer.name}
                  </h2>
                  <span className="px-3 py-1 rounded-full text-[10px] font-black uppercase bg-[#d4f831]/20 text-[#d4f831] border border-[#d4f831]/30">
                    {activeOrganizer.badge}
                  </span>
                </div>
                <p className="text-sm text-slate-400 mt-1.5 max-w-xl">
                  {activeOrganizer.bio}
                </p>
                <div className="flex flex-wrap items-center gap-4 mt-3 text-xs text-slate-400">
                  <span className="flex items-center gap-1.5">
                    ✉ {activeOrganizer.email}
                  </span>
                  <span>•</span>
                  {activeOrganizer.website && (
                    <>
                      <a
                        href={activeOrganizer.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#d4f831] hover:underline flex items-center gap-1 font-bold"
                      >
                        🌐 Website ↗
                      </a>
                      <span>•</span>
                    </>
                  )}
                  <span className="text-slate-400">
                    📍 {activeOrganizer.location}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6">
            <div className="p-4 rounded-2xl bg-[#0e0f17]/60 border border-white/5">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
                Total Events
              </span>
              <span className="text-2xl font-black text-white">
                {activeOrganizer.stats.totalEvents}
              </span>
            </div>
            <div className="p-4 rounded-2xl bg-[#0e0f17]/60 border border-white/5">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
                Total Attendees
              </span>
              <span className="text-2xl font-black text-[#d4f831]">
                {activeOrganizer.stats.totalAttendees}
              </span>
            </div>
            <div className="p-4 rounded-2xl bg-[#0e0f17]/60 border border-white/5">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
                Organizer Rating
              </span>
              <span className="text-2xl font-black text-amber-400">
                ★ {activeOrganizer.stats.rating}{" "}
                <span className="text-xs text-slate-500 font-normal">
                  / {activeOrganizer.stats.ratingMax || "5.0"}
                </span>
              </span>
            </div>
            <div className="p-4 rounded-2xl bg-[#0e0f17]/60 border border-white/5">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
                {activeOrganizer.stats.secondaryStatLabel || "Member Since"}
              </span>
              <span className="text-2xl font-black text-purple-400">
                {activeOrganizer.stats.secondaryStatValue || "2026"}
              </span>
            </div>
          </div>
        </div>

        {/* Hosted Events Section */}
        <div className="space-y-4">
          <h3 className="text-xl font-black uppercase text-white tracking-tight">
            Events by {activeOrganizer.name}
          </h3>

          {hostedEvents.length === 0 ? (
            <div className="p-10 rounded-3xl bg-[#171825] border border-white/5 text-center text-slate-500 text-sm">
              No events currently scheduled by this organizer.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {hostedEvents.map((evt) => (
                <div
                  key={evt.id}
                  className="bg-[#171825] border border-white/10 rounded-3xl p-5 flex flex-col justify-between hover:border-[#d4f831]/50 transition group shadow-xl"
                >
                  <div>
                    <div className="relative h-48 rounded-2xl overflow-hidden mb-4 border border-white/5">
                      <img
                        src={resolveImageUrl(evt.banner_url)}
                        alt={evt.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                      />
                      <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-[10px] font-black uppercase bg-[#d4f831] text-[#0e0f17]">
                        {evt.category}
                      </span>
                      <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full text-[10px] font-black uppercase bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                        Published
                      </span>
                    </div>

                    <div className="text-[11px] text-[#d4f831] font-bold uppercase mb-1">
                      📅 {formatDateTime(evt.date_time)}
                    </div>

                    <h4 className="text-lg font-black text-white group-hover:text-[#d4f831] transition">
                      <Link to={`/events/${evt.id}`}>{evt.title}</Link>
                    </h4>

                    <p className="text-xs text-slate-400 mt-2 line-clamp-2">
                      {evt.description}
                    </p>

                    <div className="flex items-center gap-2 mt-3 text-xs text-slate-400">
                      <span>📍 {evt.venue}</span>
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between">
                    <div>
                      <span className="text-xs font-black text-[#d4f831]">
                        {formatCurrency(evt.price)}
                      </span>
                      <span className="text-[10px] text-slate-400 ml-1">
                        {evt.booked_seats || evt.seats_booked || 0}/
                        {evt.total_seats || 50} Booked
                      </span>
                    </div>
                    <Link
                      to={`/events/${evt.id}`}
                      className="px-4 py-2 rounded-xl bg-[#d4f831] text-[#0e0f17] text-xs font-black uppercase hover:bg-[#c5ea24] transition"
                    >
                      View Event ↗
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
