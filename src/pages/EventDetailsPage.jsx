import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { toast } from "react-toastify";
import EventHeader from "../components/event-details/EventHeader";
import EventBanner from "../components/event-details/EventBanner";
import EventDescription from "../components/event-details/EventDescription";
import SpeakerRoster from "../components/event-details/SpeakerRoster";
import SeatReservationWidget from "../components/event-details/SeatReservationWidget";
import BookingModal from "../components/event-details/BookingModal";
import CommentList from "../components/event-details/CommentList";
import OrganizerModal from "../components/common/OrganizerModal";
import useEventDetails from "../hooks/useEventDetails";
import { useToggleBookmark } from "../hooks/useBookmarks";
import {
  useRegisterEvent,
  useCancelRegistration,
} from "../hooks/useRegistrations";
import { useCreateComment, useDeleteComment } from "../hooks/useComments";
import { useAuth } from "../hooks/useAuth";

export default function EventDetailsPage() {
  const { id } = useParams();
  const { user } = useAuth();
  const { data: event, isLoading, isError } = useEventDetails(id);
  const { mutate: toggleBookmark } = useToggleBookmark();
  const { mutate: registerEvent } = useRegisterEvent();
  const { mutate: cancelRegistration } = useCancelRegistration();
  const { mutate: createComment } = useCreateComment(id);
  const { mutate: deleteComment } = useDeleteComment(id);

  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedOrganizer, setSelectedOrganizer] = useState(null);

  const handleToggleBookmark = () => {
    if (!user) {
      toast.info("Please sign in to bookmark events.");
      return;
    }
    if (event?.id) {
      toggleBookmark(event.id);
    }
  };

  const handleShareLink = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      toast.info("Event link copied to clipboard!");
    }
  };

  const handleBookSeat = () => {
    if (!user) {
      toast.info("Please sign in as an attendee to book a seat.");
      return;
    }
    setIsBookingOpen(true);
  };

  const handleCloseBooking = () => {
    setIsBookingOpen(false);
  };

  const handleConfirmPayment = (cardPayload) => {
    registerEvent(
      { eventId: event.id, payload: cardPayload },
      {
        onSuccess: () => {
          setIsBookingOpen(false);
        },
      }
    );
  };

  const handleCancelRegistration = () => {
    if (
      window.confirm("Are you sure you want to cancel your seat registration?")
    ) {
      cancelRegistration(event.id);
    }
  };

  const handleSubmitComment = (content) => {
    if (!user) {
      toast.info("Please sign in to post a comment.");
      return;
    }
    createComment(content);
  };

  const handleDeleteComment = (commentId) => {
    deleteComment(commentId);
  };

  if (isLoading) {
    return (
      <div className="max-w-[1440px] xl:max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-10 py-20 text-center">
        <div className="inline-block w-8 h-8 border-2 border-[#d4f831] border-t-transparent rounded-full animate-spin" />
        <p className="mt-4 text-xs font-bold uppercase tracking-wider text-slate-400">
          Loading event details...
        </p>
      </div>
    );
  }

  if (isError || !event) {
    return (
      <div className="max-w-[1440px] xl:max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-10 py-20 text-center">
        <p className="text-xl font-bold text-white">Event not found</p>
        <Link
          to="/"
          className="inline-block mt-4 text-xs font-bold uppercase tracking-wider text-[#d4f831] hover:underline"
        >
          Return to Events
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-[1440px] xl:max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-10 py-10 flex-1 w-full space-y-10">
      {/* Top Navigation */}
      <EventHeader
        isBookmarked={Boolean(event.is_bookmarked)}
        onToggleBookmark={handleToggleBookmark}
        onShareLink={handleShareLink}
      />

      {/* Banner */}
      <EventBanner
        bannerUrl={event.banner_url}
        category={event.category}
        title={event.title}
      />

      {/* 2-Column Main Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          {/* Agenda & Description with 150-word truncation */}
          <EventDescription description={event.description} />

          {/* Discussions & Comments */}
          <CommentList
            comments={(event.comments || []).map((c) => ({
              ...c,
              can_delete: Boolean(
                user && (c.user_id === user.id || user.role === "organizer")
              ),
            }))}
            onSubmitComment={handleSubmitComment}
            onDeleteComment={handleDeleteComment}
          />
        </div>

        {/* Right Sticky Column: Seat Reservation Widget */}
        <div className="space-y-6">
          <SeatReservationWidget
            event={event}
            isRegistered={Boolean(event.is_registered)}
            onBookSeat={handleBookSeat}
            onCancelRegistration={handleCancelRegistration}
            onOpenOrganizer={setSelectedOrganizer}
          />
        </div>
      </div>

      {/* Keynote Speakers Section */}
      <SpeakerRoster speakers={event.speakers} />

      {/* Booking Stripe Modal */}
      <BookingModal
        isOpen={isBookingOpen}
        onClose={handleCloseBooking}
        event={event}
        onConfirmPayment={handleConfirmPayment}
      />

      {/* Organizer Profile Modal */}
      <OrganizerModal
        organizer={selectedOrganizer}
        isOpen={Boolean(selectedOrganizer)}
        onClose={() => setSelectedOrganizer(null)}
      />
    </div>
  );
}
