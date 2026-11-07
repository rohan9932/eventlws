import AttendeeTableRow from "./AttendeeTableRow";

export default function AttendeesTable({ attendees }) {
  return (
    <div className="bg-[#171825] border border-white/5 rounded-[2.5rem] overflow-hidden shadow-2xl">
      {attendees.length === 0 ? (
        <div className="p-12 text-center text-slate-400 space-y-2">
          <p className="text-sm font-bold text-white">No participants registered yet</p>
          <p className="text-xs text-slate-500">
            No attendees match your search query or have registered for this event yet.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#12131e]/70 text-slate-400 uppercase font-black tracking-wider text-[11px]">
              <tr>
                <th className="p-4 pl-6 sm:pl-8">Attendee</th>
                <th className="p-4">Email Address</th>
                <th className="p-4">Payment & Card</th>
                <th className="p-4">Registration Date</th>
                <th className="p-4 pr-6 sm:pr-8">Participant Note</th>
              </tr>
            </thead>
            <tbody
              id="attendeesTableBody"
              className="divide-y divide-white/5 text-slate-300"
            >
              {attendees.map((attendee) => (
                <AttendeeTableRow
                  key={attendee.registration_id || attendee.id || attendee.user_id}
                  attendee={attendee}
                />
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
