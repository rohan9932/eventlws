import { Link, useLocation } from "react-router-dom";
import { getInitials, resolveImageUrl } from "../../utils/formatters";

export default function Navbar({ user, onOpenSearch, onLogout }) {
  const location = useLocation();

  const isGuest = !user;
  const isAttendee = user?.role === "attendee";
  const isOrganizer = user?.role === "organizer";

  return (
    <header className="border-b border-white/5 bg-[#12131e]/80 backdrop-blur-md sticky top-0 z-40">
      <div className="max-w-[1440px] xl:max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-10 h-20 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-1 group shrink-0">
          <span className="px-2.5 py-1 rounded-2xl bg-[#d4f831] text-[#0e0f17] font-black text-xl tracking-wider group-hover:scale-105 transition">
            EVENT
          </span>
          <span className="text-[#7c5cfc] font-medium text-xl tracking-tight">
            LWS
          </span>
        </Link>

        {/* Center Nav Links */}
        <nav className="hidden md:flex items-center gap-8 text-[11px] font-bold uppercase tracking-widest text-slate-300">
          <Link
            to="/"
            className={`transition ${location.pathname === "/" ? "text-white" : "hover:text-[#d4f831]"}`}
          >
            Home
          </Link>

          {isGuest && (
            <>
              <a href="/#events" className="hover:text-[#d4f831] transition">
                Browse Events
              </a>
              <Link
                to="/organizers"
                className={`transition ${location.pathname.startsWith("/organizers") || location.pathname === "/organizer-profile" ? "text-white" : "hover:text-[#d4f831]"}`}
              >
                Organizers
              </Link>
              <Link
                to="/register-organizer"
                className={`transition ${location.pathname === "/register-organizer" ? "text-white" : "hover:text-[#d4f831]"}`}
              >
                Host An Event
              </Link>
            </>
          )}

          {isAttendee && (
            <>
              <a href="/#events" className="hover:text-[#d4f831] transition">
                Browse Events
              </a>
              <Link
                to="/organizers"
                className={`transition ${location.pathname.startsWith("/organizers") || location.pathname === "/organizer-profile" ? "text-white" : "hover:text-[#d4f831]"}`}
              >
                Organizers
              </Link>
              <Link
                to="/dashboard"
                className={`transition ${location.pathname === "/dashboard" && !location.search.includes("tab=saved") ? "text-white" : "hover:text-[#d4f831]"}`}
              >
                My Bookings
              </Link>
              <Link
                to="/dashboard?tab=saved"
                className={`transition ${location.search.includes("tab=saved") ? "text-white" : "hover:text-[#d4f831]"}`}
              >
                Saved Events
              </Link>
            </>
          )}

          {isOrganizer && (
            <>
              <Link
                to="/organizer/dashboard"
                className={`transition ${location.pathname === "/organizer/dashboard" ? "text-white" : "hover:text-[#d4f831]"}`}
              >
                Dashboard
              </Link>
              <Link
                to="/organizer/events"
                className={`transition ${location.pathname === "/organizer/events" ? "text-white" : "hover:text-[#d4f831]"}`}
              >
                Manage Events
              </Link>
              <Link
                to="/organizers"
                className={`transition ${location.pathname.startsWith("/organizers") || location.pathname === "/organizer-profile" ? "text-white" : "hover:text-[#d4f831]"}`}
              >
                Organizers
              </Link>
            </>
          )}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-3">
          {/* Search Trigger Button */}
          <button
            type="button"
            onClick={onOpenSearch}
            className="flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#171825] border border-white/10 hover:border-[#d4f831] text-slate-300 hover:text-white transition shadow-sm group cursor-pointer"
          >
            <svg
              className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#d4f831] transition"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2.5"
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
            <span className="text-[11px] font-bold uppercase tracking-wider hidden sm:inline text-slate-400">
              Search
            </span>
            <kbd className="hidden sm:inline-block px-1.5 py-0.5 rounded bg-white/5 border border-white/10 text-[9px] text-slate-500 font-mono">
              ⌘K
            </kbd>
          </button>

          {/* Guest Auth Buttons */}
          {isGuest && (
            <>
              <Link
                to="/login"
                className="hidden sm:inline-block text-xs font-bold uppercase tracking-wider text-slate-300 hover:text-white px-3 py-2 transition"
              >
                Sign In
              </Link>
              <Link
                to="/register"
                className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-[#7c5cfc] hover:bg-[#6c4ce8] text-white text-[11px] font-black uppercase tracking-wider transition shadow-lg shadow-[#7c5cfc]/25"
              >
                <span>JOIN FREE</span>
                <span className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center">
                  <svg
                    className="w-2.5 h-2.5 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2.5"
                      d="M7 17L17 7M17 7H7M17 7V17"
                    />
                  </svg>
                </span>
              </Link>
            </>
          )}

          {/* Organizer CTA */}
          {isOrganizer && (
            <Link
              to="/organizer/events/create"
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#d4f831] text-[#0e0f17] font-black text-xs uppercase tracking-wider hover:bg-[#c5ea24] transition shadow-md shadow-[#d4f831]/10"
            >
              <span>+ Create Event</span>
            </Link>
          )}

          {/* Logged in User Badge & Logout */}
          {!isGuest && (
            <>
              <Link
                to="/profile"
                className="flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-[#171825] border border-white/10 hover:border-[#d4f831] text-xs font-bold text-white transition"
              >
                <div className="w-6 h-6 rounded-full bg-[#7c5cfc] text-white flex items-center justify-center text-[10px] font-black overflow-hidden shrink-0">
                  {user.avatar ? (
                    <img
                      src={resolveImageUrl(user.avatar)}
                      alt={user.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    getInitials(user.name)
                  )}
                </div>
                <span className="hidden sm:inline text-[11px]">{user.name}</span>
              </Link>

              <button
                type="button"
                onClick={onLogout}
                className="p-2 rounded-full bg-white/5 hover:bg-rose-500/20 text-slate-400 hover:text-rose-400 transition cursor-pointer"
                title="Logout"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                  />
                </svg>
              </button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
