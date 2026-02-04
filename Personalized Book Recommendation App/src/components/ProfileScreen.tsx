import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Settings, Bell, Moon, Shield, LogOut, ChevronRight, User } from 'lucide-react';

export const ProfileScreen = ({ onLogout }: { onLogout: () => void }) => {
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen bg-[#F9F7F2] pb-32"
    >
      {/* Profile Header */}
      <div className="px-6 pt-12 pb-8 flex flex-col items-center border-b border-[#E5E0D8]">
        <div className="w-24 h-24 rounded-full bg-[#E5E0D8] p-1 shadow-lg mb-4">
          <div className="w-full h-full rounded-full overflow-hidden relative">
            <img src="https://images.unsplash.com/photo-1750926013646-803e8c427afb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb3J0cmFpdCUyMHBlcnNvbiUyMHJlYWRpbmclMjBmcmllbmRseXxlbnwxfHx8fDE3NzAxNDI3MTJ8MA&ixlib=rb-4.1.0&q=80&w=1080" alt="Profile" className="w-full h-full object-cover" />
          </div>
        </div>
        <h2 className="text-2xl font-serif text-[#2D2424]">Sarah Jenkins</h2>
        <p className="text-[#6B5D55]">@sarahreads</p>
        
        <div className="flex gap-8 mt-6">
          <div className="text-center">
            <p className="text-xl font-bold text-[#2D2424]">128</p>
            <p className="text-xs text-[#9C9288] uppercase tracking-wider">Books</p>
          </div>
          <div className="text-center">
            <p className="text-xl font-bold text-[#2D2424]">42</p>
            <p className="text-xs text-[#9C9288] uppercase tracking-wider">Reviews</p>
          </div>
          <div className="text-center">
            <p className="text-xl font-bold text-[#2D2424]">1.2k</p>
            <p className="text-xs text-[#9C9288] uppercase tracking-wider">Followers</p>
          </div>
        </div>
      </div>

      {/* Settings List */}
      <div className="px-6 py-6 space-y-6">
        <section>
          <h3 className="text-xs font-bold text-[#9C9288] uppercase tracking-wider mb-3 ml-2">Account</h3>
          <div className="bg-white rounded-2xl border border-[#F0EAE0] overflow-hidden">
            <div className="flex items-center justify-between p-4 border-b border-[#F0EAE0] cursor-pointer hover:bg-stone-50 transition-colors">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-stone-100 rounded-lg text-[#2D2424]">
                  <User size={18} />
                </div>
                <span className="text-[#2D2424] font-medium">Edit Profile</span>
              </div>
              <ChevronRight size={18} className="text-[#C4BCB5]" />
            </div>
            
            <div className="flex items-center justify-between p-4 cursor-pointer hover:bg-stone-50 transition-colors">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-stone-100 rounded-lg text-[#2D2424]">
                  <Shield size={18} />
                </div>
                <span className="text-[#2D2424] font-medium">Privacy & Security</span>
              </div>
              <ChevronRight size={18} className="text-[#C4BCB5]" />
            </div>
          </div>
        </section>

        <section>
          <h3 className="text-xs font-bold text-[#9C9288] uppercase tracking-wider mb-3 ml-2">Preferences</h3>
          <div className="bg-white rounded-2xl border border-[#F0EAE0] overflow-hidden">
            <div className="flex items-center justify-between p-4 border-b border-[#F0EAE0]">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-amber-50 rounded-lg text-[#D97706]">
                  <Bell size={18} />
                </div>
                <span className="text-[#2D2424] font-medium">Notifications</span>
              </div>
              <button 
                onClick={() => setNotifications(!notifications)}
                className={`w-12 h-7 rounded-full transition-colors relative ${notifications ? 'bg-[#D97706]' : 'bg-gray-200'}`}
              >
                <div className={`w-5 h-5 bg-white rounded-full shadow-sm absolute top-1 transition-transform ${notifications ? 'left-6' : 'left-1'}`} />
              </button>
            </div>
            
            <div className="flex items-center justify-between p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-stone-100 rounded-lg text-[#2D2424]">
                  <Moon size={18} />
                </div>
                <span className="text-[#2D2424] font-medium">Dark Mode</span>
              </div>
              <button 
                onClick={() => setDarkMode(!darkMode)}
                className={`w-12 h-7 rounded-full transition-colors relative ${darkMode ? 'bg-[#2D2424]' : 'bg-gray-200'}`}
              >
                <div className={`w-5 h-5 bg-white rounded-full shadow-sm absolute top-1 transition-transform ${darkMode ? 'left-6' : 'left-1'}`} />
              </button>
            </div>
          </div>
        </section>
        
        <button 
          onClick={onLogout}
          className="w-full py-4 text-[#D97706] font-medium bg-white border border-[#F0EAE0] rounded-2xl hover:bg-red-50 hover:text-red-600 hover:border-red-100 transition-colors flex items-center justify-center gap-2"
        >
          <LogOut size={18} />
          Sign Out
        </button>
      </div>
    </motion.div>
  );
};
