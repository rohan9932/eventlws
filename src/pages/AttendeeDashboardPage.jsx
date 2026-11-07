import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { toast } from "react-toastify";
import { STATIC_MOCK_EVENTS } from "../utils/constants";
import AttendeeProfileBanner from "../components/attendee-dashboard/AttendeeProfileBanner";
import AttendeeMetrics from "../components/attendee-dashboard/AttendeeMetrics";
import BookedEventsTab from "../components/attendee-dashboard/BookedEventsTab";
import SavedEventsTab from "../components/attendee-dashboard/SavedEventsTab";
import { useBookmarks, useToggleBookmark } from "../hooks/useBookmarks";
import { useAuth } from "../hooks/useAuth";

export default function AttendeeDashboardPage() {
  const { user } = useAuth();
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = searchParams.get("tab") === "saved" ? "saved" : "bookings";

  // Booked events will be wired to useUserRegistrations in subtask 5.4
  const [bookedEvents, setBookedEvents] = useState(() =>
    STATIC_MOCK_EVENTS.slice(0, 5)
  );

  const { data: savedEvents = [] } = useBookmarks();
  const { mutate: toggleBookmark } = useToggleBookmark();

  const handleTabChange = (tab) => {
    if (tab === "saved") {
      setSearchParams({ tab: "saved" });
    } else {
      setSearchParams({});
    }
  };

  const handleCancelBooking = (eventId) => {
    setBookedEvents((prev) => prev.filter((event) => event.id !== eventId));
    toast.info("Seat registration cancelled successfully.");
  };

  const handleRemoveBookmark = (eventId) => {
    toggleBookmark(eventId);
  };

  return (
    <main className="max-w-[1440px] xl:max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-10 py-10 sm:py-12 flex-1 w-full space-y-10">
      {/* User Profile Banner Card */}
      <AttendeeProfileBanner
        name={user?.name || "Attendee"}
        email={user?.email || "attendee@eventlws.com"}
        bio={user?.bio || "Frontend developer enthusiastic about modern React ecosystem."}
        avatar={user?.avatar || ""}
      />

      {/* 3 Metrics Overview Cards */}
      <AttendeeMetrics
        bookingsCount={bookedEvents.length}
        savedCount={savedEvents.length}
        pastCount={5}
      />

      {/* Dashboard Tabs: My Bookings vs Saved Events */}
      <div className="space-y-6">
        <div className="border-b border-white/5 flex gap-8 text-xs font-black uppercase tracking-wider">
          <button
            id="tabBtnBookings"
            type="button"
            onClick={() => handleTabChange("bookings")}
            className={`pb-3 flex items-center gap-2 cursor-pointer transition ${
              activeTab === "bookings"
                ? "border-b-2 border-[#d4f831] text-[#d4f831]"
                : "border-b-2 border-transparent text-slate-400 hover:text-white"
            }`}
          >
            <span>My Bookings</span>
            <span
              className={`px-2 py-0.5 rounded-full text-[10px] ${
                activeTab === "bookings"
                  ? "bg-[#d4f831]/10 text-[#d4f831]"
                  : "bg-white/5 text-slate-400"
              }`}
            >
              {bookedEvents.length}
            </span>
          </button>

          <button
            id="tabBtnSaved"
            type="button"
            onClick={() => handleTabChange("saved")}
            className={`pb-3 flex items-center gap-2 cursor-pointer transition ${
              activeTab === "saved"
                ? "border-b-2 border-[#d4f831] text-[#d4f831]"
                : "border-b-2 border-transparent text-slate-400 hover:text-white"
            }`}
          >
            <span>Saved Events</span>
            <span
              className={`px-2 py-0.5 rounded-full text-[10px] ${
                activeTab === "saved"
                  ? "bg-[#d4f831]/10 text-[#d4f831]"
                  : "bg-white/5 text-slate-400"
              }`}
            >
              {savedEvents.length}
            </span>
          </button>
        </div>

        {/* Tab Content */}
        {activeTab === "bookings" ? (
          <BookedEventsTab
            events={bookedEvents}
            onCancel={handleCancelBooking}
          />
        ) : (
          <SavedEventsTab
            events={savedEvents}
            onRemoveBookmark={handleRemoveBookmark}
          />
        )}
      </div>
    </main>
  );
}
