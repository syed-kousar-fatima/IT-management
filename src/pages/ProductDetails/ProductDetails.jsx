import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Star, Heart, Minus, Plus, ShoppingBag, ArrowLeft } from 'lucide-react';
import Button from '../../components/Button/Button';
import { useCart } from '../../context/CartContext';

const ProductDetails = ({ product, onClose }) => {
  const [size, setSize] = useState('M');
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();

 
  const calculateUnitPrice = () => {
    const basePrice = product.price;
    switch (size) {
      case 'S':
        return basePrice - 50; 
      case 'L':
        return basePrice + 50; 
      default:
        return basePrice;     
    }
  };

  const unitPrice = calculateUnitPrice();
  const totalPrice = unitPrice * quantity;

  const handleAddToCart = () => {
   
    const productWithSize = { 
      ...product, 
      price: unitPrice, 
      selectedSize: size 
    };
    addToCart(productWithSize, quantity);
    onClose();
  };

  return (
    <motion.div 
      initial={{ y: '100%' }}
      animate={{ y: 0 }}
      exit={{ y: '100%' }}
      transition={{ type: 'spring', damping: 25, stiffness: 200 }}
      className="absolute inset-0 bg-[#1c1611] z-50 p-6 flex flex-col overflow-hidden"
    >
      <div className="flex justify-between items-center mb-6">
        <button onClick={onClose} className="p-2.5 bg-[#2a241e] rounded-2xl border border-white/5">
          <ArrowLeft size={20} className="text-white" />
        </button>
        <h2 className="text-white font-bold">Detail</h2>
        <button className="p-2.5 bg-[#2a241e] rounded-2xl border border-white/5">
          <Heart size={20} className="text-white" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto scrollbar-hide">
        <motion.img 
          layoutId={`img-${product.id}`}
          src={product.image} 
          className="w-full h-72 object-cover rounded-[40px] mb-6 shadow-2xl" 
        />

        <div className="flex justify-between items-start mb-2">
          <div>
            <h1 className="text-2xl font-bold text-white">{product.name}</h1>
            <div className="flex items-center gap-2 mt-1">
              <Star size={16} className="text-yellow-500 fill-yellow-500" />
              <span className="text-white font-bold">{product.rating}</span>
              <span className="text-gray-500 text-xs">({product.reviews} Reviews)</span>
            </div>
          </div>
        </div>

        <div className="h-px bg-white/5 my-6"></div>

        <h3 className="text-white font-bold mb-2">Description</h3>
        <p className="text-gray-400 text-sm leading-relaxed mb-6">
          {product.description}
        </p>

        <div className="flex justify-between items-center mb-6">
          <h3 className="text-white font-bold">Size</h3>
          <span className="text-[#c67c4e] text-xs font-bold">Size Guide</span>
        </div>
        
        <div className="flex gap-4 mb-8">
          {[
            { label: 'S', vol: '8 oz' },
            { label: 'M', vol: '12 oz' },
            { label: 'L', vol: '16 oz' }
          ].map((s) => (
            <button 
              key={s.label}
              onClick={() => setSize(s.label)}
              className={`flex-1 py-3 rounded-2xl border font-bold transition-all duration-300 ${
                size === s.label 
                  ? 'bg-[#c67c4e]/10 border-[#c67c4e] text-[#c67c4e] shadow-[0_0_15px_rgba(198,124,78,0.1)]' 
                  : 'border-white/10 text-white hover:bg-white/5'
              }`}
            >
              {s.label}
              <span className="block text-[8px] opacity-60 font-medium">
                {s.vol}
              </span>
            </button>
          ))}
        </div>

        <div className="flex items-center justify-between bg-[#2a241e] p-4 rounded-3xl mb-8 border border-white/5">
          <span className="text-white font-bold">Quantity</span>
          <div className="flex items-center gap-4">
            <button onClick={() => setQuantity(q => Math.max(1, q - 1))} className="p-1 text-gray-400 hover:text-white transition-colors">
              <Minus size={18}/>
            </button>
            <span className="text-white font-bold w-4 text-center">{quantity}</span>
            <button onClick={() => setQuantity(q => q + 1)} className="p-1 text-gray-400 hover:text-white transition-colors">
              <Plus size={18}/>
            </button>
          </div>
        </div>
      </div>

      <div className="pt-6 border-t border-white/5 flex items-center justify-between gap-6">
        <motion.div 
          key={totalPrice}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <p className="text-gray-500 text-xs">Total Price</p>
          <p className="text-[#c67c4e] text-2xl font-bold">₹{totalPrice}</p>
        </motion.div>
        <Button 
          fullWidth 
          icon={ShoppingBag}
          onClick={handleAddToCart}
        >
          Add to Cart
        </Button>
      </div>
    </motion.div>
  );
};

export default ProductDetails;
