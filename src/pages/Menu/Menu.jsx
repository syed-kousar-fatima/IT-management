import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from '../../components/Navbar/Navbar';
import SearchBar from '../../components/SearchBar/SearchBar';
import ProductCard from '../../components/ProductCard/ProductCard';
import { products } from '../../data/products';
import { SlidersHorizontal, SearchX } from 'lucide-react';

const MENU_TABS = ['Coffee', 'Tea', 'Cold Drinks', 'Desserts'];

const Menu = ({ onProductSelect }) => {
  const [activeTab, setActiveTab] = useState('Coffee');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory = product.category === activeTab;
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeTab, searchQuery]);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="pb-4"
    >
      <Navbar title="Menu" rightIcon={SlidersHorizontal} />
      
      <div className="mt-4">
        <SearchBar 
          placeholder={`Search in ${activeTab}...`} 
          value={searchQuery}
          onChange={(val) => setSearchQuery(val)}
        />
      </div>

      <div className="mt-8 flex gap-4 overflow-x-auto scrollbar-hide -mx-2 px-2">
        {MENU_TABS.map(tab => (
          <motion.button 
            key={tab}
            whileTap={{ scale: 0.95 }}
            onClick={() => setActiveTab(tab)}
            className={`px-6 py-2.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all duration-300 border ${
              activeTab === tab 
                ? 'bg-[#c67c4e] text-white border-[#c67c4e] shadow-lg shadow-[#c67c4e]/30' 
                : 'bg-[#1c1611] text-gray-500 border-white/5 hover:border-white/10'
            }`}
          >
            {tab}
          </motion.button>
        ))}
      </div>

      <div className="flex justify-between items-center mt-8 mb-4 px-1">
        <div>
          <h2 className="text-white font-bold text-lg">{activeTab} Selection</h2>
          <p className="text-gray-500 text-[10px] font-bold uppercase tracking-widest">
            {filteredProducts.length} Items Found
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <AnimatePresence mode="popLayout">
          {filteredProducts.map(p => (
            <motion.div
              key={p.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
            >
              <ProductCard 
                product={p} 
                onClick={onProductSelect} 
              />
            </motion.div>
          ))}
          {filteredProducts.length === 0 && (
            <div className="col-span-2 py-20 text-center opacity-30">
              <SearchX size={48} className="mx-auto mb-4 text-[#c67c4e]" />
              <p className="text-white font-bold">No items found</p>
            </div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

export default Menu;
