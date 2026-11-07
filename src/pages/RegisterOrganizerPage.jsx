import { useForm, useWatch } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useAuth } from "../hooks/useAuth";
import PasswordStrengthBar from "../components/profile/PasswordStrengthBar";

export default function RegisterOrganizerPage() {
  const { registerOrganizer } = useAuth();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      name: "",
      email: "",
      website: "",
      password: "",
      confirmPassword: "",
      terms: false,
    },
  });

  const passwordValue = useWatch({ control, name: "password" }) || "";

  const onSubmit = async (data) => {
    try {
      await registerOrganizer(
        data.name,
        data.email,
        data.password,
        data.website
      );
      toast.success(`Welcome to EventLWS Organizer Portal, ${data.name}!`);
      navigate("/", { replace: true });
    } catch (err) {
      toast.error(
        err.response?.data?.message ||
          "Registration failed. Please check your information."
      );
    }
  };

  return (
    <div className="flex-1 flex items-center justify-center px-4 py-12 sm:py-16">
      <div className="max-w-xl w-full bg-[#171825] rounded-[2.5rem] shadow-2xl p-8 sm:p-10 border border-white/5 relative overflow-hidden">
        {/* Glow Accent */}
        <div className="absolute -top-24 -right-24 w-48 h-48 bg-[#7c5cfc]/20 rounded-full blur-3xl pointer-events-none" />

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
          <div className="inline-block px-3 py-1 rounded-full bg-[#7c5cfc]/10 text-[#7c5cfc] border border-[#7c5cfc]/20 text-[10px] font-black uppercase tracking-wider mb-2">
            Organizer Registration
          </div>
          <h1 className="text-2xl sm:text-3xl font-black uppercase text-white tracking-tight">
            Become a{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-200 to-[#d4f831]">
              Host
            </span>
          </h1>
          <p className="text-xs text-slate-400 mt-1 max-w-md mx-auto">
            Host tech conferences, verify attendees, collect ticket payments, and grow your community
          </p>
        </div>

        {/* Host Perks Box */}
        <div className="mb-6 p-4 rounded-2xl bg-[#12131e] border border-white/5 grid grid-cols-1 sm:grid-cols-3 gap-3 text-[11px] text-slate-300">
          <div className="flex items-center gap-2">
            <span className="text-[#d4f831] font-black">✦</span>
            <span>0% Setup Fee</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[#7c5cfc] font-black">✦</span>
            <span>Stripe Checkout</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-emerald-400 font-black">✦</span>
            <span>Live RSVP Rosters</span>
          </div>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 relative">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-300 mb-2">
                Organization / Team Name *
              </label>
              <input
                type="text"
                {...register("name", {
                  required: "Organization name is required",
                  minLength: {
                    value: 2,
                    message: "Name must be at least 2 characters",
                  },
                })}
                placeholder="e.g. Reactive Accelerator Community"
                className={`w-full text-xs bg-[#12131e] border rounded-2xl p-4 text-white placeholder-slate-500 focus:outline-none transition ${
                  errors.name
                    ? "border-rose-500 focus:border-rose-500"
                    : "border-white/10 focus:border-[#7c5cfc]"
                }`}
              />
              {errors.name && (
                <p className="text-rose-400 text-[11px] mt-1 font-semibold">
                  {errors.name.message}
                </p>
              )}
            </div>
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-300 mb-2">
                Work Email *
              </label>
              <input
                type="email"
                {...register("email", {
                  required: "Work email is required",
                  pattern: {
                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                    message: "Please enter a valid email address",
                  },
                })}
                placeholder="organizer@eventlws.com"
                className={`w-full text-xs bg-[#12131e] border rounded-2xl p-4 text-white placeholder-slate-500 focus:outline-none transition ${
                  errors.email
                    ? "border-rose-500 focus:border-rose-500"
                    : "border-white/10 focus:border-[#7c5cfc]"
                }`}
              />
              {errors.email && (
                <p className="text-rose-400 text-[11px] mt-1 font-semibold">
                  {errors.email.message}
                </p>
              )}
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-300 mb-2">
              Official Website / GitHub (Optional)
            </label>
            <input
              type="url"
              {...register("website")}
              placeholder="https://learnwithsumit.com"
              className="w-full text-xs bg-[#12131e] border border-white/10 rounded-2xl p-4 text-white placeholder-slate-500 focus:outline-none focus:border-[#7c5cfc] transition"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-300 mb-2">
                Password *
              </label>
              <input
                type="password"
                {...register("password", {
                  required: "Password is required",
                  minLength: {
                    value: 6,
                    message: "Password must be at least 6 characters",
                  },
                })}
                placeholder="At least 6 characters"
                className={`w-full text-xs bg-[#12131e] border rounded-2xl p-4 text-white placeholder-slate-500 focus:outline-none transition ${
                  errors.password
                    ? "border-rose-500 focus:border-rose-500"
                    : "border-white/10 focus:border-[#7c5cfc]"
                }`}
              />
              {errors.password && (
                <p className="text-rose-400 text-[11px] mt-1 font-semibold">
                  {errors.password.message}
                </p>
              )}
            </div>
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-300 mb-2">
                Confirm Password *
              </label>
              <input
                type="password"
                {...register("confirmPassword", {
                  required: "Please confirm your password",
                  validate: (val) =>
                    val === passwordValue || "Passwords do not match",
                })}
                placeholder="Re-enter password"
                className={`w-full text-xs bg-[#12131e] border rounded-2xl p-4 text-white placeholder-slate-500 focus:outline-none transition ${
                  errors.confirmPassword
                    ? "border-rose-500 focus:border-rose-500"
                    : "border-white/10 focus:border-[#7c5cfc]"
                }`}
              />
              {errors.confirmPassword && (
                <p className="text-rose-400 text-[11px] mt-1 font-semibold">
                  {errors.confirmPassword.message}
                </p>
              )}
            </div>
          </div>

          <PasswordStrengthBar password={passwordValue} />

          <div className="pt-2">
            <label className="flex items-start gap-2.5 cursor-pointer text-slate-400 select-none">
              <input
                type="checkbox"
                {...register("terms", {
                  required: "You must accept the Community Guidelines",
                })}
                className="w-4 h-4 rounded bg-[#12131e] border border-white/20 text-[#7c5cfc] focus:ring-0 mt-0.5 shrink-0"
              />
              <span className="text-[11px] leading-relaxed">
                I agree to the{" "}
                <a href="#" className="text-white underline hover:text-[#7c5cfc]">
                  Organizer Agreement
                </a>{" "}
                and Community Guidelines
              </span>
            </label>
            {errors.terms && (
              <p className="text-rose-400 text-[11px] mt-1 font-semibold">
                {errors.terms.message}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-4 rounded-full bg-[#7c5cfc] hover:bg-[#6c4ce8] text-white font-black text-xs uppercase tracking-wider transition shadow-lg shadow-[#7c5cfc]/20 flex items-center justify-center gap-2 disabled:opacity-60 cursor-pointer"
          >
            <span>{isSubmitting ? "Creating Portal..." : "Register Organizer Portal"}</span>
            <span className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center">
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

        <div className="mt-6 text-center text-xs text-slate-400">
          <span>Already registered as an organizer? </span>
          <Link to="/login" className="text-[#d4f831] font-bold hover:underline">
            Sign In
          </Link>
        </div>
      </div>
    </div>
  );
}
