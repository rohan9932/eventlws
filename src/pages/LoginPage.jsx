import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const navigate = useNavigate();

  const handleFillAttendee = () => {
    setEmail("attendee@eventlws.com");
    setPassword("password123");
  };

  const handleFillOrganizer = () => {
    setEmail("organizer@eventlws.com");
    setPassword("password123");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Static navigation for Step 1
    if (email.includes("organizer")) {
      navigate("/organizer/dashboard");
    } else {
      navigate("/dashboard");
    }
  };

  return (
    <div className="flex-1 flex items-center justify-center px-4 py-12 sm:py-16">
      <div className="max-w-md w-full bg-[#171825] rounded-[2.5rem] shadow-2xl p-8 sm:p-10 border border-white/5 relative overflow-hidden">
        {/* Decorative Glow Accent */}
        <div className="absolute -top-24 -right-24 w-48 h-48 bg-[#7c5cfc]/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-[#d4f831]/10 rounded-full blur-3xl pointer-events-none" />

        <div className="text-center mb-8 relative">
          <Link
            to="/"
            className="flex items-center justify-center gap-1 mb-4 group shrink-0"
          >
            <span className="px-2.5 py-1 rounded-2xl bg-[#d4f831] text-[#0e0f17] font-black text-xl tracking-wider group-hover:scale-105 transition">
              EVENT
            </span>
            <span className="text-[#7c5cfc] font-medium text-xl tracking-tight">
              LWS
            </span>
          </Link>
          <h1 className="text-2xl sm:text-3xl font-black uppercase text-white tracking-tight">
            Welcome{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-200 to-[#d4f831]">
              Back
            </span>
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Sign in with your email and password to access your dashboard
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 relative">
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-300 mb-2">
              Email Address
            </label>
            <input
              id="loginEmail"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@example.com"
              className="w-full text-xs bg-[#12131e] border border-white/10 rounded-2xl p-4 text-white placeholder-slate-500 focus:outline-none focus:border-[#d4f831] transition"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-300">
                Password
              </label>
              <a
                href="#"
                className="text-[10px] font-bold text-[#d4f831] hover:underline"
              >
                Forgot?
              </a>
            </div>
            <input
              id="loginPassword"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full text-xs bg-[#12131e] border border-white/10 rounded-2xl p-4 text-white placeholder-slate-500 focus:outline-none focus:border-[#d4f831] transition"
            />
          </div>

          <div className="flex items-center justify-between text-xs pt-1">
            <label className="flex items-center gap-2 cursor-pointer text-slate-400 hover:text-white select-none">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="w-4 h-4 rounded bg-[#12131e] border-white/10 text-[#d4f831] focus:ring-0"
              />
              <span className="text-[11px]">Remember me</span>
            </label>
          </div>

          <button
            type="submit"
            className="w-full py-4 rounded-full bg-[#d4f831] hover:bg-[#c5ea24] text-[#0e0f17] font-black text-xs uppercase tracking-wider transition shadow-lg shadow-[#d4f831]/20 mt-3 flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>Sign In</span>
            <span className="w-5 h-5 rounded-full bg-[#0e0f17] text-[#d4f831] flex items-center justify-center">
              <svg
                className="w-2.5 h-2.5"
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
          </button>
        </form>

        {/* Quick Demo Credentials */}
        <div className="mt-6 p-3 bg-[#12131e] rounded-2xl border border-white/5 space-y-2">
          <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 text-center">
            Quick Fill Test Accounts
          </span>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={handleFillAttendee}
              className="px-2.5 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-[10px] font-bold text-slate-300 hover:text-[#d4f831] transition text-center border border-white/5 cursor-pointer"
            >
              👤 Attendee Demo
            </button>
            <button
              type="button"
              onClick={handleFillOrganizer}
              className="px-2.5 py-1.5 rounded-xl bg-[#7c5cfc]/15 hover:bg-[#7c5cfc]/25 text-[10px] font-bold text-[#7c5cfc] hover:text-white transition text-center border border-[#7c5cfc]/20 cursor-pointer"
            >
              🏢 Organizer Demo
            </button>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-white/5 text-center space-y-2 text-xs text-slate-400">
          <p>
            New to Event LWS?{" "}
            <Link to="/register" className="font-bold text-[#d4f831] hover:underline">
              Create an Account
            </Link>
          </p>
          <p>
            Hosting tech events?{" "}
            <Link
              to="/register-organizer"
              className="font-bold text-[#7c5cfc] hover:underline"
            >
              Register Organization
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
