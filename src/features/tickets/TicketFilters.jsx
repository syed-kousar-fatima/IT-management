import React from 'react';

const TicketFilters = ({ activeFilter, onFilterChange }) => {
  const filters = ['All', 'Open', 'In Progress', 'Resolved'];

  return (
    <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar -mx-1 px-1">
      {filters.map((filter) => (
        <button
          key={filter}
          onClick={() => onFilterChange(filter)}
          className={`px-6 py-2.5 rounded-xl whitespace-nowrap text-xs font-montserrat font-bold transition-all duration-300 ${
            activeFilter === filter 
              ? 'bg-primary text-white shadow-lg shadow-primary/25 scale-105' 
              : 'bg-surface text-gray-400 border border-gray-100 hover:border-primary/20'
          }`}
        >
          {filter}
        </button>
      ))}
    </div>
  );
};

export default TicketFilters;
