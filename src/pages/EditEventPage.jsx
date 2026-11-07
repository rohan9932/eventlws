import { useParams, useNavigate, Link } from "react-router-dom";
import { toast } from "react-toastify";
import { STATIC_MOCK_EVENTS } from "../utils/constants";
import EventForm from "../components/create-event/EventForm";

export default function EditEventPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const event =
    STATIC_MOCK_EVENTS.find((e) => String(e.id) === String(id)) ||
    STATIC_MOCK_EVENTS[0];

  const handleUpdateEvent = () => {
    toast.success("Event updated successfully!");
    navigate("/organizer/events");
  };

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
      />
    </main>
  );
}
