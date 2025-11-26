import React from "react";
import { useNavigate, useLocation } from "react-router-dom";

const Sidebar = React.memo(({ handleLogout, closeSidebar }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const role = localStorage.getItem("userRole");

  const tabs =
    role === "accountant"
      ? [
          { label: "Home", path: "/sub-admin" },
          { label: "OPD", path: "/sub-admin/opd" },
          { label: "IPD", path: "/sub-admin/ipd" },
        ]
      : [
          { label: "Home", path: "/sub-admin" },
          { label: "OPD", path: "/sub-admin/opd" },
          { label: "IPD", path: "/sub-admin/ipd" },
          { label: "Scalp", path: "/sub-admin/scalp" },
          { label: "FC", path: "/sub-admin/fc" },
        ];

  const handleTabSelect = (path) => {
    navigate(path);
    if (closeSidebar) closeSidebar();
  };

  return (
    <aside className="w-64 bg-white shadow-[4px_0_6px_rgba(0,0,0,0.1)] h-full fixed md:static z-50">
      {/* Mobile header */}
      <div className="md:hidden flex justify-between items-center p-4 border-b">
        <div className="text-xl font-bold text-indigo-600">HayatPlus</div>
        <button
          onClick={closeSidebar}
          className="text-gray-500 hover:text-gray-700"
        >
          <svg
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
      </div>

      {/* Desktop header */}
      <div className="p-6 text-2xl font-bold text-indigo-600 hidden md:block">
        HayatPlus
      </div>

      <nav className="mt-6">
        {tabs.map(({ label, path }) => (
          <button
            key={label}
            onClick={() => handleTabSelect(path)}
            className={`block w-full text-left px-6 py-3 rounded-lg mb-2 transition-colors cursor-pointer ${
              location.pathname === path
                ? "bg-indigo-100 text-indigo-700"
                : "text-gray-700 hover:bg-gray-100"
            }`}
          >
            {label}
          </button>
        ))}
        <button
          onClick={handleLogout}
          className="block w-full text-left px-6 py-3 rounded-lg mb-2 transition-colors text-gray-700 hover:bg-gray-100 cursor-pointer"
        >
          Logout
        </button>
      </nav>
    </aside>
  );
});

export default Sidebar;
