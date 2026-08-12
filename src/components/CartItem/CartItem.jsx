import React from 'react';
import { motion } from 'framer-motion';
import { Minus, Plus, Trash2 } from 'lucide-react';

const CartItem = ({ item, onUpdateQuantity, onRemove }) => {
  return (
    <motion.div 
      layout
      className="bg-[#2a241e] p-3 rounded-3xl flex items-center gap-4 border border-white/5"
    >
      <img 
        src={item.image} 
        alt={item.name} 
        className="w-16 h-16 rounded-2xl object-cover" 
      />
      
      <div className="flex-1">
        <h3 className="text-white font-bold text-sm">{item.name}</h3>
        <p className="text-[#c67c4e] font-bold text-xs mt-0.5">USD {item.price}</p>
      </div>

      <div className="flex flex-col items-end gap-2">
        <div className="flex items-center gap-3 bg-[#1c1611] rounded-xl p-1.5 border border-white/5">
          <button 
            onClick={() => onUpdateQuantity(item.id, -1)}
            className="p-1 text-gray-400 hover:text-white"
          >
            <Minus size={14} />
          </button>
          <span className="text-xs font-bold text-white w-4 text-center">{item.quantity}</span>
          <button 
            onClick={() => onUpdateQuantity(item.id, 1)}
            className="p-1 text-gray-400 hover:text-white"
          >
            <Plus size={14} />
          </button>
        </div>
        <button onClick={() => onRemove(item.id)} className="text-gray-600 hover:text-red-500 transition-colors">
          <Trash2 size={16} />
        </button>
      </div>
    </motion.div>
  );
};

export default CartItem;
