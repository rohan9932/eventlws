import { useState } from "react";
import ManageEventsToolbar from "../components/manage-events/ManageEventsToolbar";
import ManageEventCard from "../components/manage-events/ManageEventCard";
import DeleteConfirmationModal from "../components/manage-events/DeleteConfirmationModal";
import {
  useOrganizerDashboard,
  useToggleEventStatus,
  useDeleteEvent,
} from "../hooks/useOrganizerDashboard";

export default function ManageEventsPage() {
  const { data } = useOrganizerDashboard();
  const { mutate: toggleStatus } = useToggleEventStatus();
  const { mutate: deleteEvent } = useDeleteEvent();

  const events = data?.events || [];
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
    const targetEvent = events.find((e) => e.id === eventId);
    const nextStatus =
      targetEvent?.status === "published" ? "draft" : "published";
    toggleStatus({ id: eventId, status: nextStatus });
  };

  const handleOpenDeleteModal = (event) => {
    setDeleteModal({
      isOpen: true,
      event,
    });
  };

  const handleConfirmDelete = () => {
    if (deleteModal.event) {
      deleteEvent(deleteModal.event.id, {
        onSuccess: () => {
          setDeleteModal({ isOpen: false, event: null });
        },
      });
    }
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
          <p className="text-sm">
            No events match the selected filter criteria.
          </p>
        </div>
      ) : (
        <div id="manageEventsList" className="space-y-4">
          {filteredEvents.map((event) => (
            <ManageEventCard
              key={event.id}
              event={event}
              onTogglePublish={handleTogglePublish}
              onOpenDeleteModal={handleOpenDeleteModal}
            />
          ))}
        </div>
      )}

      {/* Delete Confirmation Modal */}
      <DeleteConfirmationModal
        isOpen={deleteModal.isOpen}
        event={deleteModal.event}
        onConfirm={handleConfirmDelete}
        onClose={handleCloseDeleteModal}
      />
    </main>
  );
}
