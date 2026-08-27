import React from 'react';

const StatCard = ({ label, value, trend, trendUp, icon }) => {
  return (
    <div className="bg-surface p-4 rounded-2xl border border-gray-100 shadow-sm flex flex-col gap-2 active:scale-95 transition-transform">
      <div className="flex justify-between items-start">
        <div className="p-2 bg-primary/5 rounded-lg text-primary">
          {icon}
        </div>
        <div className={`flex items-center gap-0.5 px-1.5 py-0.5 rounded-full ${trendUp ? 'bg-success/10 text-success' : 'bg-danger/10 text-danger'}`}>
          <svg 
            width="10" 
            height="10" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="3" 
            className={trendUp ? '' : 'rotate-180'}
          >
            <polyline points="18 15 12 9 6 15"></polyline>
          </svg>
          <span className="text-[10px] font-bold font-montserrat">{trend}%</span>
        </div>
      </div>
      
      <div>
        <span className="block text-[11px] font-montserrat font-bold text-gray-400 uppercase tracking-tight mb-0.5">
          {label}
        </span>
        <span className="text-2xl font-cinzel font-bold text-gray-900 leading-none">
          {value}
        </span>
      </div>
    </div>
  );
};

export default StatCard;
