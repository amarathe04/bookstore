import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BookOpen, Home, Search, Bookmark, User } from 'lucide-react';
import { LoginScreen } from './components/LoginScreen';
import { HomeScreen } from './components/HomeScreen';
import { SearchScreen } from './components/SearchScreen';
import { TrackerScreen } from './components/TrackerScreen';
import { ProfileScreen } from './components/ProfileScreen';

// Navigation Types
export type Screen = 'splash' | 'login' | 'home' | 'search' | 'tracker' | 'profile';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('splash');
  const [showNav, setShowNav] = useState(false);

  // Simulate splash screen delay
  useEffect(() => {
    if (currentScreen === 'splash') {
      const timer = setTimeout(() => {
        setCurrentScreen('login');
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [currentScreen]);

  // Update navigation visibility
  useEffect(() => {
    if (['home', 'search', 'tracker', 'profile'].includes(currentScreen)) {
      setShowNav(true);
    } else {
      setShowNav(false);
    }
  }, [currentScreen]);

  return (
    <div className="min-h-screen bg-[#F9F7F2] text-[#2D2424] font-sans antialiased overflow-x-hidden selection:bg-[#D97706] selection:text-white">
      <style>{`
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
      <AnimatePresence mode="wait">
        {currentScreen === 'splash' && (
          <SplashScreen key="splash" onComplete={() => setCurrentScreen('login')} />
        )}
        {currentScreen === 'login' && (
          <LoginScreen key="login" onLogin={() => setCurrentScreen('home')} />
        )}
        {currentScreen === 'home' && (
          <HomeScreen key="home" />
        )}
        {currentScreen === 'search' && (
          <SearchScreen key="search" />
        )}
        {currentScreen === 'tracker' && (
          <TrackerScreen key="tracker" />
        )}
        {currentScreen === 'profile' && (
          <ProfileScreen key="profile" onLogout={() => setCurrentScreen('login')} />
        )}
      </AnimatePresence>

      {/* Bottom Navigation Bar */}
      {showNav && (
        <NavigationBar currentScreen={currentScreen} onNavigate={setCurrentScreen} />
      )}
    </div>
  );
}

// Minimal Splash Screen Component
const SplashScreen = ({ onComplete }: { onComplete: () => void }) => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#F9F7F2]"
      onClick={onComplete} // Allow skipping
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="flex flex-col items-center"
      >
        <div className="relative">
          <div className="absolute inset-0 bg-[#D97706] blur-2xl opacity-20 rounded-full animate-pulse" />
          <BookOpen size={64} className="text-[#2D2424] relative z-10" strokeWidth={1.5} />
        </div>
        <motion.h1 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-6 text-3xl font-serif font-medium tracking-tight text-[#2D2424]"
        >
          Lumina
        </motion.h1>
        <motion.p 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-3 text-[#6B5D55] text-sm tracking-wide"
        >
          Your Next Favorite Book Awaits
        </motion.p>
      </motion.div>
    </motion.div>
  );
};

// Navigation Bar Component
const NavigationBar = ({ currentScreen, onNavigate }: { currentScreen: Screen, onNavigate: (s: Screen) => void }) => {
  const tabs = [
    { id: 'home', icon: Home, label: 'Home' },
    { id: 'search', icon: Search, label: 'Discover' },
    { id: 'tracker', icon: Bookmark, label: 'Library' },
    { id: 'profile', icon: User, label: 'Profile' },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-white/90 backdrop-blur-md border-t border-[#E5E0D8] pb-6 pt-2 px-6">
      <div className="flex items-center justify-between max-w-md mx-auto">
        {tabs.map((tab) => {
          const isActive = currentScreen === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => onNavigate(tab.id as Screen)}
              className="flex flex-col items-center justify-center py-2 px-2 w-16"
            >
              <div className={`transition-all duration-300 ${isActive ? 'text-[#D97706] -translate-y-1' : 'text-[#9C9288]'}`}>
                <tab.icon size={24} strokeWidth={isActive ? 2.5 : 2} />
              </div>
              <span className={`text-[10px] mt-1 font-medium transition-colors duration-300 ${isActive ? 'text-[#D97706]' : 'text-transparent'}`}>
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
