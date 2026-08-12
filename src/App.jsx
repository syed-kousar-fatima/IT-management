import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CartProvider, useCart } from './context/CartContext';


import Home from './pages/Home/Home';
import Menu from './pages/Menu/Menu';
import Cart from './pages/Cart/Cart';
import Profile from './pages/Profile/Profile';
import ProductDetails from './pages/ProductDetails/ProductDetails';


import Navbar from './components/Navbar/Navbar';
import BottomNav from './components/BottomNav/BottomNav';

const AppContent = () => {
  const [activeTab, setActiveTab] = useState('home');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const { cart } = useCart();


  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const renderPage = () => {
    switch (activeTab) {
      case 'home': return <Home onProductSelect={setSelectedProduct} />;
      case 'menu': return <Menu onProductSelect={setSelectedProduct} />;
      case 'cart': return <Cart />;
      case 'profile': return <Profile />;
      default: return <Home onProductSelect={setSelectedProduct} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#0c0a09] flex justify-center items-center p-4 selection:bg-[#c67c4e]/30">
      
      
      <div className="w-full max-w-[390px] h-[844px] bg-[#1c1611] rounded-[55px] shadow-2xl relative overflow-hidden border-[8px] border-[#2a241e] flex flex-col">
        
        <div className="px-6 shrink-0 bg-[#1c1611] z-40">
       
           <div className="h-11 flex justify-between items-center pt-4">
            <span className="text-[14px] font-bold text-white">9:30</span>
            <div className="flex gap-1.5 items-center">
              <div className="flex gap-0.5 items-end h-3">
                <div className="w-0.5 h-1 bg-white rounded-full"></div>
                <div className="w-0.5 h-1.5 bg-white rounded-full"></div>
                <div className="w-0.5 h-2 bg-white rounded-full"></div>
                <div className="w-0.5 h-2.5 bg-white/40 rounded-full"></div>
              </div>
              <div className="w-5 h-2.5 border border-white/40 rounded-[3px] relative">
                <div className="absolute inset-[1px] bg-white rounded-[1px] w-3"></div>
              </div>
            </div>
          </div>
          <Navbar badgeCount={cartCount} />
        </div>

        <main className="flex-1 overflow-y-auto scrollbar-hide px-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {renderPage()}
            </motion.div>
          </AnimatePresence>
        </main>

       
        <div className="shrink-0 z-40">
          <BottomNav 
            activeTab={activeTab} 
            onTabChange={setActiveTab} 
            cartCount={cartCount} 
          />
        </div>

       
        <div className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-32 h-1 bg-white/10 rounded-full z-50 pointer-events-none"></div>

       
        <AnimatePresence>
          {selectedProduct && (
            <ProductDetails 
              product={selectedProduct} 
              onClose={() => setSelectedProduct(null)} 
            />
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

const App = () => (
  <CartProvider>
    <AppContent />
  </CartProvider>
);

export default App;
