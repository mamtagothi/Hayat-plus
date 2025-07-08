import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';

const Sidebar = React.memo(({ activeTab, setActiveTab, handleLogout }) => {
  const navigate = useNavigate();
  const params = useParams();

  const tabs = [
    "dashboard",
    "services",
    "doctors",
    "staff",
    "patients",
    "appointments",
    "billing",
    "notifications"
  ];

  React.useEffect(() => {
    // Check if current route has doctorId param
    if (params.doctorId) {
      // Replace URL by navigating to dashboard without doctorId
      navigate('/super-admin/dashboard', { replace: true });
    }
  }, [activeTab]);

  return (
    <aside className="w-64 bg-white shadow-md hidden md:block">
      <div className="p-6 text-2xl font-bold text-indigo-600">HayatPlus</div>
      <nav className="mt-6">
        {tabs.map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`block w-full text-left px-6 py-3 rounded-lg mb-2 transition-colors ${
              activeTab === tab
                ? "bg-indigo-100 text-indigo-700"
                : "text-gray-700 hover:bg-gray-100"
            }`}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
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