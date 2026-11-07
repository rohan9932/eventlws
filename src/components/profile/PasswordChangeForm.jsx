import { useForm, useWatch } from "react-hook-form";
import PasswordStrengthBar from "./PasswordStrengthBar";

export default function PasswordChangeForm({ onSubmit }) {
  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    },
  });

  const newPasswordValue = useWatch({ control, name: "newPassword" }) || "";

  const onFormSubmit = (data) => {
    onSubmit({
      currentPassword: data.currentPassword,
      newPassword: data.newPassword,
    });
    reset();
  };

  return (
    <div className="bg-[#171825] border border-white/5 rounded-[2.5rem] p-6 sm:p-8 space-y-6 shadow-2xl relative overflow-hidden">
      <div className="flex items-center justify-between border-b border-white/5 pb-4">
        <div>
          <h2 className="text-lg font-black uppercase text-white tracking-wide">
            Security & Password
          </h2>
          <p className="text-xs text-slate-400">
            Update your account authentication credentials
          </p>
        </div>
        <span className="text-xs text-[#7c5cfc] font-bold">4-Bar Meter</span>
      </div>

      <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-4">
        <div>
          <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-300 mb-2">
            Current Password *
          </label>
          <input
            type="password"
            {...register("currentPassword", {
              required: "Current password is required",
            })}
            placeholder="••••••••"
            className={`w-full text-xs bg-[#12131e] border rounded-2xl p-4 text-white focus:outline-none transition ${
              errors.currentPassword
                ? "border-rose-500 focus:border-rose-500"
                : "border-white/10 focus:border-[#d4f831]"
            }`}
          />
          {errors.currentPassword && (
            <p className="text-rose-400 text-[11px] mt-1 font-semibold">
              {errors.currentPassword.message}
            </p>
          )}
        </div>

        {/* New Password with 4-Color Indicator */}
        <div>
          <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-300 mb-2">
            New Password *
          </label>
          <input
            id="newPasswordInput"
            type="password"
            {...register("newPassword", {
              required: "New password is required",
              minLength: {
                value: 6,
                message: "New password must be at least 6 characters",
              },
            })}
            placeholder="Enter new strong password"
            className={`w-full text-xs bg-[#12131e] border rounded-2xl p-4 text-white focus:outline-none transition ${
              errors.newPassword
                ? "border-rose-500 focus:border-rose-500"
                : "border-white/10 focus:border-[#d4f831]"
            }`}
          />
          {errors.newPassword && (
            <p className="text-rose-400 text-[11px] mt-1 font-semibold">
              {errors.newPassword.message}
            </p>
          )}

          <PasswordStrengthBar password={newPasswordValue} />
        </div>

        <div>
          <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-300 mb-2">
            Confirm New Password *
          </label>
          <input
            type="password"
            {...register("confirmPassword", {
              required: "Please confirm your new password",
              validate: (val) =>
                val === newPasswordValue || "New passwords do not match",
            })}
            placeholder="Re-type new password"
            className={`w-full text-xs bg-[#12131e] border rounded-2xl p-4 text-white focus:outline-none transition ${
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

        <div className="pt-2">
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-4 rounded-full bg-[#d4f831] hover:bg-[#c5ea24] text-[#0e0f17] font-black text-xs uppercase tracking-wider transition shadow-lg shadow-[#d4f831]/20 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
          >
            <span>{isSubmitting ? "Updating..." : "Update Password"}</span>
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
        </div>
      </form>
    </div>
  );
}
