import { useParams, useNavigate, Link } from "react-router-dom";
import EventForm from "../components/create-event/EventForm";
import useEventDetails from "../hooks/useEventDetails";
import { useUpdateEvent } from "../hooks/useOrganizerDashboard";

export default function EditEventPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data: event, isLoading } = useEventDetails(id);
  const { mutate: updateEvent, isPending } = useUpdateEvent(id);

  const handleUpdateEvent = (formData) => {
    updateEvent(formData, {
      onSuccess: () => {
        navigate("/organizer/events");
      },
    });
  };

  if (isLoading) {
    return (
      <main className="max-w-5xl xl:max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 py-20 text-center">
        <div className="inline-block w-8 h-8 border-2 border-[#d4f831] border-t-transparent rounded-full animate-spin" />
        <p className="mt-4 text-xs font-bold uppercase tracking-wider text-slate-400">
          Loading event details...
        </p>
      </main>
    );
  }

  return (
    <main className="max-w-5xl xl:max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 py-10 sm:py-12 flex-1 w-full space-y-8">
      <div>
        <Link
          to="/organizer/events"
          className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#d4f831] hover:underline mb-2"
        >
          <span>←</span>
          <span>Back to Manage Events</span>
        </Link>
        <h1 className="text-3xl font-black uppercase text-white tracking-tight">
          Edit{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-200 to-[#d4f831]">
            Tech Event
          </span>
        </h1>
        <p className="text-xs text-slate-400 mt-1">
          Update workshop agenda, ticket pricing, seating capacity, or speaker roster
        </p>
      </div>

      <EventForm
        initialValues={event}
        onSubmit={handleUpdateEvent}
        isEditing={true}
        isSubmitting={isPending}
      />
    </main>
  );
}
