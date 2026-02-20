import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const SignUp = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match! ❌");
      return;
    }
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-[#F9FAFB] dark:bg-darkBg flex items-center justify-center p-6 transition-colors duration-500">
      <div className="bg-white dark:bg-darkCard w-full max-w-[500px] rounded-[60px] p-12 shadow-2xl shadow-indigo-100 dark:shadow-none border border-gray-100 dark:border-white/5 flex flex-col items-center">
        
        {/* Logo */}
        <div className="w-16 h-16 bg-[#4F46E5] rounded-[22px] flex items-center justify-center text-white text-2xl font-black mb-8 shadow-lg shadow-indigo-200">
          TF
        </div>

        <h1 className="text-3xl font-black text-gray-900 dark:text-white mb-2 tracking-tight">Create Account</h1>
        <p className="text-gray-400 dark:text-gray-500 font-medium mb-10 text-center">Join TaskFlow and start organizing your life.</p>

        <form onSubmit={handleSubmit} className="w-full space-y-4">
          <input 
            type="text" 
            placeholder="Full Name"
            required
            className="w-full bg-gray-50 dark:bg-white/5 border border-transparent dark:border-white/10 rounded-[24px] px-6 py-5 text-gray-900 dark:text-white placeholder:text-gray-300 dark:placeholder:text-gray-600 font-bold focus:ring-2 focus:ring-[#4F46E5] outline-none transition-all"
            value={formData.fullName}
            onChange={(e) => setFormData({...formData, fullName: e.target.value})}
          />

          <input 
            type="email" 
            placeholder="Email Address"
            required
            className="w-full bg-gray-50 dark:bg-white/5 border border-transparent dark:border-white/10 rounded-[24px] px-6 py-5 text-gray-900 dark:text-white placeholder:text-gray-300 dark:placeholder:text-gray-600 font-bold focus:ring-2 focus:ring-[#4F46E5] outline-none transition-all"
            value={formData.email}
            onChange={(e) => setFormData({...formData, email: e.target.value})}
          />

          <input 
            type="password" 
            placeholder="Password"
            required
            className="w-full bg-gray-50 dark:bg-white/5 border border-transparent dark:border-white/10 rounded-[24px] px-6 py-5 text-gray-900 dark:text-white placeholder:text-gray-300 dark:placeholder:text-gray-600 font-bold focus:ring-2 focus:ring-[#4F46E5] outline-none transition-all"
            value={formData.password}
            onChange={(e) => setFormData({...formData, password: e.target.value})}
          />

          <input 
            type="password" 
            placeholder="Confirm Password"
            required
            className="w-full bg-gray-50 dark:bg-white/5 border border-transparent dark:border-white/10 rounded-[24px] px-6 py-5 text-gray-900 dark:text-white placeholder:text-gray-300 dark:placeholder:text-gray-600 font-bold focus:ring-2 focus:ring-[#4F46E5] outline-none transition-all"
            value={formData.confirmPassword}
            onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
          />

          <button 
            type="submit"
            className="w-full bg-[#4F46E5] text-white rounded-[24px] py-5 font-black text-lg shadow-xl shadow-indigo-100 hover:bg-indigo-700 hover:scale-[1.02] active:scale-[0.98] transition-all mt-4"
          >
            Create Account
          </button>
        </form>

        <div className="mt-8 flex flex-col items-center">
          <p 
            onClick={() => navigate('/login')}
            className="text-gray-400 dark:text-gray-600 font-bold text-xs uppercase tracking-widest cursor-pointer group"
          >
            Already have an account? <span className="text-[#4F46E5] group-hover:underline underline-offset-4 transition-all">SIGN IN</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default SignUp;