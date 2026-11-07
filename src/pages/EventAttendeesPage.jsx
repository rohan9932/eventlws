import { useState } from "react";
import { useParams } from "react-router-dom";
import { toast } from "react-toastify";
import AttendeesHeader from "../components/attendees-roster/AttendeesHeader";
import AttendeesSearchBar from "../components/attendees-roster/AttendeesSearchBar";
import AttendeesTable from "../components/attendees-roster/AttendeesTable";
import useEventDetails from "../hooks/useEventDetails";
import { useEventAttendees } from "../hooks/useOrganizerDashboard";

export default function EventAttendeesPage() {
  const { id } = useParams();
  const eventId = Number(id) || 1;
  const [searchQuery, setSearchQuery] = useState("");

  const { data: event, isLoading: isEventLoading } = useEventDetails(eventId);
  const { data: attendees = [], isLoading: isAttendeesLoading } =
    useEventAttendees(eventId);

  const attendeesCount = attendees.length;
  const price = event?.price ? Number(event.price) : 0;
  const totalRevenue = attendees.reduce(
    (sum, a) => sum + (Number(a.amount_paid) || (Number(a.amount) || price)),
    0
  );

  const filteredAttendees = attendees.filter((a) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase().trim();
    const cardholder = a.card_holder_name || a.cardholder_name || "";
    return (
      (a.name && a.name.toLowerCase().includes(q)) ||
      (a.email && a.email.toLowerCase().includes(q)) ||
      cardholder.toLowerCase().includes(q) ||
      (a.card_last4 && a.card_last4.includes(q))
    );
  });

  const handleExportCsv = () => {
    const headers = [
      "ID",
      "Name",
      "Email",
      "Amount",
      "Card Brand",
      "Card Last4",
      "Date",
      "Note",
    ];
    const rows = filteredAttendees.map((a) => [
      a.registration_id || a.id,
      `"${a.name || ""}"`,
      `"${a.email || ""}"`,
      a.amount_paid || a.amount || price,
      a.card_brand || "VISA",
      a.card_last4 || "4242",
      a.registered_at || a.date || "",
      `"${a.notes || a.note || ""}"`,
    ]);
    const csvContent =
      "data:text/csv;charset=utf-8," +
      [headers.join(","), ...rows.map((e) => e.join(","))].join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute(
      "download",
      `attendees-event-${eventId || "roster"}.csv`
    );
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast.success("Attendees CSV exported successfully!");
  };

  if (isEventLoading || isAttendeesLoading) {
    return (
      <main className="max-w-[1440px] xl:max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-10 py-20 text-center">
        <div className="inline-block w-8 h-8 border-2 border-[#d4f831] border-t-transparent rounded-full animate-spin" />
        <p className="mt-4 text-xs font-bold uppercase tracking-wider text-slate-400">
          Loading attendees roster...
        </p>
      </main>
    );
  }

  const displayEvent = event || {
    id: eventId,
    title: "Event Attendees Roster",
    venue: "Dhaka",
    date_time: new Date().toISOString(),
    total_seats: 50,
    price: 49.0,
  };

  return (
    <main className="max-w-[1440px] xl:max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-10 py-10 sm:py-12 flex-1 w-full space-y-8">
      {/* Event Header with confirmed RSVPs and Total Revenue */}
      <AttendeesHeader
        event={displayEvent}
        attendeesCount={attendeesCount}
        totalRevenue={totalRevenue}
      />

      {/* Search and Filter Bar with Export CSV */}
      <AttendeesSearchBar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onExportCsv={handleExportCsv}
      />

      {/* Attendees Table */}
      <AttendeesTable attendees={filteredAttendees} />
    </main>
  );
}
