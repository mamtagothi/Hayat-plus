import React from 'react';

const Sidebar = React.memo(({ activeTab, setActiveTab, handleLogout }) => {

  const tabs = [
    "Home",
    "OPD",
    "IPD"
  ];

  return (
    <aside className="w-64 bg-white shadow-md hidden md:block">
      <div className="p-6 text-2xl font-bold text-indigo-600">HayatPlus</div>
      <nav className="mt-6">
        {tabs.map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`block w-full text-left px-6 py-3 rounded-lg mb-2 transition-colors cursor-pointer ${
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
          className="block w-full text-left px-6 py-3 rounded-lg mb-2 transition-colors text-gray-700 hover:bg-gray-100 cursor-pointer"
        >
          Logout
        </button>
      </nav>
    </aside>
  );
});

export default Sidebar;