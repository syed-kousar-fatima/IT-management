import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, Bell, Coffee, X, ChevronRight, ShoppingBag, User, Settings, Info, Phone } from 'lucide-react';

const NOTIFICATIONS = [
  { id: 1, title: "Order Ready! ☕", message: "Your Classic Cappuccino is ready for pickup.", time: "2 mins ago" },
  { id: 2, title: "New Offer! 🎉", message: "Get 15% off on all Desserts today.", time: "1 hour ago" },
  { id: 3, title: "Points Credited", message: "You earned 50 points from your last order.", time: "5 hours ago" }
];

const Navbar = ({ badgeCount = 3 }) => {
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      <nav className="flex justify-between items-center py-6 relative z-40">
       
        <motion.button 
          whileTap={{ scale: 0.9 }} 
          onClick={() => setIsMenuOpen(true)}
          className="p-2 text-gray-400 hover:text-white transition-colors shrink-0"
        >
          <Menu size={24} />
        </motion.button>

      
        <div className="absolute left-1/2 -translate-x-1/2 flex flex-col items-center">
          <div className="flex items-center gap-2">
            <div className="relative">
              <Coffee size={24} className="text-[#c67c4e] fill-[#c67c4e]/20" />
              <svg className="absolute -top-5 left-1/2 -translate-x-1/2 w-4 h-6" viewBox="0 0 24 24">
                <path className="steam-line" d="M8 12c0-4 4-4 4-8" stroke="#c67c4e" strokeWidth="2" fill="none" />
                <path className="steam-line" d="M12 12c0-4 4-4 4-8" stroke="#c67c4e" strokeWidth="2" fill="none" style={{ animationDelay: '0.5s' }} />
                <path className="steam-line" d="M16 12c0-4 4-4 4-8" stroke="#c67c4e" strokeWidth="2" fill="none" style={{ animationDelay: '1s' }} />
              </svg>
            </div>
            <span className="text-xl font-serif font-bold tracking-tight text-white leading-none">Brew Haven</span>
          </div>
          <span className="text-[7px] tracking-[0.3em] text-[#c67c4e] font-bold uppercase mt-1">Coffee Shop</span>
        </div>

      
        <motion.button 
          whileTap={{ scale: 0.9 }} 
          onClick={() => setIsNotifOpen(true)}
          className="relative p-2 text-gray-400 hover:text-white transition-colors shrink-0"
        >
          <Bell size={24} />
          {badgeCount > 0 && (
            <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-[#c67c4e] rounded-full border-2 border-[#0c0a09] text-[8px] flex items-center justify-center text-white font-bold">
              {badgeCount}
            </span>
          )}
        </motion.button>
      </nav>

    
      <AnimatePresence>
        {isMenuOpen && (
          <div className="fixed inset-0 z-[100]">
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setIsMenuOpen(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ x: "-100%" }} animate={{ x: 0 }} exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="absolute top-0 left-0 bottom-0 w-[280px] bg-[#1c1611] border-r border-white/5 p-8 flex flex-col"
            >
              <div className="flex justify-between items-center mb-10">
                <div className="flex items-center gap-2">
                  <Coffee size={24} className="text-[#c67c4e]" />
                  <span className="font-bold text-white uppercase tracking-widest text-xs">Menu</span>
                </div>
                <button onClick={() => setIsMenuOpen(false)} className="text-gray-500"><X size={20}/></button>
              </div>

              <div className="space-y-2 flex-1">
                {[
                  { icon: ShoppingBag, label: "My Orders" },
                  { icon: User, label: "Edit Profile" },
                  { icon: Settings, label: "App Settings" },
                  { icon: Info, label: "About Us" },
                  { icon: Phone, label: "Contact Support" }
                ].map((item, i) => (
                  <button key={i} className="w-full flex items-center justify-between p-4 rounded-2xl hover:bg-white/5 text-gray-400 hover:text-white transition-all">
                    <div className="flex items-center gap-4">
                      <item.icon size={20} />
                      <span className="text-sm font-medium">{item.label}</span>
                    </div>
                    <ChevronRight size={16} />
                  </button>
                ))}
              </div>

              <div className="pt-8 border-t border-white/5">
                <p className="text-gray-600 text-[10px] uppercase font-bold tracking-widest mb-4">Brew Haven v1.0.4</p>
                <button className="text-red-400 text-sm font-bold flex items-center gap-2">Sign Out</button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    
      <AnimatePresence>
        {isNotifOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center px-6">
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setIsNotifOpen(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
            />
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }} 
              animate={{ scale: 1, opacity: 1, y: 0 }} 
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative w-full max-w-[340px] bg-[#1c1611] rounded-[40px] border border-white/10 p-6 shadow-2xl"
            >
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-white font-bold text-lg">Notifications</h3>
                <button 
                  onClick={() => setIsNotifOpen(false)}
                  className="p-2 bg-[#2a241e] rounded-xl text-gray-400 hover:text-white"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="space-y-4 max-h-[350px] overflow-y-auto scrollbar-hide">
                {NOTIFICATIONS.map((notif) => (
                  <div key={notif.id} className="bg-[#2a241e] p-4 rounded-3xl border border-white/5 relative overflow-hidden group">
                    <div className="absolute top-0 left-0 w-1 h-full bg-[#c67c4e]" />
                    <div className="flex justify-between items-start mb-1">
                      <h4 className="text-white text-xs font-bold">{notif.title}</h4>
                      <span className="text-[10px] text-gray-500">{notif.time}</span>
                    </div>
                    <p className="text-gray-400 text-[11px] leading-relaxed">{notif.message}</p>
                  </div>
                ))}
              </div>

              <button 
                onClick={() => setIsNotifOpen(false)}
                className="w-full mt-6 py-4 bg-[#c67c4e] text-white rounded-2xl font-bold text-sm shadow-lg shadow-[#c67c4e]/20"
              >
                Mark all as read
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
