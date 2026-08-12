import React from 'react';
import { Search, SlidersHorizontal } from 'lucide-react';

const SearchBar = ({ value, onChange, placeholder = "Search coffee..." }) => {
  return (
    <div className="relative group">
      <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-[#c67c4e] transition-colors">
        <Search size={20} />
      </div>
      <input 
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full bg-[#2a241e] rounded-2xl py-4 pl-12 pr-14 text-sm text-white placeholder:text-gray-500 focus:outline-none border border-white/5 focus:border-[#c67c4e]/50 transition-all"
      />
      <button className="absolute right-3 top-1/2 -translate-y-1/2 p-2 bg-[#c67c4e] rounded-xl text-white">
        <SlidersHorizontal size={18} />
      </button>
    </div>
  );
};

export default SearchBar;
