import React from 'react';
import { motion } from 'framer-motion';

const Button = ({ 
  children, 
  onClick, 
  variant = 'primary', 
  className = '', 
  icon: Icon,
  fullWidth = false 
}) => {
  const baseStyles = "flex items-center justify-center gap-2 py-4 px-6 rounded-2xl font-bold transition-all duration-300";
  
  const variants = {
    primary: "bg-[#c67c4e] text-white shadow-lg shadow-[#c67c4e]/20 hover:bg-[#b06a40]",
    outline: "bg-transparent border border-white/10 text-white hover:bg-white/5",
    secondary: "bg-[#2a241e] text-white border border-white/5 hover:bg-[#352d26]"
  };

  return (
    <motion.button
      whileTap={{ scale: 0.96 }}
      onClick={onClick}
      className={`${baseStyles} ${variants[variant]} ${fullWidth ? 'w-full' : ''} ${className}`}
    >
      {Icon && <Icon size={20} />}
      {children}
    </motion.button>
  );
};

export default Button;
