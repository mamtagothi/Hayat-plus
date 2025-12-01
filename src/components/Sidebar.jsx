import React from "react";
import { NavLink } from "react-router-dom";

const Sidebar = React.memo(({ handleLogout, closeSidebar }) => {
  const tabs = [
    { label: "Dashboard", path: "dashboard" },
    { label: "Doctors", path: "doctors" },
    { label: "Staff", path: "staff" },
    { label: "OPD", path: "opd" },
    { label: "IPD", path: "ipd" },
    { label: "Bed", path: "beds" },
    { label: "Patients", path: "patients" },
    { label: "Scalp", path: "scalp" },
    { label: "FC", path: "fc" },
    { label: "DC", path: "dc" },
    { label: "Medicine", path: "medicine" },
    { label: "Advertisment", path: "ad" },
    { label: "Lab", path: "lab" },
    {label: "Certificate", path: "certificate"},
    { label: "All Transaction", path: "allTransaction" },
    { label: "Services", path: "services" },
    { label: "Auto Suggestion", path: "suggestions" },
    { label: "Report", path: "report" },
  ];

  return (
    <aside className="w-64 bg-white shadow-md hidden md:flex flex-col h-screen">
      {/* Fixed Logo/Header */}
      <div className="p-6 text-2xl font-bold text-indigo-600 shrink-0">
        HayatPlus
      </div>

      {/* Scrollable Nav (without scrollbar) */}
      <nav className="mt-4 flex-1 overflow-y-auto no-scrollbar px-2">
        {tabs.map((tab) => (
          <NavLink
            key={tab.path}
            to={`/super-admin/${tab.path}`}
            onClick={closeSidebar}
            className={({ isActive }) =>
              `block w-full text-left px-4 py-3 rounded-lg mb-2 transition-colors ${
                isActive
                  ? "bg-indigo-100 text-indigo-700 font-medium"
                  : "text-gray-700 hover:bg-gray-100"
              }`
            }
          >
            {tab.label}
          </NavLink>
        ))}

        {/* Logout Button */}
        <button
          onClick={handleLogout}
          className="block w-full text-left px-4 py-3 cursor-pointer rounded-lg mb-2 transition-colors text-gray-700 hover:bg-gray-100"
        >
          Logout
        </button>
      </nav>
    </aside>
  );
});

export default Sidebar;
