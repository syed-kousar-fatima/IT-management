import React from 'react';

const AssetCategoryGrid = ({ categories, activeCategory, onSelect }) => {
  return (
    <div className="grid grid-cols-3 gap-3">
      {categories.map((cat) => (
        <button
          key={cat.id}
          onClick={() => onSelect(cat.id)}
          className={`flex flex-col items-center gap-2 p-4 rounded-2xl border transition-all ${
            activeCategory === cat.id 
              ? 'bg-primary border-primary text-white shadow-lg' 
              : 'bg-surface border-gray-100 text-gray-600'
          }`}
        >
          <div className={`${activeCategory === cat.id ? 'text-white' : 'text-primary'}`}>
            {cat.icon}
          </div>
          <span className="text-[10px] font-montserrat font-bold uppercase tracking-tight">
            {cat.label}
          </span>
        </button>
      ))}
    </div>
  );
};

export default AssetCategoryGrid;
