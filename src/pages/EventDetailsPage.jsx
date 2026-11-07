import { useState } from "react";
import { useParams } from "react-router-dom";
import { toast } from "react-toastify";
import EventHeader from "../components/event-details/EventHeader";
import EventBanner from "../components/event-details/EventBanner";
import EventDescription from "../components/event-details/EventDescription";
import SpeakerRoster from "../components/event-details/SpeakerRoster";
import SeatReservationWidget from "../components/event-details/SeatReservationWidget";
import BookingModal from "../components/event-details/BookingModal";
import CommentList from "../components/event-details/CommentList";
import OrganizerModal from "../components/common/OrganizerModal";
import { STATIC_MOCK_EVENTS } from "../utils/constants";

const INITIAL_COMMENTS = [
  {
    id: 1,
    author_name: "Akash Ahmed",
    content:
      "Will this workshop cover migrating legacy React 17 apps to React 19? Really looking forward to attending!",
    created_at: "2026-10-22T10:00:00",
    can_delete: true,
  },
  {
    id: 2,
    author_name: "Ayesha Siddiqua",
    content:
      "Super excited! Will video recordings and GitHub starter repos be provided after the session?",
    created_at: "2026-10-22T14:30:00",
    can_delete: false,
  },
  {
    id: 3,
    author_name: "Tanvir Hasan",
    content:
      "The venue at Dhanmondi Tech Center is excellent. Easy parking and great Wi-Fi.",
    created_at: "2026-10-22T16:15:00",
    can_delete: false,
  },
];

export default function EventDetailsPage() {
  const { id } = useParams();
  const eventId = Number(id) || 1;

  const foundEvent =
    STATIC_MOCK_EVENTS.find((e) => e.id === eventId) || STATIC_MOCK_EVENTS[0];

  const [event, setEvent] = useState(foundEvent);
  const [isBookmarked, setIsBookmarked] = useState(event.is_bookmarked || false);
  const [isRegistered, setIsRegistered] = useState(false);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [comments, setComments] = useState(INITIAL_COMMENTS);
  const [selectedOrganizer, setSelectedOrganizer] = useState(null);

  const handleToggleBookmark = () => {
    setIsBookmarked((prev) => {
      const next = !prev;
      if (next) {
        toast.success("Event bookmarked successfully!");
      } else {
        toast.info("Removed from saved workshops.");
      }
      return next;
    });
  };

  const handleShareLink = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      toast.info("Event link copied to clipboard!");
    }
  };

  const handleBookSeat = () => {
    setIsBookingOpen(true);
  };

  const handleCloseBooking = () => {
    setIsBookingOpen(false);
  };

  const handleConfirmPayment = () => {
    setIsRegistered(true);
    setIsBookingOpen(false);
    setEvent((prev) => ({
      ...prev,
      booked_seats: (prev.booked_seats || prev.seats_booked || 0) + 1,
      seats_booked: (prev.booked_seats || prev.seats_booked || 0) + 1,
    }));
    toast.success("Payment successful! Seat booking confirmed.");
  };

  const handleCancelRegistration = () => {
    if (window.confirm("Are you sure you want to cancel your seat registration?")) {
      setIsRegistered(false);
      setEvent((prev) => ({
        ...prev,
        booked_seats: Math.max(0, (prev.booked_seats || prev.seats_booked || 0) - 1),
        seats_booked: Math.max(0, (prev.booked_seats || prev.seats_booked || 0) - 1),
      }));
      toast.info("Seat registration cancelled successfully.");
    }
  };

  const handleSubmitComment = (content) => {
    const newComment = {
      id: Date.now(),
      author_name: "Akash Ahmed",
      content,
      created_at: new Date().toISOString(),
      can_delete: true,
    };
    setComments((prev) => [newComment, ...prev]);
    toast.success("Comment posted successfully!");
  };

  const handleDeleteComment = (commentId) => {
    setComments((prev) => prev.filter((c) => c.id !== commentId));
    toast.info("Comment deleted.");
  };

  return (
    <div className="max-w-[1440px] xl:max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-10 py-10 flex-1 w-full space-y-10">
      {/* Top Navigation */}
      <EventHeader
        isBookmarked={isBookmarked}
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
            comments={comments}
            onSubmitComment={handleSubmitComment}
            onDeleteComment={handleDeleteComment}
          />
        </div>

        {/* Right Sticky Column: Seat Reservation Widget */}
        <div className="space-y-6">
          <SeatReservationWidget
            event={event}
            isRegistered={isRegistered}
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
