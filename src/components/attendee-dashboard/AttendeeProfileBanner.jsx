import { Link } from "react-router-dom";
import { resolveImageUrl } from "../../utils/formatters";

export default function AttendeeProfileBanner({ name, email, bio, avatar }) {
  const initials = name
    ? name
        .split(" ")
        .map((part) => part[0])
        .join("")
        .substring(0, 2)
        .toUpperCase()
    : "AA";

  return (
    <div className="bg-[#171825] border border-white/5 rounded-[2.5rem] p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-2xl relative overflow-hidden">
      <div className="absolute -top-24 -right-24 w-48 h-48 bg-[#7c5cfc]/15 rounded-full blur-3xl pointer-events-none" />

      <div className="flex items-center gap-5 relative">
        <div
          id="dashboardUserAvatar"
          className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-br from-[#7c5cfc] to-[#6c4ce8] text-white font-black text-2xl flex items-center justify-center shrink-0 shadow-lg shadow-[#7c5cfc]/30 overflow-hidden"
        >
          {avatar ? (
            <img
              src={resolveImageUrl(avatar)}
              alt={name || "User Avatar"}
              className="w-full h-full object-cover"
            />
          ) : (
            initials
          )}
        </div>
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <h1
              id="dashboardUserName"
              className="text-2xl sm:text-3xl font-black uppercase text-white tracking-tight"
            >
              {name || "Akash Ahmed"}
            </h1>
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase bg-[#d4f831]/10 text-[#d4f831] border border-[#d4f831]/20">
              Verified Attendee
            </span>
          </div>
          <p id="dashboardUserSub" className="text-xs text-slate-400 mt-1">
            {email || "attendee@eventlws.com"}
            {bio ? ` • ${bio}` : " • Frontend developer enthusiastic about modern React ecosystem."}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3 shrink-0">
        <Link
          to="/profile"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#12131e] border border-white/10 hover:border-[#d4f831] text-xs font-bold uppercase tracking-wider text-white transition"
        >
          <svg className="w-3.5 h-3.5 text-[#d4f831]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
            />
          </svg>
          <span>Edit Profile & Security</span>
        </Link>
      </div>
    </div>
  );
}

