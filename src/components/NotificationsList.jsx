// components/NotificationsList.js
import React from 'react';

const NotificationsList = React.memo(({ notifications }) => (
  <div className="bg-white rounded-lg shadow p-6">
    <h3 className="text-lg font-semibold mb-4">Notifications</h3>
    <ul className="space-y-4">
      {notifications.map((n) => (
        <li key={n.id} className="flex items-start">
          <div className="h-8 w-8 rounded-full bg-indigo-100 flex items-center justify-center mr-3">
            <svg className="h-5 w-5 text-indigo-600" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M13 16h-1v-4h-1m1-4h.01M21 12A9 9 0 113 12a9 9 0 0118 0z" />
            </svg>
          </div>
          <div>
            <p className="text-sm">{n.message}</p>
            <p className="text-xs text-gray-500">{n.time}</p>
          </div>
        </li>
      ))}
    </ul>
  </div>
));

export default NotificationsList;
