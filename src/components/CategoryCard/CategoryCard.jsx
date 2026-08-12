import React from 'react';
import { motion } from 'framer-motion';

const CategoryCard = ({ name, isActive, onClick }) => {
  return (
    <motion.button
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className={`px-5 py-2.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all duration-300 ${
        isActive 
          ? 'bg-[#c67c4e] text-white shadow-lg shadow-[#c67c4e]/30' 
          : 'bg-[#2a241e] text-gray-400 border border-white/5 hover:border-white/10'
      }`}
    >
      {name}
    </motion.button>
  );
};

export default CategoryCard;
