import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, BookOpen, Clock, Flame } from 'lucide-react';

const READ_BOOKS = [
  { id: 1, title: "The Song of Achilles", author: "Madeline Miller", rating: 5, cover: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" },
  { id: 2, title: "Circe", author: "Madeline Miller", rating: 4, cover: "https://images.unsplash.com/photo-1621351183012-e2f997203805?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" },
  { id: 3, title: "Piranesi", author: "Susanna Clarke", rating: 5, cover: "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" },
];

export const TrackerScreen = () => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen bg-[#F9F7F2] pb-32"
    >
      <div className="px-6 pt-12 pb-6">
        <h2 className="text-3xl font-serif text-[#2D2424] mb-6">Reading Activity</h2>
        
        {/* Stats Cards */}
        <div className="grid grid-cols-2 gap-4 mb-8">
          <div className="bg-[#2D2424] text-[#F9F7F2] p-5 rounded-3xl shadow-lg relative overflow-hidden">
             <div className="absolute top-0 right-0 p-4 opacity-10">
               <Flame size={64} />
             </div>
             <div className="relative z-10">
               <div className="flex items-center gap-2 mb-2 text-[#D97706]">
                 <Flame size={20} className="fill-current" />
                 <span className="text-xs font-bold uppercase tracking-wider">Streak</span>
               </div>
               <p className="text-4xl font-serif">12</p>
               <p className="text-xs text-white/60 mt-1">Days in a row</p>
             </div>
          </div>

          <div className="bg-white p-5 rounded-3xl border border-[#F0EAE0] shadow-sm">
             <div className="flex items-center gap-2 mb-2 text-[#6B5D55]">
               <BookOpen size={20} />
               <span className="text-xs font-bold uppercase tracking-wider">Year Total</span>
             </div>
             <p className="text-4xl font-serif text-[#2D2424]">24</p>
             <p className="text-xs text-[#9C9288] mt-1">Books finished</p>
          </div>
        </div>

        {/* Current Status */}
        <div className="bg-white p-6 rounded-3xl border border-[#F0EAE0] shadow-sm mb-8">
           <h3 className="font-serif text-lg text-[#2D2424] mb-4">Current Goal</h3>
           
           <div className="flex items-center gap-6">
             <div className="relative w-24 h-24 flex items-center justify-center">
               <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                 <circle cx="50" cy="50" r="45" fill="none" stroke="#F0EAE0" strokeWidth="8" />
                 <circle 
                   cx="50" cy="50" r="45" fill="none" stroke="#D97706" strokeWidth="8" 
                   strokeDasharray="283" strokeDashoffset="100" strokeLinecap="round"
                 />
               </svg>
               <div className="absolute text-center">
                 <span className="block text-xl font-bold text-[#2D2424]">65%</span>
               </div>
             </div>
             <div className="flex-1">
               <p className="font-medium text-[#2D2424] mb-1">Yearly Challenge</p>
               <p className="text-sm text-[#6B5D55] mb-3">24 of 40 books read</p>
               <button className="text-xs font-bold text-[#D97706] uppercase tracking-wider border border-[#D97706] px-4 py-2 rounded-full hover:bg-[#D97706] hover:text-white transition-colors">
                 Edit Goal
               </button>
             </div>
           </div>
        </div>

        {/* Wishlist / To Read */}
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-serif text-[#2D2424]">Wishlist</h3>
          <span className="text-sm text-[#9C9288]">8 books</span>
        </div>

        <div className="space-y-4">
          {READ_BOOKS.map((book) => (
             <div key={book.id} className="flex gap-4 p-4 bg-white rounded-2xl border border-[#F0EAE0] shadow-sm">
                <div className="w-20 h-28 bg-stone-200 rounded-lg overflow-hidden shrink-0 shadow-sm">
                  <img src={book.cover} alt={book.title} className="w-full h-full object-cover" />
                </div>
                <div className="flex flex-col justify-center flex-1">
                   <h4 className="font-serif text-lg text-[#2D2424] leading-tight mb-1">{book.title}</h4>
                   <p className="text-sm text-[#9C9288] mb-3">{book.author}</p>
                   
                   <div className="flex items-center gap-2">
                     <button className="flex-1 py-2 bg-[#2D2424] text-white text-xs font-medium rounded-lg">Start Reading</button>
                     <button className="p-2 border border-[#F0EAE0] rounded-lg text-[#D97706]">
                       <CheckCircle2 size={16} />
                     </button>
                   </div>
                </div>
             </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};
