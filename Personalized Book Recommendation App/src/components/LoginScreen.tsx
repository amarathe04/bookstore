import React from 'react';
import { motion } from 'motion/react';
import { Mail, Lock, ArrowRight } from 'lucide-react';

export const LoginScreen = ({ onLogin }: { onLogin: () => void }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="min-h-screen flex flex-col justify-center px-6 pb-12 pt-0 bg-[#F9F7F2]"
    >
      <div className="w-full max-w-sm mx-auto">
        {/* Header */}
        <div className="mb-10 text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl font-serif text-[#2D2424] mb-3"
          >
            Welcome Back
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-[#6B5D55] text-lg"
          >
            Readers
          </motion.p>
        </div>

        {/* Card Form */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] p-8 border border-[#F0EAE0]"
        >
          <div className="space-y-5">
            <div className="space-y-2">
              <label className="text-xs font-semibold uppercase tracking-wider text-[#9C9288] ml-1">Email</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9C9288]" size={20} />
                <input 
                  type="email" 
                  placeholder="hello@example.com" 
                  className="w-full bg-[#F9F7F2] text-[#2D2424] rounded-2xl py-4 pl-12 pr-4 outline-none focus:ring-2 focus:ring-[#D97706]/20 transition-all border border-transparent focus:border-[#D97706]/30 placeholder-[#C4BCB5]"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-semibold uppercase tracking-wider text-[#9C9288] ml-1">Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9C9288]" size={20} />
                <input 
                  type="password" 
                  placeholder="••••••••" 
                  className="w-full bg-[#F9F7F2] text-[#2D2424] rounded-2xl py-4 pl-12 pr-4 outline-none focus:ring-2 focus:ring-[#D97706]/20 transition-all border border-transparent focus:border-[#D97706]/30 placeholder-[#C4BCB5]"
                />
              </div>
            </div>

            <div className="flex justify-end">
              <button className="text-sm text-[#D97706] font-medium hover:text-[#B45309] transition-colors">
                Forgot Password?
              </button>
            </div>

            <button 
              onClick={onLogin}
              className="w-full bg-[#2D2424] text-[#F9F7F2] py-4 rounded-2xl font-medium text-lg shadow-lg shadow-[#2D2424]/10 hover:shadow-xl hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 group"
            >
              Sign In
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          <div className="mt-8 flex items-center gap-4">
            <div className="h-px bg-[#F0EAE0] flex-1" />
            <span className="text-[#9C9288] text-xs font-medium">OR CONTINUE WITH</span>
            <div className="h-px bg-[#F0EAE0] flex-1" />
          </div>

          <div className="mt-8 grid grid-cols-2 gap-4">
            <button className="flex items-center justify-center py-3 border border-[#F0EAE0] rounded-xl hover:bg-[#F9F7F2] transition-colors">
               <span className="font-medium text-[#2D2424]">Google</span>
            </button>
            <button className="flex items-center justify-center py-3 border border-[#F0EAE0] rounded-xl hover:bg-[#F9F7F2] transition-colors">
               <span className="font-medium text-[#2D2424]">Apple</span>
            </button>
          </div>
        </motion.div>

        <div className="mt-8 text-center">
          <p className="text-[#6B5D55]">
            Don't have an account?{' '}
            <button className="text-[#D97706] font-semibold hover:underline">Sign up</button>
          </p>
        </div>
      </div>
    </motion.div>
  );
};
