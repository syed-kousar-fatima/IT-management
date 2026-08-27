import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import Input from '../components/common/Input';
import Button from '../components/common/Button';

const Register = () => {
  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();
    navigate('/login');
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen bg-white flex flex-col px-8 py-12"
    >
      <div className="flex flex-col items-center mt-4 mb-10">
        <h2 className="text-2xl font-cinzel font-bold text-gray-900">Create Account</h2>
        <p className="font-poppins text-sm text-gray-500 mt-1">Join our IT Management platform</p>
      </div>

      <form onSubmit={handleRegister} className="flex flex-col gap-5">
        <Input label="Full Name" placeholder="Syed Kousar Fatima" required />
        <Input label="Email Address" type="email" placeholder="Enter Valid Email" required />
        <Input label="Password" type="password" placeholder="••••••••••••" required />
        <Input label="Confirm Password" type="password" placeholder="••••••••••••" required />
        
        <Button type="submit" className="w-full mt-4 py-4 rounded-xl shadow-lg shadow-primary/25">
          Sign Up
        </Button>
      </form>

      <div className="mt-8 text-center">
        <p className="font-poppins text-sm text-gray-500">
          Already have an account? <button onClick={() => navigate('/login')} className="font-bold text-primary ml-1 hover:underline">Login</button>
        </p>
      </div>
    </motion.div>
  );
};

export default Register;
