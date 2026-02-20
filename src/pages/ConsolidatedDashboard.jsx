import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const ConsolidatedDashboard = () => {
  const navigate = useNavigate();

  // بيانات وهمية للإحصائيات
  const stats = [
    { label: 'Total Tasks', value: '24', color: 'bg-indigo-500', icon: '📋' },
    { label: 'Completed', value: '18', color: 'bg-emerald-500', icon: '✅' },
    { label: 'In Progress', value: '6', color: 'bg-amber-500', icon: '⏳' },
    { label: 'Projects', value: '4', color: 'bg-rose-500', icon: '📁' },
  ];

  return (
    <div className="p-8">
      <header className="mb-10">
        <h1 className="text-3xl font-black text-gray-900 dark:text-white tracking-tight">System Overview</h1>
        <p className="text-gray-400 font-medium">Welcome back, here is what's happening today.</p>
      </header>

      {/* --- Stats Grid --- */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white dark:bg-darkCard p-6 rounded-[32px] shadow-sm border border-gray-100 dark:border-white/5 flex items-center gap-5 transition-transform hover:scale-105">
            <div className={`${stat.color} w-12 h-12 rounded-2xl flex items-center justify-center text-xl shadow-lg shadow-current/20`}>
              {stat.icon}
            </div>
            <div>
              <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">{stat.label}</p>
              <h3 className="text-2xl font-black text-gray-900 dark:text-white">{stat.value}</h3>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* --- Main Section: Recent Activity --- */}
        <div className="lg:col-span-2 bg-white dark:bg-darkCard rounded-[40px] p-8 border border-gray-100 dark:border-white/5 shadow-sm">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-xl font-black text-gray-900 dark:text-white">Recent Activity</h2>
            <button onClick={() => navigate('/dashboard')} className="text-xs font-black text-indigo-500 uppercase tracking-widest hover:underline">View All Tasks</button>
          </div>
          
          <div className="space-y-4">
            {[1, 2, 3].map(i => (
              <div key={i} className="flex items-center gap-4 p-4 rounded-2xl hover:bg-gray-50 dark:hover:bg-white/5 transition-all cursor-pointer border border-transparent hover:border-gray-100 dark:hover:border-white/10">
                <div className="w-2 h-2 rounded-full bg-indigo-500"></div>
                <div className="flex-1">
                  <p className="text-sm font-bold text-gray-800 dark:text-white">Updated "Project Research" description</p>
                  <p className="text-[10px] text-gray-400 font-medium uppercase">2 hours ago</p>
                </div>
                <span className="text-[10px] font-black text-gray-400">#TASK-{i}02</span>
              </div>
            ))}
          </div>
        </div>

        {/* --- Side Section: Quick Actions --- */}
        <div className="bg-indigo-600 rounded-[40px] p-8 text-white shadow-2xl shadow-indigo-500/20 flex flex-col justify-between">
          <div>
            <h2 className="text-xl font-black mb-2">Quick Action</h2>
            <p className="text-indigo-100 text-sm leading-relaxed mb-8">Need to jump back into your work? Start where you left off.</p>
          </div>
          <button 
            onClick={() => navigate('/dashboard')}
            className="w-full py-4 bg-white text-indigo-600 rounded-2xl font-black uppercase tracking-widest hover:bg-indigo-50 transition-all shadow-xl"
          >
            Go to My Tasks
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConsolidatedDashboard;