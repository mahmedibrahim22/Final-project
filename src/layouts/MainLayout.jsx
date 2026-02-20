import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import ProfileModal from '../components/TaskDetailsModal';

const MainLayout = ({ children }) => {
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const navigate = useNavigate();

  const menuItems = [
    { name: 'Dashboard', path: '/dashboard', icon: '📊' },
    { name: 'Projects', path: '/projects', icon: '📁' },
  ];

  return (
    <div className="flex h-screen bg-[#F9FAFB]">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-100 flex flex-col shadow-sm">
        <div className="p-8">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 bg-[#4F46E5] rounded-2xl shadow-lg shadow-indigo-200 flex items-center justify-center text-white font-black text-xl">T</div>
            <span className="text-xl font-black tracking-tighter text-gray-900">TaskFlow</span>
          </div>
          
          <nav className="space-y-2">
            {menuItems.map((item) => (
              <NavLink 
                key={item.name}
                to={item.path} 
                className={({ isActive }) => 
                  `p-3 rounded-2xl font-bold text-sm flex items-center gap-3 transition-all ${
                    isActive ? 'bg-indigo-50 text-[#4F46E5]' : 'text-gray-400 hover:bg-gray-50'
                  }`
                }
              >
                <span>{item.icon}</span> {item.name}
              </NavLink>
            ))}
          </nav>
        </div>

        {/* Profile & Logout Section */}
        <div className="mt-auto p-6 border-t border-gray-50 space-y-4">
          <div 
            onClick={() => setIsProfileOpen(true)}
            className="flex items-center gap-3 bg-gray-50 p-3 rounded-2xl cursor-pointer hover:bg-indigo-50/50 transition-all border border-transparent hover:border-indigo-100 group"
          >
            <div className="w-10 h-10 rounded-full bg-indigo-100 border-2 border-white overflow-hidden">
               <img src="https://ui-avatars.com/api/?name=Alex+Jane&background=4F46E5&color=fff" alt="avatar" />
            </div>
            <div className="overflow-hidden">
              <p className="text-sm font-black text-gray-900 truncate">Alex Jane</p>
              <p className="text-[10px] text-[#4F46E5] font-black uppercase tracking-tighter group-hover:underline">View Profile</p>
            </div>
          </div>

          {/* زرار الخروج اللي طلبته */}
          <button 
            onClick={() => navigate('/login')}
            className="flex items-center gap-2 px-4 py-2 text-sm font-black text-red-500 hover:text-red-700 hover:bg-red-50 rounded-xl transition-all w-full"
          >
            <span>🚪</span> Logout
          </button>
        </div>
      </aside>

      <main className="flex-1 overflow-y-auto p-12">
        {children}
      </main>

      <ProfileModal isOpen={isProfileOpen} onClose={() => setIsProfileOpen(false)} />
    </div>
  );
};

export default MainLayout;