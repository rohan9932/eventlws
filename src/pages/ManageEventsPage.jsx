import { useState } from "react";
import { toast } from "react-toastify";
import { STATIC_MOCK_EVENTS } from "../utils/constants";
import ManageEventsToolbar from "../components/manage-events/ManageEventsToolbar";
import ManageEventCard from "../components/manage-events/ManageEventCard";
import DeleteConfirmationModal from "../components/manage-events/DeleteConfirmationModal";

const INITIAL_MANAGE_EVENTS = [
  STATIC_MOCK_EVENTS[0], // React 19 (published, 42/50)
  STATIC_MOCK_EVENTS[1], // Next.js 15 (published, 48/60)
  STATIC_MOCK_EVENTS[2], // Tailwind CSS v4 (published, 36/45)
  {
    id: 10,
    title: "Mastering TypeScript: Type-Level Wizardry for Frontend Leads",
    description:
      "Deep dive into conditional types, template literal types, mapped types, and branded types for robust enterprise software.",
    category: "Web Development",
    date_time: "2026-12-10T14:00:00",
    venue: "Dhanmondi Tech Center, Dhaka",
    total_seats: 40,
    booked_seats: 0,
    seats_booked: 0,
    capacity_percentage: 0,
    price: 39.0,
    banner_url:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1200&auto=format&fit=crop&q=80",
    status: "draft",
    organizer_id: 1,
    organizer_name: "Reactive Accelerator Community",
  },
];

export default function ManageEventsPage() {
  const [events, setEvents] = useState(INITIAL_MANAGE_EVENTS);
  const [currentTab, setCurrentTab] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [deleteModal, setDeleteModal] = useState({
    isOpen: false,
    event: null,
  });

  const counts = {
    all: events.length,
    published: events.filter((e) => e.status === "published").length,
    drafts: events.filter((e) => e.status === "draft").length,
  };

  const filteredEvents = events.filter((e) => {
    if (currentTab === "published" && e.status !== "published") return false;
    if (currentTab === "drafts" && e.status !== "draft") return false;
    if (searchQuery.trim()) {
      return e.title.toLowerCase().includes(searchQuery.toLowerCase().trim());
    }
    return true;
  });

  const handleTogglePublish = (eventId) => {
    setEvents((prev) =>
      prev.map((e) => {
        if (e.id === eventId) {
          const nextStatus = e.status === "published" ? "draft" : "published";
          if (nextStatus === "published") {
            toast.success("Event published successfully!");
          } else {
            toast.info("Event marked as draft (hidden from public).");
          }
          return { ...e, status: nextStatus };
        }
        return e;
      })
    );
  };

  const handleOpenDeleteModal = (event) => {
    setDeleteModal({
      isOpen: true,
      event,
    });
  };

  const handleConfirmDelete = () => {
    if (deleteModal.event) {
      setEvents((prev) => prev.filter((e) => e.id !== deleteModal.event.id));
      toast.success("Event permanently deleted.");
    }
    setDeleteModal({ isOpen: false, event: null });
  };

  const handleCloseDeleteModal = () => {
    setDeleteModal({ isOpen: false, event: null });
  };

  return (
    <main className="max-w-[1440px] xl:max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-10 py-10 sm:py-12 flex-1 w-full space-y-8">
      {/* Toolbar with Back Link, Title, + Create Event, Filter Tabs & Search */}
      <ManageEventsToolbar
        currentTab={currentTab}
        onTabChange={setCurrentTab}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        counts={counts}
      />

      {/* Events List Container */}
      {filteredEvents.length === 0 ? (
        <div className="bg-[#171825] border border-white/5 rounded-[2.5rem] p-12 text-center text-slate-400 space-y-3">
          <p className="text-sm">No events match the selected filter criteria.</p>
        </div>
      ) : (
        <div id="manageEventsList" className="space-y-4">
          {filteredEvents.map((event) => (
            <ManageEventCard
              key={event.id}
              event={event}
              onTogglePublish={handleTogglePublish}
              onDelete={handleOpenDeleteModal}
            />
          ))}
        </div>
      )}

      {/* Delete Confirmation Modal */}
      <DeleteConfirmationModal
        isOpen={deleteModal.isOpen}
        eventTitle={deleteModal.event?.title}
        onConfirm={handleConfirmDelete}
        onCancel={handleCloseDeleteModal}
      />
    </main>
  );
}
