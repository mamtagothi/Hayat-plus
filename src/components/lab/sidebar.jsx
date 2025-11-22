import React from "react";
import { NavLink } from "react-router-dom";

const Sidebar = React.memo(({ handleLogout, closeSidebar }) => {
  const tabs = [
    { label: "Dashboard", path: "/dashboard" },
    { label: "Lab", path: "/labs" },
  ];

  return (
    <aside className="w-64 bg-white shadow-md hidden md:block">
      {/* Logo/Header */}
      <div className="p-6 text-2xl font-bold text-indigo-600">HayatPlus</div>

      {/* Nav Links */}
      <nav className="mt-6">
        {tabs.map((tab) => (
          <NavLink
            key={tab.path}  
            to={`/lab/dashboard${tab.path}`}
            onClick={closeSidebar}
            className={({ isActive }) =>
              `block w-full text-left px-6 py-3 rounded-lg mb-2 transition-colors ${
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
          className="block w-full text-left px-6 py-3 rounded-lg mb-2 transition-colors text-gray-700 hover:bg-gray-100"
        >
          Logout
        </button>
      </nav>
    </aside>
  );
});

export default Sidebar;
