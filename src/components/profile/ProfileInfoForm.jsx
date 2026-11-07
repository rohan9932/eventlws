import { useRef } from "react";
import { useForm, useWatch } from "react-hook-form";
import { toast } from "react-toastify";
import { resolveImageUrl } from "../../utils/formatters";
import { uploadProfileImage } from "../../utils/upload";

export default function ProfileInfoForm({ user, onSave }) {
  const fileInputRef = useRef(null);

  const {
    register,
    handleSubmit,
    setValue,
    control,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      name: user?.name || "Akash Ahmed",
      email: user?.email || "attendee@eventlws.com",
      website: user?.website || "https://github.com/akashusr",
      bio:
        user?.bio ||
        "Frontend developer enthusiastic about modern React ecosystem.",
      avatar:
        user?.avatar ||
        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=90",
    },
  });

  const avatar = useWatch({ control, name: "avatar" });

  const handleAvatarClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (file) {
      try {
        const result = await uploadProfileImage(file, user?.id);
        if (result?.url) {
          setValue("avatar", result.url, { shouldDirty: true });
          toast.success("Profile avatar uploaded!");
        }
      } catch {
        const url = URL.createObjectURL(file);
        setValue("avatar", url, { shouldDirty: true });
        toast.info("Using local preview for avatar.");
      }
    }
  };

  const handleCopyUrl = () => {
    if (avatar) {
      navigator.clipboard.writeText(avatar);
      toast.info("Image URL copied to clipboard!");
    }
  };

  const onSubmit = (data) => {
    onSave(data);
  };

  return (
    <div className="bg-[#171825] border border-white/5 rounded-[2.5rem] p-6 sm:p-8 space-y-6 shadow-2xl relative overflow-hidden">
      <div className="flex items-center justify-between border-b border-white/5 pb-4">
        <div>
          <h2 className="text-lg font-black uppercase text-white tracking-wide">
            Personal Details
          </h2>
          <p className="text-xs text-slate-400">
            Public information displayed on event attendee lists
          </p>
        </div>
        <span className="text-xs text-[#d4f831] font-bold">Profile Info</span>
      </div>

      {/* Profile Picture Upload Section */}
      <div className="p-5 bg-[#12131e] rounded-2xl border border-white/5 space-y-4">
        <div className="flex items-center justify-between">
          <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-300">
            Profile Picture / Avatar
          </label>
          <span
            id="uploadStatusBadge"
            className="text-[10px] font-bold px-3 py-1 rounded-full bg-white/5 text-slate-400 border border-white/5 transition-all"
          >
            Ready
          </span>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-5">
          {/* Clickable Avatar Preview with Hover Camera Overlay */}
          <div
            onClick={handleAvatarClick}
            className="relative group cursor-pointer shrink-0"
            title="Click to choose a new photo"
          >
            <div
              id="avatarPreview"
              className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[#7c5cfc] to-[#6c4ce8] text-white font-black text-2xl flex items-center justify-center overflow-hidden border-2 border-white/10 shadow-xl group-hover:border-[#d4f831] transition"
            >
              {avatar ? (
                <img
                  id="avatarImg"
                  src={resolveImageUrl(avatar)}
                  alt="Avatar"
                  className="w-full h-full object-cover"
                />
              ) : (
                "AA"
              )}
            </div>
            <div className="absolute inset-0 bg-black/60 rounded-2xl opacity-0 group-hover:opacity-100 transition flex flex-col items-center justify-center text-white">
              <svg
                className="w-5 h-5 text-[#d4f831]"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
              <span className="text-[9px] font-black uppercase tracking-wider text-[#d4f831] mt-1">
                Change
              </span>
            </div>
          </div>

          {/* Upload Actions & Info */}
          <div className="space-y-2 flex-1 w-full text-center sm:text-left">
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              accept="image/png, image/jpeg, image/jpg, image/webp"
              className="hidden"
            />

            <div className="flex flex-wrap items-center gap-2.5 justify-center sm:justify-start">
              <button
                type="button"
                onClick={handleAvatarClick}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#7c5cfc] hover:bg-[#6c4ce8] text-white font-black text-xs uppercase tracking-wider transition shadow-md shadow-[#7c5cfc]/20 cursor-pointer"
              >
                <svg
                  className="w-3.5 h-3.5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"
                  />
                </svg>
                <span>Choose New Photo</span>
              </button>
              <span className="text-[11px] text-slate-500">
                JPG, PNG, WebP up to 10MB
              </span>
            </div>

            <div className="flex items-center gap-2 text-[10px] text-slate-400 justify-center sm:justify-start">
              <span>Storage folder:</span>
              <span className="font-mono text-[#d4f831] bg-black/40 px-2 py-0.5 rounded border border-white/5">
                public/uploads/profiles/
              </span>
            </div>
          </div>
        </div>

        {/* Stored URL in Database / Input Field */}
        <div className="space-y-1.5 pt-2 border-t border-white/5">
          <div className="flex items-center justify-between text-[11px]">
            <span className="font-bold text-slate-400 uppercase tracking-wider">
              Database Image URL
            </span>
            {avatar && (
              <span
                id="savedIndicator"
                className="text-emerald-400 text-[10px] font-bold"
              >
                ● Synced with Database
              </span>
            )}
          </div>
          <div className="flex items-center gap-2">
            <input
              id="avatarUrlInput"
              type="text"
              {...register("avatar")}
              placeholder="/uploads/profiles/..."
              className="flex-1 text-xs bg-[#0e0f17] border border-white/10 rounded-xl p-3 text-white placeholder-slate-500 focus:outline-none focus:border-[#d4f831] font-mono"
            />
            <button
              type="button"
              onClick={handleCopyUrl}
              title="Copy URL"
              className="px-3 py-3 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white transition text-xs font-bold shrink-0 cursor-pointer"
            >
              Copy
            </button>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-300 mb-2">
            Full Name *
          </label>
          <input
            id="fullNameInput"
            type="text"
            {...register("name", {
              required: "Full name is required",
              minLength: {
                value: 2,
                message: "Name must be at least 2 characters",
              },
            })}
            className={`w-full text-xs bg-[#12131e] border rounded-2xl p-4 text-white focus:outline-none transition ${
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
            id="emailInput"
            type="email"
            {...register("email", {
              required: "Email address is required",
              pattern: {
                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                message: "Please enter a valid email address",
              },
            })}
            className={`w-full text-xs bg-[#12131e] border rounded-2xl p-4 text-white focus:outline-none transition ${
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
          <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-300 mb-2">
            Portfolio / GitHub Website
          </label>
          <input
            id="websiteInput"
            type="url"
            {...register("website")}
            placeholder="https://..."
            className="w-full text-xs bg-[#12131e] border border-white/10 rounded-2xl p-4 text-white focus:outline-none focus:border-[#d4f831] transition"
          />
        </div>

        <div>
          <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-300 mb-2">
            Bio / Professional Headline
          </label>
          <textarea
            id="bioInput"
            rows="3"
            {...register("bio")}
            className="w-full text-xs bg-[#12131e] border border-white/10 rounded-2xl p-4 text-white focus:outline-none focus:border-[#d4f831] transition"
          />
        </div>

        <div className="pt-2">
          <button
            type="submit"
            id="saveProfileBtn"
            disabled={isSubmitting}
            className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-[#7c5cfc] hover:bg-[#6c4ce8] text-white font-black text-xs uppercase tracking-wider transition shadow-lg shadow-[#7c5cfc]/20 cursor-pointer disabled:opacity-60"
          >
            <span>{isSubmitting ? "Saving..." : "Save Changes"}</span>
            <span className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center text-[10px]">
              ↗
            </span>
          </button>
        </div>
      </form>
    </div>
  );
}
