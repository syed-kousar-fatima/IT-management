import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import Input from '../components/common/Input';
import Button from '../components/common/Button';

const Login = () => {
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    navigate('/dashboard');
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };

  return (
    <motion.div 
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="min-h-screen bg-white flex flex-col px-8 py-12"
    >
      <motion.div variants={itemVariants} className="flex flex-col items-center mt-8 mb-10">
        <motion.div 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="w-20 h-20 bg-primary rounded-[24px] flex items-center justify-center mb-6 shadow-xl shadow-primary/20 cursor-pointer"
        >
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"></path>
          </svg>
        </motion.div>
        <h2 className="text-2xl font-cinzel font-bold text-gray-900">Welcome Back!</h2>
        <p className="font-poppins text-sm text-gray-500 mt-1">Sign in to continue</p>
      </motion.div>

      <form onSubmit={handleLogin} className="flex flex-col gap-5">
        <motion.div variants={itemVariants}>
          <Input label="Email or Username" placeholder="Enter Valid Email" required />
        </motion.div>
        
        <motion.div variants={itemVariants} className="relative">
          <Input label="Password" type="password" placeholder="••••••••••••" required />
          <button type="button" className="absolute right-4 bottom-3.5 text-gray-400 hover:text-primary transition-colors">
            <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
              <circle cx="12" cy="12" r="3"></circle>
            </svg>
          </button>
        </motion.div>

        <motion.div variants={itemVariants} className="flex flex-col gap-4">
          <button type="button" className="text-right text-xs font-montserrat font-bold text-primary hover:underline">
            Forgot Password?
          </button>
          <Button 
            type="submit" 
            className="w-full py-4 rounded-xl shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-shadow"
          >
            Login
          </Button>
          <button 
            type="button"
            onClick={() => navigate('/dashboard')}
            className="w-full py-3 rounded-xl border border-gray-100 font-montserrat font-bold text-sm text-gray-600 hover:bg-gray-50 transition-colors active:scale-95"
          >
            Continue as Guest
          </button>
        </motion.div>
      </form>

      <motion.div variants={itemVariants} className="flex items-center gap-4 my-8">
        <div className="h-[1px] flex-1 bg-gray-100"></div>
        <span className="text-[10px] font-montserrat font-bold text-gray-400 uppercase">or continue with</span>
        <div className="h-[1px] flex-1 bg-gray-100"></div>
      </motion.div>

      <motion.div variants={itemVariants} className="flex gap-4 mb-10">
        <button className="flex-1 flex items-center justify-center gap-2 py-3 border border-gray-200 rounded-xl font-montserrat font-bold text-sm text-gray-700 hover:bg-gray-50 transition-colors active:scale-95">
          <img src="https://www.google.com/favicon.ico" className="w-4 h-4" alt="" /> Google
        </button>
        <button className="flex-1 flex items-center justify-center gap-2 py-3 border border-gray-200 rounded-xl font-montserrat font-bold text-sm text-gray-700 hover:bg-gray-50 transition-colors active:scale-95">
          <img src="https://www.microsoft.com/favicon.ico" className="w-4 h-4" alt="" /> Microsoft
        </button>
      </motion.div>

      <motion.p variants={itemVariants} className="text-center font-poppins text-sm text-gray-500 mt-auto">
        Don't have an account? <button onClick={() => navigate('/register')} className="font-bold text-primary ml-1 hover:underline">Register</button>
      </motion.p>
    </motion.div>
  );
};

export default Login;
