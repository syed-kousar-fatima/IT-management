import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trash2, ChevronRight, ShoppingBag, Ticket, X, CheckCircle2 } from 'lucide-react';
import Navbar from '../../components/Navbar/Navbar';
import CartItem from '../../components/CartItem/CartItem';
import Button from '../../components/Button/Button';
import { useCart } from '../../context/CartContext';


const VALID_COUPONS = {
  'BREW10': { type: 'percentage', value: 10, label: '10% OFF' },
  'FIRST50': { type: 'flat', value: 50, label: '₹50 OFF' },
  'COFFEELOVE': { type: 'percentage', value: 15, label: '15% OFF' }
};

const Cart = () => {
  const { cart, updateQuantity, removeItem } = useCart();
  const [couponInput, setCouponInput] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [couponError, setCouponError] = useState('');

  const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const deliveryCharges = cart.length > 0 ? 40 : 0; 
  const serviceFee = cart.length > 0 ? 15 : 0;   

  
  let discount = 0;
  if (appliedCoupon) {
    if (appliedCoupon.type === 'percentage') {
      discount = (subtotal * appliedCoupon.value) / 100;
    } else {
      discount = appliedCoupon.value;
    }
  }

  const total = Math.max(0, subtotal + deliveryCharges + serviceFee - discount);

  const handleApplyCoupon = () => {
    const code = couponInput.toUpperCase().trim();
    if (VALID_COUPONS[code]) {
      setAppliedCoupon({ ...VALID_COUPONS[code], code });
      setCouponError('');
      setCouponInput('');
    } else {
      setCouponError('Invalid coupon code');
      setAppliedCoupon(null);
    }
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      className="pb-4"
    >
      <Navbar title="Your Cart" rightIcon={Trash2} />

      {cart.length === 0 ? (
        <div className="flex flex-col items-center justify-center mt-32 opacity-20">
          <ShoppingBag size={80} className="text-white" />
          <p className="mt-4 font-bold text-white">Your cart is empty</p>
        </div>
      ) : (
        <>
          <div className="mt-6 space-y-4">
            {cart.map(item => (
              <CartItem 
                key={item.id} 
                item={item} 
                onUpdateQuantity={updateQuantity} 
                onRemove={removeItem} 
              />
            ))}
          </div>

        
          <div className="mt-8 space-y-3">
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Ticket className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                <input 
                  type="text" 
                  placeholder="Enter code (BREW10, FIRST50)" 
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value)}
                  className="w-full bg-[#2a241e] rounded-2xl py-4 pl-12 pr-4 text-sm text-white placeholder:text-gray-500 focus:outline-none border border-white/5"
                />
              </div>
              <button 
                onClick={handleApplyCoupon}
                className="bg-[#c67c4e] px-6 rounded-2xl font-bold text-sm text-white hover:bg-[#b06a40] transition-colors"
              >
                Apply
              </button>
            </div>

            <AnimatePresence>
              {couponError && (
                <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-red-400 text-xs ml-2">
                  {couponError}
                </motion.p>
              )}
              {appliedCoupon && (
                <motion.div 
                  initial={{ opacity: 0, y: -10 }} 
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center justify-between bg-[#c67c4e]/10 border border-[#c67c4e]/30 p-3 rounded-xl"
                >
                  <div className="flex items-center gap-2">
                    <CheckCircle2 size={16} className="text-[#c67c4e]" />
                    <span className="text-white text-xs font-bold uppercase">{appliedCoupon.code} Applied</span>
                    <span className="text-[#c67c4e] text-[10px] font-bold">({appliedCoupon.label})</span>
                  </div>
                  <button onClick={removeCoupon} className="text-gray-500 hover:text-white">
                    <X size={16} />
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

      
          <div className="mt-6 bg-[#2a241e] p-6 rounded-[32px] border border-white/5 space-y-4 shadow-xl">
            <div className="flex justify-between text-sm">
              <span className="text-gray-400">Subtotal</span>
              <span className="text-white font-bold">₹{subtotal}</span>
            </div>
            
            <AnimatePresence>
              {appliedCoupon && (
                <motion.div 
                  initial={{ height: 0, opacity: 0 }} 
                  animate={{ height: 'auto', opacity: 1 }}
                  className="flex justify-between text-sm text-green-400"
                >
                  <span>Coupon Discount</span>
                  <span className="font-bold">-₹{discount.toFixed(0)}</span>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="flex justify-between text-sm">
              <span className="text-gray-400">Delivery Charges</span>
              <span className="text-white font-bold">₹{deliveryCharges}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-400">Service Fee</span>
              <span className="text-white font-bold">₹{serviceFee}</span>
            </div>
            
            <div className="h-px bg-white/5"></div>
            
            <div className="flex justify-between items-center">
              <span className="text-white font-bold text-lg">Total Amount</span>
              <div className="text-right">
                <span className="text-[#c67c4e] text-2xl font-bold">₹{total.toFixed(0)}</span>
                <p className="text-[10px] text-gray-500">Inclusive of all taxes</p>
              </div>
            </div>

            <Button fullWidth className="mt-4 shadow-2xl shadow-[#c67c4e]/20">
              Proceed to Checkout
            </Button>
          </div>
        </>
      )}
    </motion.div>
  );
};

export default Cart;
