import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import PasswordStrengthBar from "../components/profile/PasswordStrengthBar";

export default function RegisterAttendeePage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [agreed, setAgreed] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/dashboard");
  };

  return (
    <div className="flex-1 flex items-center justify-center px-4 py-12 sm:py-16">
      <div className="max-w-md w-full bg-[#171825] rounded-[2.5rem] shadow-2xl p-8 sm:p-10 border border-white/5 relative overflow-hidden">
        {/* Glow Accent */}
        <div className="absolute -top-24 -left-24 w-48 h-48 bg-[#7c5cfc]/15 rounded-full blur-3xl pointer-events-none" />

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
            Join as{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-200 to-[#d4f831]">
              Attendee
            </span>
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Book upcoming workshops, save events & participate in tech summits
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 relative">
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-300 mb-2">
              Full Name
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="John Doe"
              className="w-full text-xs bg-[#12131e] border border-white/10 rounded-2xl p-4 text-white placeholder-slate-500 focus:outline-none focus:border-[#d4f831] transition"
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-300 mb-2">
              Email Address
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="john@example.com"
              className="w-full text-xs bg-[#12131e] border border-white/10 rounded-2xl p-4 text-white placeholder-slate-500 focus:outline-none focus:border-[#d4f831] transition"
            />
          </div>

          {/* Password with 4-Color Indicator */}
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-300 mb-2">
              Password
            </label>
            <input
              id="regPassword"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="At least 6 characters"
              className="w-full text-xs bg-[#12131e] border border-white/10 rounded-2xl p-4 text-white placeholder-slate-500 focus:outline-none focus:border-[#d4f831] transition"
            />

            {/* 4-Color Dynamic Strength Meter */}
            <PasswordStrengthBar password={password} />
          </div>

          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-300 mb-2">
              Confirm Password
            </label>
            <input
              type="password"
              required
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Re-enter password"
              className="w-full text-xs bg-[#12131e] border border-white/10 rounded-2xl p-4 text-white placeholder-slate-500 focus:outline-none focus:border-[#d4f831] transition"
            />
          </div>

          <div className="pt-1">
            <label className="flex items-start gap-2.5 cursor-pointer text-slate-400 hover:text-white select-none">
              <input
                type="checkbox"
                required
                checked={agreed}
                onChange={(e) => setAgreed(e.target.checked)}
                className="w-4 h-4 rounded bg-[#12131e] border-white/10 text-[#d4f831] focus:ring-0 mt-0.5"
              />
              <span className="text-[11px] leading-tight">
                I agree to Event LWS's{" "}
                <a href="#" className="text-[#d4f831] underline">
                  Terms of Service
                </a>{" "}
                and{" "}
                <a href="#" className="text-[#d4f831] underline">
                  Privacy Policy
                </a>
              </span>
            </label>
          </div>

          <button
            type="submit"
            className="w-full py-4 rounded-full bg-[#7c5cfc] hover:bg-[#6c4ce8] text-white font-black text-xs uppercase tracking-wider transition shadow-lg shadow-[#7c5cfc]/25 mt-3 flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>Create Attendee Account</span>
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
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-white/5 text-center space-y-2 text-xs text-slate-400">
          <p>
            Already have an account?{" "}
            <Link to="/login" className="font-bold text-[#d4f831] hover:underline">
              Sign In
            </Link>
          </p>
          <p>
            Want to host events?{" "}
            <Link
              to="/register-organizer"
              className="font-bold text-[#7c5cfc] hover:underline"
            >
              Organizer Sign Up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
