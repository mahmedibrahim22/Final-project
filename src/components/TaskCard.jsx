import React from 'react';

const TaskCard = ({ id, title, description, status, dueDate, priority, onDelete, onClick }) => {
  return (
    <div 
      onClick={onClick}
      className="bg-white dark:bg-darkCard p-7 rounded-[32px] border border-gray-100 dark:border-white/5 shadow-sm hover:shadow-xl hover:shadow-indigo-500/5 transition-all cursor-pointer group flex flex-col h-full relative overflow-hidden"
    >
      {/* زر الحذف - Delete Button */}
      <button 
        onClick={(e) => {
          e.stopPropagation(); // يمنع فتح الـ Modal عند الحذف
          onDelete(id);
        }}
        className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center bg-red-50 dark:bg-red-500/10 text-red-500 rounded-xl opacity-0 group-hover:opacity-100 transition-all hover:bg-red-500 hover:text-white z-10"
      >
        🗑️
      </button>

      <div className="flex justify-between items-start mb-6">
        <span className={`text-[9px] font-black px-3 py-1.5 rounded-lg uppercase tracking-widest border ${
          priority === 'HIGH' ? 'bg-red-50 text-red-600 border-red-100' : 'bg-indigo-50 text-indigo-600 border-indigo-100'
        }`}>
          {status}
        </span>
      </div>

      <h3 className="text-xl font-black text-gray-900 dark:text-white mb-3 group-hover:text-indigo-600 transition-colors">
        {title}
      </h3>
      <p className="text-sm text-gray-400 dark:text-gray-500 font-medium line-clamp-2 mb-8 flex-1">
        {description}
      </p>

      <div className="flex items-center justify-between pt-5 border-t border-gray-50 dark:border-white/5">
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-black text-gray-300 uppercase">Due:</span>
          <span className="text-[10px] font-black text-gray-900 dark:text-gray-300 uppercase">{dueDate}</span>
        </div>
        <div className="text-xs opacity-0 group-hover:opacity-100 transition-all text-indigo-600 font-bold">
          Details →
        </div>
      </div>
    </div>
  );
};

export default TaskCard;