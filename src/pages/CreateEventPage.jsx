import { useNavigate, Link } from "react-router-dom";
import EventForm from "../components/create-event/EventForm";
import { useCreateEvent } from "../hooks/useOrganizerDashboard";

export default function CreateEventPage() {
  const navigate = useNavigate();
  const { mutate: createEvent, isPending } = useCreateEvent();

  const handleCreateEvent = (formData) => {
    createEvent(formData, {
      onSuccess: () => {
        navigate("/organizer/events");
      },
    });
  };

  return (
    <main className="max-w-5xl xl:max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 py-10 sm:py-12 flex-1 w-full space-y-8">
      <div>
        <Link
          to="/organizer/dashboard"
          className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#d4f831] hover:underline mb-2"
        >
          <span>←</span>
          <span>Back to Dashboard</span>
        </Link>
        <h1 className="text-3xl font-black uppercase text-white tracking-tight">
          Create New{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-200 to-[#d4f831]">
            Tech Event
          </span>
        </h1>
        <p className="text-xs text-slate-400 mt-1">
          Publish an upcoming workshop, meetup, or conference for the developer community
        </p>
      </div>

      <EventForm
        onSubmit={handleCreateEvent}
        isEditing={false}
        isSubmitting={isPending}
      />
    </main>
  );
}
