import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import TaskCard from '../components/TaskCard';
import TaskDetailsModal from '../components/TaskDetailsModal';
import EmptyState from '../components/EmptyState';

const Dashboard = () => {
  const navigate = useNavigate();
  const [filter, setFilter] = useState('all'); 
  const [selectedTask, setSelectedTask] = useState(null);

  // الداتا الأساسية للمهام
  const [tasks, setTasks] = useState([
    { id: 1, title: "Project Research", description: "Gather requirements for the new dashboard redesign phase.", status: "INCOMPLETE", dueDate: "Oct 12, 2023", priority: "NORMAL" },
    { id: 2, title: "Design System Update", description: "Refine violet accent colors and border radius across all components.", status: "INCOMPLETE", dueDate: "Oct 14, 2023", priority: "NORMAL" },
    { id: 3, title: "API Integration", description: "Connect frontend widgets to the v2 analytics API.", status: "INCOMPLETE", dueDate: "Oct 22, 2023", priority: "HIGH" }
  ]);

  const filteredTasks = filter === 'all' ? tasks : tasks.filter(t => t.priority === 'HIGH');

  // وظيفة إضافة مهمة
  const handleAddTask = () => {
    const newTask = {
      id: Date.now(),
      title: "New Task",
      description: "Enter details here...",
      status: "INCOMPLETE",
      dueDate: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      priority: "NORMAL"
    };
    setTasks([newTask, ...tasks]);
    setSelectedTask(newTask);
  };

  // وظيفة حذف مهمة
  const handleDeleteTask = (id) => {
    if (window.confirm("Are you sure you want to delete this task?")) {
      setTasks(tasks.filter(task => task.id !== id));
    }
  };

  // وظيفة تحديث مهمة
  const handleUpdateTask = (updatedTask) => {
    setTasks(tasks.map(t => t.id === updatedTask.id ? updatedTask : t));
  };

  return (
    <div className="flex min-h-screen bg-[#F9FAFB] dark:bg-darkBg transition-colors duration-500">
      
      {/* --- Sidebar Section --- */}
      <aside className="w-[280px] bg-white dark:bg-darkCard border-r border-gray-100 dark:border-white/5 flex flex-col p-8 fixed h-full z-10">
        <div className="flex items-center gap-3 mb-12 cursor-pointer" onClick={() => navigate('/overview')}>
          <div className="w-10 h-10 bg-[#4F46E5] rounded-xl flex items-center justify-center text-white font-black shadow-lg shadow-indigo-500/20">TF</div>
          <span className="text-xl font-black text-gray-900 dark:text-white tracking-tight">TaskFlow</span>
        </div>

        <nav className="flex-1 space-y-2">
          {/* رابط الـ Overview الجديد */}
          <div 
            onClick={() => navigate('/overview')} 
            className="flex items-center gap-4 px-4 py-4 rounded-2xl font-bold cursor-pointer transition-all text-gray-400 hover:bg-gray-50 dark:hover:bg-white/5 hover:text-gray-600 dark:hover:text-gray-200"
          >
            <span className="text-xl">🏠</span> Overview
          </div>

          {/* رابط الـ Dashboard (الحالي) */}
          <div 
            onClick={() => setFilter('all')} 
            className={`flex items-center gap-4 px-4 py-4 rounded-2xl font-bold cursor-pointer transition-all ${filter === 'all' ? 'bg-indigo-50 dark:bg-indigo-500/10 text-[#4F46E5]' : 'text-gray-400 hover:bg-gray-50 dark:hover:bg-white/5'}`}
          >
            <span className="text-xl">📊</span> My Tasks
          </div>

          <div 
            onClick={() => navigate('/projects')} 
            className="flex items-center gap-4 px-4 py-4 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 hover:bg-gray-50 dark:hover:bg-white/5 rounded-2xl font-bold cursor-pointer transition-all"
          >
            <span className="text-xl">📁</span> Projects
          </div>
        </nav>

        {/* User Card & Logout */}
        <div className="mt-auto pt-6 border-t border-gray-100 dark:border-white/5 space-y-4">
          <div className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-white/5 rounded-[24px]">
            <div className="w-10 h-10 rounded-full bg-[#4F46E5] flex items-center justify-center text-white font-bold shadow-md shadow-indigo-500/20">AJ</div>
            <div className="flex-1 overflow-hidden">
              <p className="text-sm font-black text-gray-900 dark:text-white truncate">Alex Jane</p>
              <button onClick={() => navigate('/profile-settings')} className="text-[10px] font-bold text-[#4F46E5] uppercase tracking-tighter hover:underline block">View Profile</button>
            </div>
          </div>
          <button 
            onClick={() => navigate('/login')}
            className="w-full flex items-center justify-between px-6 py-4 rounded-2xl text-red-500 font-black text-xs uppercase tracking-widest hover:bg-red-50 dark:hover:bg-red-500/10 transition-all group"
          >
            <div className="flex items-center gap-3">
              <span className="text-lg group-hover:rotate-12 transition-transform">🚪</span>
              <span>Logout</span>
            </div>
          </button>
        </div>
      </aside>

      {/* --- Main Content Section --- */}
      <main className="flex-1 p-12 ml-[280px] relative">
        <header className="mb-12 flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-black text-gray-900 dark:text-white mb-2 tracking-tight">My Tasks</h1>
            <p className="text-gray-400 dark:text-gray-500 font-medium tracking-tight">
              Manage your daily workflow • <span className="text-[#4F46E5] font-bold">{filteredTasks.length} Tasks</span>
            </p>
          </div>
          
          <div className="flex bg-white dark:bg-darkCard p-1 rounded-xl border border-gray-100 dark:border-white/5 shadow-sm">
            <button 
              onClick={() => setFilter('all')} 
              className={`px-6 py-2 rounded-lg font-bold text-xs transition-all ${filter === 'all' ? 'bg-[#4F46E5] text-white shadow-md' : 'text-gray-400 hover:text-gray-600 dark:hover:text-gray-200'}`}
            >
              All Tasks
            </button>
            <button 
              onClick={() => setFilter('important')} 
              className={`px-6 py-2 rounded-lg font-bold text-xs transition-all ${filter === 'important' ? 'bg-[#4F46E5] text-white shadow-md' : 'text-gray-400 hover:text-gray-600 dark:hover:text-gray-200'}`}
            >
              Important
            </button>
          </div>
        </header>

        {/* Tasks Display Logic */}
        {filteredTasks.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pb-20">
            {filteredTasks.map(task => (
              <TaskCard 
                key={task.id} 
                {...task} 
                onDelete={handleDeleteTask} 
                onClick={() => setSelectedTask(task)} 
              />
            ))}
            
            {/* Quick Add Button */}
            <div 
              onClick={handleAddTask} 
              className="border-2 border-dashed border-gray-200 dark:border-white/10 rounded-[32px] flex flex-col items-center justify-center p-12 hover:border-[#4F46E5] hover:bg-white dark:hover:bg-darkCard transition-all cursor-pointer group"
            >
              <div className="w-12 h-12 rounded-full border-2 border-dashed border-gray-200 dark:border-white/10 flex items-center justify-center group-hover:border-[#4F46E5] group-hover:scale-110 transition-all">
                <span className="text-2xl text-gray-300 group-hover:text-[#4F46E5]">+</span>
              </div>
              <p className="text-xs font-black text-gray-300 dark:text-gray-600 group-hover:text-[#4F46E5] mt-4 uppercase tracking-widest">Create Task</p>
            </div>
          </div>
        ) : (
          <EmptyState 
            title="No tasks found!" 
            message="Looks like you're all caught up. Start by creating a new task."
            icon="🎯" 
            onAction={handleAddTask} 
          />
        )}

        {/* Modal (استدعاء آمن) */}
        {selectedTask && (
          <TaskDetailsModal 
            task={selectedTask} 
            onClose={() => setSelectedTask(null)} 
            onUpdate={handleUpdateTask} 
          />
        )}
      </main>
    </div>
  );
};

export default Dashboard;