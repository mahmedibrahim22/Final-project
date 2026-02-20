import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

const ProfileSettings = () => {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  // 1. الحالة (State) لكل البيانات عشان تكون قابلة للتعديل
  const [userData, setUserData] = useState({
    name: "Alex Jane",
    email: "alex.jane@example.com",
    location: "Cairo, Egypt",
    role: "Product Designer at TaskFlow",
    image: null // لتخزين الصورة المرفوعة
  });

  const [is2FAEnabled, setIs2FAEnabled] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  // 2. فانكشن تغيير الصورة
  const handleImageClick = () => fileInputRef.current.click();
  
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setUserData({ ...userData, image: URL.createObjectURL(file) });
    }
  };

  // 3. فانكشن الحفظ
  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      alert("Profile Updated Successfully! 🚀");
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-[#F9FAFB] flex flex-col items-center p-4 md:p-12">
      
      {/* الترويسة - Header */}
      <div className="w-full max-w-5xl flex justify-between items-center mb-10">
        <button 
          onClick={() => navigate('/dashboard')} 
          className="text-gray-400 hover:text-gray-900 font-bold flex items-center gap-2 transition-all"
        >
          <span>←</span> Back to Dashboard
        </button>
        <button 
          onClick={handleSave}
          className={`${isSaving ? 'bg-gray-400' : 'bg-[#4F46E5]'} text-white px-10 py-3 rounded-2xl font-black shadow-xl shadow-indigo-200 hover:scale-105 active:scale-95 transition-all`}
        >
          {isSaving ? 'Saving...' : 'Save Changes'}
        </button>
      </div>

      <div className="w-full max-w-5xl bg-white rounded-[48px] p-8 md:p-16 shadow-sm border border-gray-100 grid grid-cols-1 lg:grid-cols-3 gap-16">
        
        {/*  تعديل الصورة والبيانات الأساسي*/}
        <div className="lg:col-span-1 flex flex-col items-center lg:items-start border-b lg:border-b-0 lg:border-r border-gray-100 pb-10 lg:pb-0 lg:pr-10">
          <div className="relative group cursor-pointer mb-6" onClick={handleImageClick}>
            <div className="w-40 h-40 bg-indigo-600 rounded-[45px] flex items-center justify-center text-white text-5xl font-black shadow-2xl overflow-hidden">
              {userData.image ? (
                <img src={userData.image} alt="Profile" className="w-full h-full object-cover" />
              ) : (
                userData.name.substring(0, 2).toUpperCase()
              )}
            </div>
            <div className="absolute -bottom-2 -right-2 bg-white w-12 h-12 rounded-full shadow-lg flex items-center justify-center border border-gray-50 group-hover:scale-110 transition-transform">
              📸
            </div>
            <input type="file" ref={fileInputRef} className="hidden" onChange={handleImageChange} accept="image/*" />
          </div>

          <div className="w-full space-y-4 text-center lg:text-left">
            <div>
              <label className="text-[10px] font-black text-gray-300 uppercase tracking-widest block mb-1">Full Name</label>
              <input 
                className="text-2xl font-black text-gray-900 w-full bg-transparent border-b border-transparent focus:border-indigo-200 outline-none"
                value={userData.name}
                onChange={(e) => setUserData({...userData, name: e.target.value})}
              />
            </div>
            <div>
              <label className="text-[10px] font-black text-gray-300 uppercase tracking-widest block mb-1">Role</label>
              <input 
                className="text-gray-400 font-medium italic w-full bg-transparent border-b border-transparent focus:border-indigo-200 outline-none"
                value={userData.role}
                onChange={(e) => setUserData({...userData, role: e.target.value})}
              />
            </div>
            <div className="pt-6 space-y-4">
               <div>
                  <label className="text-[10px] font-black text-gray-300 uppercase tracking-widest block mb-1">Email Address</label>
                  <input 
                    className="text-gray-900 font-bold w-full bg-transparent border-b border-transparent focus:border-indigo-200 outline-none"
                    value={userData.email}
                    onChange={(e) => setUserData({...userData, email: e.target.value})}
                  />
               </div>
               <div>
                  <label className="text-[10px] font-black text-gray-300 uppercase tracking-widest block mb-1">Location</label>
                  <input 
                    className="text-gray-900 font-bold w-full bg-transparent border-b border-transparent focus:border-indigo-200 outline-none"
                    value={userData.location}
                    onChange={(e) => setUserData({...userData, location: e.target.value})}
                  />
               </div>
            </div>
          </div>
        </div>

        {/* الجزء الأيمن: الأمان والخصوصية */}
        <div className="lg:col-span-2 space-y-12">
          <section>
            <h3 className="text-xs font-black text-indigo-600 uppercase tracking-[0.2em] mb-8">Security & Authentication</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-6 bg-gray-50 rounded-[32px] hover:bg-white hover:shadow-xl transition-all cursor-pointer border border-transparent hover:border-gray-100">
                <div className="flex items-center gap-5">
                  <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-sm text-2xl">🔑</div>
                  <div>
                    <p className="font-black text-gray-900">Change Password</p>
                    <p className="text-xs text-gray-400 font-medium">Last updated 3 months ago</p>
                  </div>
                </div>
                <span className="text-gray-300 text-xl">➔</span>
              </div>

              <div 
                onClick={() => setIs2FAEnabled(!is2FAEnabled)}
                className="flex items-center justify-between p-6 bg-gray-50 rounded-[32px] hover:bg-white hover:shadow-xl transition-all cursor-pointer border border-transparent hover:border-gray-100"
              >
                <div className="flex items-center gap-5">
                  <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-sm text-2xl">🛡️</div>
                  <div>
                    <p className="font-black text-gray-900">Two-Factor Authentication</p>
                    <p className="text-xs text-gray-400 font-medium">{is2FAEnabled ? "Keep your account secure" : "Enable for extra protection"}</p>
                  </div>
                </div>
                <div className={`w-14 h-7 rounded-full relative transition-colors duration-300 ${is2FAEnabled ? 'bg-[#4F46E5]' : 'bg-gray-300'}`}>
                  <div className={`w-5 h-5 bg-white rounded-full absolute top-1 transition-all duration-300 ${is2FAEnabled ? 'right-1' : 'left-1'}`}></div>
                </div>
              </div>
            </div>
          </section>

          <section>
            <h3 className="text-xs font-black text-gray-300 uppercase tracking-[0.2em] mb-6">Privacy</h3>
            <div className="flex items-center justify-between p-8 bg-red-50/40 rounded-[32px] border border-red-50 group hover:bg-red-50 transition-all">
              <div>
                <p className="font-black text-red-600">Delete Account</p>
                <p className="text-xs text-red-400 font-medium tracking-tight">This will permanently erase all your task history.</p>
              </div>
              <button className="text-red-600 font-black text-xs uppercase border-b-2 border-red-200 hover:border-red-600 transition-all">Deactivate</button>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default ProfileSettings;