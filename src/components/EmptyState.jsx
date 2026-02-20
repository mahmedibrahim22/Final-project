import React from 'react';

const EmptyState = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[400px] text-center p-10 bg-white rounded-[2rem] border-2 border-dashed border-gray-100">
      <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mb-6">
        <span className="text-4xl">📁</span>
      </div>
      <h2 className="text-2xl font-bold text-gray-800">لا توجد مهام حالياً</h2>
      <p className="text-gray-400 mt-2 max-w-sm">
        أهلاً بك مجدداً! لوحة التحكم فارغة، ابدأ بإضافة أول مهمة لفريقك الآن.
      </p>
      <button className="mt-8 bg-indigo-600 text-white px-10 py-3 rounded-2xl font-bold shadow-lg shadow-indigo-200 hover:bg-indigo-700 transition-all">
        + إضافة مهمة جديدة
      </button>
    </div>
  );
};

export default EmptyState;