import { useForm, useWatch } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useAuth } from "../hooks/useAuth";
import PasswordStrengthBar from "../components/profile/PasswordStrengthBar";

export default function RegisterAttendeePage() {
  const { registerAttendee } = useAuth();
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
      password: "",
      confirmPassword: "",
      terms: false,
    },
  });

  const passwordValue = useWatch({ control, name: "password" }) || "";

  const onSubmit = async (data) => {
    try {
      await registerAttendee(data.name, data.email, data.password);
      toast.success(`Welcome to EventLWS, ${data.name}!`);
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

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 relative">
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-300 mb-2">
              Full Name *
            </label>
            <input
              type="text"
              {...register("name", {
                required: "Full name is required",
                minLength: {
                  value: 2,
                  message: "Name must be at least 2 characters",
                },
              })}
              placeholder="John Doe"
              className={`w-full text-xs bg-[#12131e] border rounded-2xl p-4 text-white placeholder-slate-500 focus:outline-none transition ${
                errors.name
                  ? "border-rose-500 focus:border-rose-500"
                  : "border-white/10 focus:border-[#d4f831]"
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
              Email Address *
            </label>
            <input
              type="email"
              {...register("email", {
                required: "Email address is required",
                pattern: {
                  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                  message: "Please enter a valid email address",
                },
              })}
              placeholder="john@example.com"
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

          {/* Password with 4-Color Indicator */}
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-300 mb-2">
              Password *
            </label>
            <input
              id="regPassword"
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
                  : "border-white/10 focus:border-[#d4f831]"
              }`}
            />
            {errors.password && (
              <p className="text-rose-400 text-[11px] mt-1 font-semibold">
                {errors.password.message}
              </p>
            )}

            {/* 4-Color Dynamic Strength Meter */}
            <PasswordStrengthBar password={passwordValue} />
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
                  : "border-white/10 focus:border-[#d4f831]"
              }`}
            />
            {errors.confirmPassword && (
              <p className="text-rose-400 text-[11px] mt-1 font-semibold">
                {errors.confirmPassword.message}
              </p>
            )}
          </div>

          <div className="pt-1">
            <label className="flex items-start gap-2.5 cursor-pointer text-slate-400 select-none">
              <input
                type="checkbox"
                {...register("terms", {
                  required: "You must agree to the Terms of Service",
                })}
                className="w-4 h-4 rounded bg-[#12131e] border border-white/20 text-[#d4f831] focus:ring-0 mt-0.5 shrink-0"
              />
              <span className="text-[11px] leading-relaxed">
                I agree to the{" "}
                <a href="#" className="text-white underline hover:text-[#d4f831]">
                  Terms of Service
                </a>{" "}
                and{" "}
                <a href="#" className="text-white underline hover:text-[#d4f831]">
                  Privacy Policy
                </a>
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
            className="w-full py-4 rounded-full bg-[#d4f831] hover:bg-[#c5ea24] text-[#0e0f17] font-black text-xs uppercase tracking-wider transition shadow-lg shadow-[#d4f831]/20 flex items-center justify-center gap-2 disabled:opacity-60 cursor-pointer"
          >
            <span>{isSubmitting ? "Creating Account..." : "Create Attendee Account"}</span>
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

        <div className="mt-6 text-center text-xs text-slate-400">
          <span>Already registered? </span>
          <Link to="/login" className="text-[#d4f831] font-bold hover:underline">
            Sign In
          </Link>
        </div>
      </div>
    </div>
  );
}
