import React, { useState, useEffect } from 'react';

const TaskDetailsModal = ({ task, onClose, onUpdate }) => {
  const [editedTask, setEditedTask] = useState(null);

  // تحديث الحالة عند فتح مهمة جديدة
  useEffect(() => {
    if (task) setEditedTask(task);
  }, [task]);

  if (!task || !editedTask) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEditedTask(prev => ({ ...prev, [name]: value }));
  };

  return (
    // رفعنا الـ z-index جداً عشان يغطي السايد بار والداشبورد
    <div className="fixed inset-0 z-[99999] flex items-center justify-center p-4">
      {/* Overlay - الخلفية المضببة */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200"
        onClick={onClose}
      ></div>

      {/* Body - جسم المودال */}
      <div className="relative bg-white dark:bg-[#1e2330] w-full max-w-2xl rounded-[40px] shadow-2xl overflow-hidden border border-gray-100 dark:border-white/10 animate-in zoom-in duration-300">
        <div className="p-10">
          <div className="flex justify-between items-center mb-8">
            <select 
              name="status"
              value={editedTask.status}
              onChange={handleChange}
              className="bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 px-4 py-2 rounded-xl text-[10px] font-black uppercase outline-none cursor-pointer"
            >
              <option value="INCOMPLETE">Incomplete</option>
              <option value="COMPLETED">Completed</option>
              <option value="IN PROGRESS">In Progress</option>
            </select>
            <button onClick={onClose} className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-red-50 hover:text-red-500 transition-all text-gray-400">✕</button>
          </div>

          <input 
            type="text"
            name="title"
            value={editedTask.title}
            onChange={handleChange}
            className="w-full text-4xl font-black text-gray-900 dark:text-white mb-6 bg-transparent border-none outline-none focus:ring-2 focus:ring-indigo-500/20 rounded-lg p-1"
          />
          
          <div className="space-y-8">
            <div>
              <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-indigo-500 mb-3">Description</h4>
              <textarea 
                name="description"
                value={editedTask.description}
                onChange={handleChange}
                rows="4"
                className="w-full text-gray-600 dark:text-gray-400 leading-relaxed text-lg font-medium bg-gray-50 dark:bg-white/5 p-4 rounded-2xl border-none outline-none focus:ring-2 focus:ring-indigo-500/20 resize-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-8 py-8 border-y border-gray-100 dark:border-white/5">
              <div>
                <h4 className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">Priority</h4>
                <select 
                  name="priority"
                  value={editedTask.priority}
                  onChange={handleChange}
                  className="w-full bg-transparent font-bold text-gray-900 dark:text-white outline-none cursor-pointer"
                >
                  <option value="NORMAL">Normal 🟢</option>
                  <option value="HIGH">High 🔴</option>
                  <option value="URGENT">Urgent 🔥</option>
                </select>
              </div>
              <div>
                <h4 className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">Due Date</h4>
                <input 
                  type="text"
                  name="dueDate"
                  value={editedTask.dueDate}
                  onChange={handleChange}
                  className="bg-transparent font-bold text-gray-900 dark:text-white outline-none w-full"
                />
              </div>
            </div>
            
            <div className="flex gap-4">
               <button 
                onClick={() => { onUpdate(editedTask); onClose(); }}
                className="flex-1 py-5 bg-indigo-600 text-white rounded-2xl font-black uppercase tracking-widest hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-500/20"
              >
                Save Changes
              </button>
              <button 
                onClick={onClose}
                className="px-8 py-5 bg-gray-100 dark:bg-white/5 text-gray-400 rounded-2xl font-black uppercase tracking-widest hover:bg-red-50 hover:text-red-500 transition-all"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TaskDetailsModal;