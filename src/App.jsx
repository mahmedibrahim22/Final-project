import React, { useState, useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard'; 
import SignUp from './pages/SignUp';
import Projects from './pages/Projects';
import ProfileSettings from './pages/ProfileSettings';
import ConsolidatedDashboard from './pages/ConsolidatedDashboard';

function App() {
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem('theme') === 'dark');

  useEffect(() => {
    const root = window.document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  return (
    <div className="min-h-screen bg-[#F9FAFB] dark:bg-dark-bg transition-colors duration-500 font-sans relative">
      
      <div className="fixed top-6 right-6 z-[100000]">
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="flex items-center gap-2 bg-white dark:bg-dark-card px-4 py-2 rounded-full shadow-2xl border border-gray-100 dark:border-white/10 transition-all hover:scale-105 active:scale-95 group"
        >
          <div className="w-8 h-8 rounded-full bg-indigo-50 dark:bg-indigo-500/20 flex items-center justify-center transition-transform group-hover:rotate-12">
            {darkMode ? '☀️' : '🌙'}
          </div>
          <span className="text-[10px] font-black uppercase tracking-widest text-gray-900 dark:text-white px-2">
            {darkMode ? 'Light' : 'Dark'}
          </span>
        </button>
      </div>

      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/profile-settings" element={<ProfileSettings />} />
        <Route path="/overview" element={<ConsolidatedDashboard />} />
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    </div>
  );
}

export default App;