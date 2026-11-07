import { useState } from "react";
import { useParams } from "react-router-dom";
import { toast } from "react-toastify";
import { STATIC_MOCK_EVENTS } from "../utils/constants";
import AttendeesHeader from "../components/attendees-roster/AttendeesHeader";
import AttendeesSearchBar from "../components/attendees-roster/AttendeesSearchBar";
import AttendeesTable from "../components/attendees-roster/AttendeesTable";

const MOCK_ATTENDEES = [
  {
    id: 1,
    name: "Akash Ahmed",
    cardholder_name: "Akash Ahmed",
    email: "attendee@eventlws.com",
    amount: 49.0,
    card_brand: "VISA",
    card_last4: "4242",
    date: "2026-10-22",
    note: "Looking forward to React 19 Actions and Compiler deep dive!",
  },
  {
    id: 2,
    name: "Ayesha Siddiqua",
    cardholder_name: "Ayesha Siddiqua",
    email: "ayesha.s@example.com",
    amount: 49.0,
    card_brand: "MASTERCARD",
    card_last4: "5555",
    date: "2026-10-22",
    note: "Excited for the compiler deep dive.",
  },
  {
    id: 3,
    name: "Tanvir Hasan",
    cardholder_name: "Tanvir Hasan",
    email: "tanvir.hasan@example.com",
    amount: 49.0,
    card_brand: "VISA",
    card_last4: "1111",
    date: "2026-10-22",
    note: "Attending from Chittagong!",
  },
  {
    id: 4,
    name: "Nafis Rahman",
    cardholder_name: "Nafis Rahman",
    email: "nafis.dev@example.com",
    amount: 49.0,
    card_brand: "AMEX",
    card_last4: "0005",
    date: "2026-10-22",
    note: "Need certificate for corporate training reimbursement.",
  },
  {
    id: 5,
    name: "Priya Sharma",
    cardholder_name: "Priya Sharma",
    email: "priya.sharma@example.com",
    amount: 49.0,
    card_brand: "VISA",
    card_last4: "4242",
    date: "2026-10-22",
    note: "UI performance is my top priority.",
  },
  {
    id: 6,
    name: "Mahmudul Haque",
    cardholder_name: "Mahmudul Haque",
    email: "mahmud.h@example.com",
    amount: 49.0,
    card_brand: "VISA",
    card_last4: "4242",
    date: "2026-10-22",
    note: "Let's build scalable frontend systems.",
  },
];

export default function EventAttendeesPage() {
  const { id } = useParams();
  const [searchQuery, setSearchQuery] = useState("");
  const [attendees] = useState(MOCK_ATTENDEES);

  const event =
    STATIC_MOCK_EVENTS.find((e) => String(e.id) === String(id)) ||
    STATIC_MOCK_EVENTS[0];

  const attendeesCount = event.booked_seats || 42;
  const totalRevenue = (event.price || 49) * attendeesCount;

  const filteredAttendees = attendees.filter((a) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase().trim();
    return (
      a.name.toLowerCase().includes(q) ||
      a.email.toLowerCase().includes(q) ||
      (a.cardholder_name && a.cardholder_name.toLowerCase().includes(q)) ||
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
      a.id,
      `"${a.name}"`,
      `"${a.email}"`,
      a.amount,
      a.card_brand,
      a.card_last4,
      a.date,
      `"${a.note || ""}"`,
    ]);
    const csvContent =
      "data:text/csv;charset=utf-8," +
      [headers.join(","), ...rows.map((e) => e.join(","))].join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute(
      "download",
      `attendees-event-${event.id || "roster"}.csv`
    );
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast.success("Attendees CSV exported successfully!");
  };

  return (
    <main className="max-w-[1440px] xl:max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-10 py-10 sm:py-12 flex-1 w-full space-y-8">
      {/* Event Header with confirmed RSVPs and Total Revenue */}
      <AttendeesHeader
        event={event}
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
