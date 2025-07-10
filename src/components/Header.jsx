// // components/Header.js
// import React from 'react';

// const Header = React.memo(({ title }) => (
//   <header className="bg-white shadow-sm p-4 flex justify-between items-center">
//     <h1 className="text-xl font-semibold text-gray-800">{title}</h1>

//   </header>
// ));

// export default Header;







import React from 'react';

const Header = React.memo(({ title, toggleSidebar }) => (
  <header className="bg-white shadow-sm p-4 flex justify-between items-center">
    {/* Burger Menu for Mobile */}
    <button 
      className="lg:hidden text-gray-600 focus:outline-none"
      onClick={toggleSidebar}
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
          d="M4 6h16M4 12h16M4 18h16" 
        />
      </svg>
    </button>

    <h1 className="text-xl font-semibold text-gray-800">{title}</h1>
    
    <div className="flex items-center space-x-4">
      <button className="relative">
        <svg
          className="h-6 w-6 text-gray-600"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
           d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"
          />
        </svg>
        <span className="absolute top-0 right-0 block h-2 w-2 rounded-full bg-red-500"></span>
      </button>
      <img
        src="https://placehold.co/40x40"
        alt="User Avatar"
        className="h-10 w-10 rounded-full"
      />
    </div>  </header>
));

export default Header;