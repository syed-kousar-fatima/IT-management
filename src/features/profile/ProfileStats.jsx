import React from 'react';

const ProfileStats = ({ tickets, tasks, assets }) => {
  const stats = [
    { label: 'Tickets', value: tickets },
    { label: 'Tasks', value: tasks },
    { label: 'Assets', value: assets }
  ];

  return (
    <div className="flex justify-between items-center bg-surface rounded-2xl border border-gray-100 p-6 shadow-sm">
      {stats.map((stat, idx) => (
        <div key={idx} className="flex flex-col items-center">
          <span className="text-2xl font-cinzel font-bold text-gray-900 leading-none mb-1">
            {stat.value}
          </span>
          <span className="text-[10px] font-montserrat font-bold text-gray-400 uppercase tracking-widest">
            {stat.label}
          </span>
        </div>
      ))}
    </div>
  );
};

export default ProfileStats;
