import React from 'react';
import { motion } from 'framer-motion';
import { Star, Plus, Heart } from 'lucide-react';

const ProductCard = ({ product, onClick }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -10 }}
      onClick={() => onClick(product)}
      className="glass-card rounded-[32px] p-3 cursor-pointer group border border-white/5"
    >
      <div className="relative rounded-2xl overflow-hidden aspect-square mb-3">
        <img 
          src={product.image} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
          alt={product.name}
        />
        <div className="absolute top-2 right-2 bg-black/40 backdrop-blur-md rounded-full p-2">
          <Heart size={14} className="text-white" />
        </div>
        <div className="absolute top-2 left-2 px-2 py-1 bg-black/40 backdrop-blur-md rounded-lg flex items-center gap-1">
          <Star size={10} className="text-yellow-500 fill-yellow-500" />
          <span className="text-[10px] font-bold text-white">{product.rating}</span>
        </div>
      </div>
      
      <div className="px-1">
        <h4 className="font-bold text-sm truncate text-white">{product.name}</h4>
        <p className="text-[10px] text-gray-500 mb-3">{product.category}</p>
        <div className="flex justify-between items-center">
        
          <span className="font-bold text-sm text-white">₹{product.price}</span>
          <motion.button 
            whileTap={{ scale: 0.8 }}
            className="bg-[#c67c4e] p-2 rounded-xl shadow-lg shadow-[#c67c4e]/20 text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <Plus size={16} />
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
