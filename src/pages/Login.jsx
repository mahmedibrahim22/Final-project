import React from 'react';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    navigate('/dashboard');
  };

  return (
    // الخلفية هنا متغيرة بناءً على المود وفيها تدرج خفيف
    <div className="min-h-screen bg-[#F9FAFB] dark:bg-darkBg flex items-center justify-center p-6 font-sans transition-colors duration-500">
      <div className="bg-white dark:bg-darkCard w-full max-w-[440px] rounded-[48px] p-14 shadow-2xl shadow-indigo-100 dark:shadow-none border border-gray-100 dark:border-white/5 text-center relative overflow-hidden transition-all">
        
        {/* Logo Icon */}
        <div className="w-20 h-20 bg-[#4F46E5] rounded-[28px] shadow-2xl shadow-indigo-200 dark:shadow-indigo-500/20 mx-auto mb-10 flex items-center justify-center text-white text-3xl font-black">
          TF
        </div>

        <h1 className="text-4xl font-black text-gray-900 dark:text-white mb-3 tracking-tight">Welcome Back</h1>
        <p className="text-gray-400 dark:text-gray-500 font-medium mb-12">Manage your tasks with ease.</p>
        
        <form className="space-y-5" onSubmit={handleLogin}>
          <div className="relative">
            <input 
              type="email" 
              placeholder="Email Address" 
              className="w-full px-8 py-5 bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-white/10 rounded-[22px] focus:outline-none focus:ring-2 focus:ring-[#4F46E5] focus:bg-white dark:focus:bg-darkBg transition-all font-semibold text-gray-900 dark:text-white placeholder:text-gray-300 dark:placeholder:text-gray-600" 
              required
            />
          </div>
          <div className="relative">
            <input 
              type="password" 
              placeholder="Password" 
              className="w-full px-8 py-5 bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-white/10 rounded-[22px] focus:outline-none focus:ring-2 focus:ring-[#4F46E5] focus:bg-white dark:focus:bg-darkBg transition-all font-semibold text-gray-900 dark:text-white placeholder:text-gray-300 dark:placeholder:text-gray-600" 
              required
            />
          </div>
          
          <button 
            type="submit"
            className="w-full bg-[#4F46E5] text-white py-5 rounded-[22px] font-black text-lg shadow-xl shadow-indigo-500/20 hover:bg-indigo-700 hover:-translate-y-1 active:scale-95 transition-all mt-8"
          >
            Sign In to TaskFlow
          </button>
        </form>

        <p className="mt-10 text-gray-400 dark:text-gray-600 font-bold text-[10px] uppercase tracking-[0.15em]">
          New here? <span 
            onClick={() => navigate('/signup')} 
            className="text-[#4F46E5] cursor-pointer hover:underline decoration-2 underline-offset-4"
          >
            Create Account
          </span>
        </p>
      </div>
    </div>
  );
};

export default Login;