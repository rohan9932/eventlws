import { Link } from "react-router-dom";
import ProfileInfoForm from "../components/profile/ProfileInfoForm";
import PasswordChangeForm from "../components/profile/PasswordChangeForm";
import { useAuth } from "../hooks/useAuth";
import { useUpdateProfile, useChangePassword } from "../hooks/useProfile";

export default function EditProfilePage() {
  const { user } = useAuth();
  const { mutate: updateProfile } = useUpdateProfile();
  const { mutate: changePassword } = useChangePassword();

  const currentUser = user || {
    name: "Akash Ahmed",
    email: "attendee@eventlws.com",
    website: "https://github.com/akashusr",
    bio: "Frontend developer enthusiastic about modern React ecosystem.",
    avatar:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=90",
    role: "attendee",
  };

  const handleSaveProfile = (updatedData) => {
    updateProfile(updatedData);
  };

  const handleChangePassword = ({ currentPassword, newPassword }) => {
    changePassword({ currentPassword, newPassword });
  };

  const backLink =
    currentUser.role === "organizer"
      ? "/organizer/dashboard"
      : "/dashboard";

  return (
    <main className="max-w-[1440px] xl:max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-10 py-10 sm:py-12 flex-1 w-full space-y-8">
      {/* Title & Breadcrumb */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <Link
            to={backLink}
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#d4f831] hover:underline mb-2"
          >
            <span>←</span>
            <span>Back to Dashboard</span>
          </Link>
          <h1 className="text-3xl font-black uppercase text-white tracking-tight">
            Account &{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-200 to-[#d4f831]">
              Security Settings
            </span>
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Manage your attendee profile information, avatar, and account password
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-3 py-1 rounded-full bg-[#d4f831]/10 text-[#d4f831] border border-[#d4f831]/20 text-[11px] font-black uppercase">
            Role: {currentUser.role === "organizer" ? "Organizer" : "Attendee"}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Personal Profile */}
        <div className="lg:col-span-7">
          <ProfileInfoForm user={currentUser} onSave={handleSaveProfile} />
        </div>

        {/* Right Column: Security & 4-Color Dynamic Password Indicator */}
        <div className="lg:col-span-5">
          <PasswordChangeForm onSubmit={handleChangePassword} />
        </div>
      </div>
    </main>
  );
}
