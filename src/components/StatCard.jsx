// components/StatCard.js
import React from 'react';



const StatCard = React.memo(({ stat }) => (
  <div className="bg-white rounded-lg shadow p-6 py-10">
    <div className="flex justify-between items-start">
      <div>
        <p className="text-xl text-gray-600">{stat.label}</p>
        <h2 className="text-2xl font-bold mt-1">{stat.value}</h2>
      </div>
      <span className={`h-10 w-10 rounded-full ${stat.color} flex items-center justify-center`}>
        <span className="text-white font-semibold">{stat.change}</span>
      </span>
    </div>
  </div>
));

export default StatCard;
