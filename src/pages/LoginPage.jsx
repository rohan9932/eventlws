import { useForm } from "react-hook-form";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { toast } from "react-toastify";
import { useAuth } from "../hooks/useAuth";

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || "/";

  const {
    register,
    handleSubmit,
    setValue,
    clearErrors,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      email: "",
      password: "",
      rememberMe: false,
    },
  });

  const handleFillAttendee = () => {
    setValue("email", "attendee@eventlws.com");
    setValue("password", "password123");
    clearErrors();
  };

  const handleFillOrganizer = () => {
    setValue("email", "organizer@eventlws.com");
    setValue("password", "password123");
    clearErrors();
  };

  const onSubmit = async (data) => {
    try {
      const res = await login(data.email, data.password);
      toast.success(`Welcome back, ${res.user?.name || "User"}!`);
      navigate(from, { replace: true });
    } catch (err) {
      toast.error(
        err.response?.data?.message ||
          "Failed to log in. Please check your credentials."
      );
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

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 relative">
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-300 mb-2">
              Email Address *
            </label>
            <input
              id="loginEmail"
              type="email"
              {...register("email", {
                required: "Email address is required",
                pattern: {
                  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                  message: "Please enter a valid email address",
                },
              })}
              placeholder="name@example.com"
              className={`w-full text-xs bg-[#12131e] border rounded-2xl p-4 text-white placeholder-slate-500 focus:outline-none transition ${
                errors.email
                  ? "border-rose-500 focus:border-rose-500"
                  : "border-white/10 focus:border-[#d4f831]"
              }`}
            />
            {errors.email && (
              <p className="text-rose-400 text-[11px] mt-1 font-semibold">
                {errors.email.message}
              </p>
            )}
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-300">
                Password *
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
              {...register("password", {
                required: "Password is required",
              })}
              placeholder="••••••••"
              className={`w-full text-xs bg-[#12131e] border rounded-2xl p-4 text-white placeholder-slate-500 focus:outline-none transition ${
                errors.password
                  ? "border-rose-500 focus:border-rose-500"
                  : "border-white/10 focus:border-[#d4f831]"
              }`}
            />
            {errors.password && (
              <p className="text-rose-400 text-[11px] mt-1 font-semibold">
                {errors.password.message}
              </p>
            )}
          </div>

          <div className="flex items-center justify-between text-xs pt-1">
            <label className="flex items-center gap-2 cursor-pointer text-slate-400 hover:text-white select-none">
              <input
                type="checkbox"
                {...register("rememberMe")}
                className="w-4 h-4 rounded bg-[#12131e] border border-white/20 text-[#d4f831] focus:ring-0"
              />
              <span className="text-[11px]">Remember me</span>
            </label>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-4 rounded-full bg-[#d4f831] hover:bg-[#c5ea24] text-[#0e0f17] font-black text-xs uppercase tracking-wider transition shadow-lg shadow-[#d4f831]/20 flex items-center justify-center gap-2 disabled:opacity-60 cursor-pointer"
          >
            <span>{isSubmitting ? "Signing In..." : "Sign In"}</span>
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

        {/* Quick Fill Credentials Bar */}
        <div className="mt-6 pt-5 border-t border-white/5 space-y-2.5">
          <span className="block text-[10px] font-black uppercase tracking-wider text-slate-400 text-center">
            ⚡ Quick Fill Test Accounts
          </span>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={handleFillAttendee}
              className="px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-[11px] text-slate-300 font-bold transition flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <span>👤</span>
              <span>Attendee</span>
            </button>
            <button
              type="button"
              onClick={handleFillOrganizer}
              className="px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-[11px] text-slate-300 font-bold transition flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <span>🏢</span>
              <span>Organizer</span>
            </button>
          </div>
        </div>

        <div className="mt-6 text-center text-xs text-slate-400">
          <span>Don&apos;t have an account? </span>
          <Link
            to="/register"
            className="text-[#d4f831] font-bold hover:underline"
          >
            Join Free
          </Link>
        </div>
      </div>
    </div>
  );
}
