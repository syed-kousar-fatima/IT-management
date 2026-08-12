import React from 'react';
import { motion } from 'framer-motion';
import { Home, Coffee, ShoppingBag, User } from 'lucide-react';

const BottomNav = ({ activeTab, onTabChange, cartCount = 0 }) => {
  const tabs = [
    { id: 'home', icon: Home, label: 'Home' },
    { id: 'menu', icon: Coffee, label: 'Menu' },
    { id: 'cart', icon: ShoppingBag, label: 'Cart' },
    { id: 'profile', icon: User, label: 'Profile' },
  ];

  return (
   
    <div className="mt-4 relative h-24 bg-[#1c1611]/90 backdrop-blur-2xl border-t border-white/5 px-8 flex justify-between items-center z-40 rounded-t-[35px] shadow-[0_-10px_40px_rgba(0,0,0,0.4)]">
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id;
        
        return (
          <button 
            key={tab.id} 
            onClick={() => onTabChange(tab.id)} 
            className="relative flex flex-col items-center justify-center min-w-[64px] group"
          >
          
            <div className="relative p-1">
              <tab.icon 
                size={22} 
                className={`transition-all duration-300 ${
                  isActive 
                    ? 'text-[#c67c4e] scale-110' 
                    : 'text-gray-600 group-hover:text-gray-400'
                }`} 
              />
              
             
              {tab.id === 'cart' && cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#c67c4e] text-white text-[8px] w-4 h-4 rounded-full flex items-center justify-center border-2 border-[#1c1611] font-bold">
                  {cartCount}
                </span>
              )}
            </div>

        
            <span className={`text-[10px] font-bold mt-1 transition-colors duration-300 ${
              isActive ? 'text-[#c67c4e]' : 'text-gray-600 group-hover:text-gray-400'
            }`}>
              {tab.label}
            </span>

           
            {isActive && (
              <motion.div 
                layoutId="nav-indicator"
                className="absolute -bottom-4 w-1 h-1 bg-[#c67c4e] rounded-full"
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
              />
            )}
          </button>
        );
      })}
    </div>
  );
};

export default BottomNav;
