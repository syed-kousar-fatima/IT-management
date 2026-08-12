import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, SlidersHorizontal, Star, Plus, Coffee } from 'lucide-react';
import Navbar from '../../components/Navbar/Navbar';
import { products } from '../../data/products';

const CATEGORIES = ['All', 'Coffee', 'Tea', 'Cold Drinks', 'Desserts'];

const Home = ({ onProductSelect }) => {
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);


  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
     
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
      
      
      const matchesCategory = activeCategory === 'All' || product.category === activeCategory;

      return matchesSearch && matchesCategory;
    });
  }, [activeCategory, searchQuery]);

  return (
    <div className="pb-10">
      <Navbar />

    
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative h-44 rounded-[40px] overflow-hidden mb-8 glass-card border border-white/10"
      >
        <img 
          src="https://i.pinimg.com/736x/ec/b4/14/ecb41449333d531f3d6f9bba33c73f04.jpg" 
          className="w-full h-full object-cover opacity-60"
          alt="Coffee Hero"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0c0a09] via-transparent to-transparent" />
        <div className="absolute bottom-6 left-8">
          <h2 className="text-2xl font-bold text-white leading-tight">
            Good Morning, <br /> <span className="text-[#c67c4e]">Syed Kousar Fatima! 👋</span>
          </h2>
          <p className="text-gray-400 text-xs mt-2 font-medium">What would you like to order?</p>
        </div>
      </motion.div>

  
      <div className="relative mb-8">
        <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-500" size={20} />
        <input 
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder={`Search in ${activeCategory}...`}
          className="w-full bg-[#1c1611] rounded-2xl py-4 pl-14 pr-14 text-sm glass-card focus:outline-none focus:ring-1 focus:ring-[#c67c4e]/50 border border-white/5 text-white"
        />
        <button className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 bg-[#c67c4e] rounded-xl text-white shadow-lg">
          <SlidersHorizontal size={20} />
        </button>
      </div>

     
      <div className="mb-8">
        <div className="flex justify-between items-center mb-5">
          <h2 className="text-white font-bold text-lg">Categories</h2>
          <button className="text-[#c67c4e] text-xs font-bold hover:opacity-80">View All</button>
        </div>
        
        <div className="flex gap-3 overflow-x-auto pb-4 scrollbar-hide -mx-2 px-2">
          {CATEGORIES.map((cat) => (
            <motion.button
              key={cat}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-3 rounded-[18px] text-xs font-bold whitespace-nowrap transition-all duration-300 border ${
                activeCategory === cat 
                  ? 'bg-[#c67c4e] text-white border-[#c67c4e] shadow-lg shadow-[#c67c4e]/30' 
                  : 'bg-[#1c1611] text-gray-500 border-white/5 hover:border-white/10'
              }`}
            >
              {cat}
            </motion.button>
          ))}
        </div>
      </div>

    
      <div className="mb-4 flex justify-between items-end">
        <div>
          <h2 className="text-white font-bold text-lg">{activeCategory}</h2>
          <p className="text-gray-500 text-[10px] uppercase font-bold tracking-widest">
            {filteredProducts.length} Items found
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-5">
        <AnimatePresence mode="popLayout">
          {loading ? (
            [1, 2, 3, 4].map((i) => (
              <div key={i} className="h-64 rounded-[32px] bg-[#1c1611] animate-pulse border border-white/5" />
            ))
          ) : filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                whileHover={{ y: -10 }}
                onClick={() => onProductSelect(product)}
                className="glass-card rounded-[32px] p-3 cursor-pointer group border border-white/5"
              >
                <div className="relative rounded-2xl overflow-hidden aspect-square mb-3">
                  <img 
                    src={product.image} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                    alt={product.name}
                  />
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
            ))
          ) : (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="col-span-2 py-20 text-center opacity-30 flex flex-col items-center"
            >
              <Coffee size={48} className="text-[#c67c4e] mb-4" />
              <p className="text-white font-bold">No products found in "{activeCategory}"</p>
              <p className="text-xs text-gray-500 mt-1">Try selecting a different category</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Home;
