import React, { useState } from 'react';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';

const LoginForm = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });

  return (
    <div className="flex flex-col gap-6 w-full max-w-md">
      <div className="text-center mb-4">
        <h2 className="text-2xl font-cinzel font-bold text-gray-900">Welcome Back!</h2>
        <p className="font-poppins text-sm text-gray-500">Sign in to continue</p>
      </div>
      
      <form className="flex flex-col gap-4">
        <Input 
          label="Email or Username" 
          placeholder="john.doe@example.com"
          type="email"
          value={formData.email}
          onChange={(e) => setFormData({...formData, email: e.target.value})}
        />
        <div className="flex flex-col gap-2">
          <Input 
            label="Password" 
            placeholder="••••••••••••"
            type="password"
            value={formData.password}
            onChange={(e) => setFormData({...formData, password: e.target.value})}
          />
          <button type="button" className="text-right text-xs font-montserrat font-bold text-primary">
            Forgot Password?
          </button>
        </div>
        
        <Button className="mt-4 shadow-lg shadow-primary/20">
          Login
        </Button>
      </form>

      <div className="relative my-4">
        <div className="absolute inset-0 flex items-center"><span className="w-full border-t border-gray-100"></span></div>
        <div className="relative flex justify-center text-xs uppercase"><span className="bg-white px-2 text-gray-400 font-montserrat">or continue with</span></div>
      </div>

      <div className="flex gap-3">
        <button className="flex-1 flex items-center justify-center gap-2 py-3 border border-gray-100 rounded-xl font-montserrat font-bold text-sm hover:bg-gray-50 transition-colors">
          <img src="/assets/icons/google.svg" className="w-5 h-5" alt="" /> Google
        </button>
        <button className="flex-1 flex items-center justify-center gap-2 py-3 border border-gray-100 rounded-xl font-montserrat font-bold text-sm hover:bg-gray-50 transition-colors">
          <img src="/assets/icons/microsoft.svg" className="w-5 h-5" alt="" /> Microsoft
        </button>
      </div>
    </div>
  );
};

export default LoginForm;
