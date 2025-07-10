// import React from 'react';

// const Sidebar = React.memo(({ activeTab, setActiveTab, handleLogout }) => {

//   const tabs = [
//     "Home",
//     "OPD",
//     "IPD"
//   ];

//   return (
//     <aside className="w-64 bg-white shadow-md hidden md:block">
//       <div className="p-6 text-2xl font-bold text-indigo-600">HayatPlus</div>
//       <nav className="mt-6">
//         {tabs.map(tab => (
//           <button
//             key={tab}
//             onClick={() => setActiveTab(tab)}
//             className={`block w-full text-left px-6 py-3 rounded-lg mb-2 transition-colors cursor-pointer ${
//               activeTab === tab
//                 ? "bg-indigo-100 text-indigo-700"
//                 : "text-gray-700 hover:bg-gray-100"
//             }`}
//           >
//             {tab.charAt(0).toUpperCase() + tab.slice(1)}
//           </button>
//         ))}
//         <button
//           onClick={handleLogout}
//           className="block w-full text-left px-6 py-3 rounded-lg mb-2 transition-colors text-gray-700 hover:bg-gray-100 cursor-pointer"
//         >
//           Logout
//         </button>
//       </nav>
//     </aside>
//   );
// });

// export default Sidebar;



import React from 'react';

const Sidebar = React.memo(({ 
  activeTab, 
  setActiveTab, 
  handleLogout, 
  closeSidebar 
}) => {
  const tabs = [
    "Home",
    "OPD",
    "IPD"
  ];

  // Function to handle tab selection
  const handleTabSelect = (tab) => {
    setActiveTab(tab);
    // Close sidebar on mobile after selection
    if (closeSidebar) closeSidebar();
  };

  return (
    <aside className="w-64 bg-white shadow-md h-full fixed md:static z-50">
      {/* Mobile header with close button */}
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
        {tabs.map(tab => (
          <button
            key={tab}
            onClick={() => handleTabSelect(tab)}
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
