import React from 'react';
import { useNavigate } from 'react-router-dom';

const Projects = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#F9FAFB] flex items-center justify-center">
      <div className="text-center">
        <div className="text-6xl mb-6">📂</div>
        <h2 className="text-3xl font-black text-gray-900 mb-2">Projects Space</h2>
        <p className="text-gray-400 mb-8">This area will house all your active workspace projects.</p>
        <button onClick={() => navigate('/dashboard')} className="bg-[#4F46E5] text-white px-8 py-3 rounded-2xl font-black shadow-lg">
          Return to Dashboard
        </button>
      </div>
    </div>
  );
};

export default Projects;