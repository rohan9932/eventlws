import { useState } from "react";
import { toast } from "react-toastify";
import PasswordStrengthBar from "./PasswordStrengthBar";

export default function PasswordChangeForm({ onSubmit }) {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      toast.error("New passwords do not match.");
      return;
    }
    if (newPassword.length < 6) {
      toast.error("New password must be at least 6 characters.");
      return;
    }
    onSubmit({ currentPassword, newPassword, confirmPassword });
    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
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

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-300 mb-2">
            Current Password
          </label>
          <input
            type="password"
            required
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            placeholder="••••••••"
            className="w-full text-xs bg-[#12131e] border border-white/10 rounded-2xl p-4 text-white focus:outline-none focus:border-[#d4f831] transition"
          />
        </div>

        {/* New Password with 4-Color Indicator */}
        <div>
          <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-300 mb-2">
            New Password
          </label>
          <input
            id="newPasswordInput"
            type="password"
            required
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            placeholder="Enter new strong password"
            className="w-full text-xs bg-[#12131e] border border-white/10 rounded-2xl p-4 text-white focus:outline-none focus:border-[#d4f831] transition"
          />

          <PasswordStrengthBar password={newPassword} />
        </div>

        <div>
          <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-300 mb-2">
            Confirm New Password
          </label>
          <input
            type="password"
            required
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="Re-type new password"
            className="w-full text-xs bg-[#12131e] border border-white/10 rounded-2xl p-4 text-white focus:outline-none focus:border-[#d4f831] transition"
          />
        </div>

        <div className="pt-2">
          <button
            type="submit"
            className="w-full py-4 rounded-full bg-[#d4f831] hover:bg-[#c5ea24] text-[#0e0f17] font-black text-xs uppercase tracking-wider transition shadow-lg shadow-[#d4f831]/20 flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>Update Password</span>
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
