// components/RecentAppointmentsTable.js
import React from 'react';


const RecentAppointmentsTable = React.memo(({ appointments }) => (
  <div className="bg-white rounded-lg shadow p-6 col-span-2">
    <h3 className="text-lg font-semibold mb-4">Recent Appointments</h3>
    <table className="w-full">
      <thead>
        <tr className="text-left border-b">
          <th className="pb-2">Patient</th>
          <th className="pb-2">Doctor</th>
          <th className="pb-2">Date</th>
          <th className="pb-2">Time</th>
          <th className="pb-2">Status</th>
        </tr>
      </thead>
      <tbody>
        {appointments.map((appt) => (
          <tr key={appt.id} className="border-b">
            <td className="py-3">{appt.patient}</td>
            <td>{appt.doctor}</td>
            <td>{appt.date}</td>
            <td>{appt.time}</td>
            <td>
              <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${
                appt.status === "Completed"
                  ? "bg-green-100 text-green-800"
                  : appt.status === "Scheduled"
                  ? "bg-blue-100 text-blue-800"
                  : appt.status === "Confirmed"
                  ? "bg-purple-100 text-purple-800"
                  : "bg-yellow-100 text-yellow-800"
              }`}>
                {appt.status}
              </span>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
));

export default RecentAppointmentsTable;

