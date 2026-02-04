import React, { useRef } from 'react';
import { motion } from 'motion/react';
import { Bell, Search, Star, MessageCircle, Clock, ChevronRight } from 'lucide-react';

const FEATURED_BOOKS = [
  {
    id: 1,
    title: "The Midnight Library",
    author: "Matt Haig",
    cover: "https://images.unsplash.com/photo-1763768861268-cb6b54173dbf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxib29rJTIwY292ZXIlMjBub3ZlbCUyMGFydGlzdGljfGVufDF8fHx8MTc3MDE0MjcxM3ww&ixlib=rb-4.1.0&q=80&w=1080",
    color: "bg-[#2D2424]"
  },
  {
    id: 2,
    title: "Project Hail Mary",
    author: "Andy Weir",
    cover: "https://images.unsplash.com/photo-1609887712021-42c4669c1ac7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxib29rJTIwY292ZXIlMjBhZXN0aGV0aWMlMjBtaW5pbWFsfGVufDF8fHx8MTc3MDE0MjcxMnww&ixlib=rb-4.1.0&q=80&w=1080",
    color: "bg-[#1E3A8A]"
  },
  {
    id: 3,
    title: "Tomorrow, and Tomorrow",
    author: "Gabrielle Zevin",
    cover: "https://images.unsplash.com/photo-1732714403349-05fc43b67042?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxib29rJTIwY292ZXIlMjBkZXNpZ24lMjBhYnN0cmFjdHxlbnwxfHx8fDE3NzAxNDI3MTh8MA&ixlib=rb-4.1.0&q=80&w=1080",
    color: "bg-[#BE185D]"
  }
];

const RECENT_BOOKS = [
  { id: 4, title: "Dune", author: "Frank Herbert", progress: 65, cover: "https://images.unsplash.com/photo-1541963463532-d68292c34b19?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" },
  { id: 5, title: "1984", author: "George Orwell", progress: 12, cover: "https://images.unsplash.com/photo-1532012197267-da84d127e765?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" },
];

export const HomeScreen = () => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen bg-[#F9F7F2] pb-32"
    >
      {/* Header */}
      <div className="px-6 pt-12 pb-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-[#E5E0D8] overflow-hidden border border-white shadow-sm">
            <img src="https://images.unsplash.com/photo-1750926013646-803e8c427afb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb3J0cmFpdCUyMHBlcnNvbiUyMHJlYWRpbmclMjBmcmllbmRseXxlbnwxfHx8fDE3NzAxNDI3MTJ8MA&ixlib=rb-4.1.0&q=80&w=1080" alt="Profile" className="w-full h-full object-cover" />
          </div>
          <div>
            <p className="text-xs font-bold text-[#9C9288] uppercase tracking-wider">Good Morning</p>
            <p className="text-lg font-serif text-[#2D2424]">Sarah J.</p>
          </div>
        </div>
        <div className="p-2 rounded-full bg-white shadow-sm border border-[#F0EAE0] text-[#2D2424]">
          <Bell size={20} strokeWidth={2} />
        </div>
      </div>

      {/* Featured Carousel */}
      <div className="mt-2">
        <div className="px-6 mb-4 flex items-center justify-between">
          <h3 className="text-xl font-serif text-[#2D2424]">For You</h3>
          <button className="text-[#D97706] text-sm font-medium">See All</button>
        </div>
        
        <div className="flex overflow-x-auto snap-x snap-mandatory px-6 gap-5 pb-8 no-scrollbar -mx-0">
          {FEATURED_BOOKS.map((book) => (
            <motion.div 
              key={book.id}
              whileTap={{ scale: 0.98 }}
              className="snap-center shrink-0 w-[280px] h-[400px] rounded-3xl relative overflow-hidden shadow-[0_12px_24px_rgba(0,0,0,0.08)] group"
            >
              <div className="absolute inset-0 bg-gray-200">
                <img src={book.cover} alt={book.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2D2424]/90 via-transparent to-transparent" />
              </div>
              
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <div className="inline-flex items-center gap-1 px-2 py-1 bg-white/20 backdrop-blur-md rounded-lg mb-3">
                  <Star size={12} className="fill-white text-white" />
                  <span className="text-xs font-medium">98% Match</span>
                </div>
                <h4 className="text-2xl font-serif leading-tight mb-1">{book.title}</h4>
                <p className="text-white/80 text-sm font-medium">{book.author}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Quick Access */}
      <div className="px-6 grid grid-cols-3 gap-3 mb-10">
        {[
          { icon: Star, label: "Wishlist", color: "bg-amber-100 text-amber-700" },
          { icon: MessageCircle, label: "Discuss", color: "bg-stone-200 text-stone-700" },
          { icon: Search, label: "Trending", color: "bg-stone-200 text-stone-700" },
        ].map((item, idx) => (
          <button key={idx} className="flex flex-col items-center justify-center bg-white border border-[#F0EAE0] p-4 rounded-2xl shadow-sm active:bg-stone-50 transition-colors">
            <div className={`w-10 h-10 rounded-full ${item.color} flex items-center justify-center mb-2`}>
              <item.icon size={20} />
            </div>
            <span className="text-xs font-semibold text-[#6B5D55]">{item.label}</span>
          </button>
        ))}
      </div>

      {/* Continue Reading */}
      <div className="px-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-serif text-[#2D2424]">Continue Reading</h3>
        </div>
        
        <div className="space-y-4">
          {RECENT_BOOKS.map((book) => (
            <div key={book.id} className="bg-white p-3 rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-[#F0EAE0] flex gap-4 items-center">
              <div className="w-16 h-24 rounded-lg bg-stone-200 overflow-hidden shrink-0 shadow-sm">
                <img src={book.cover} alt={book.title} className="w-full h-full object-cover" />
              </div>
              <div className="flex-1 pr-2">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-serif text-[#2D2424] text-lg leading-tight">{book.title}</h4>
                    <p className="text-sm text-[#9C9288]">{book.author}</p>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-[#F9F7F2] flex items-center justify-center text-[#D97706]">
                     <Clock size={16} />
                  </div>
                </div>
                
                <div className="mt-4">
                  <div className="flex justify-between text-xs font-medium text-[#6B5D55] mb-1.5">
                    <span>Progress</span>
                    <span>{book.progress}%</span>
                  </div>
                  <div className="h-2 w-full bg-[#F0EAE0] rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-[#D97706] rounded-full" 
                      style={{ width: `${book.progress}%` }} 
                    />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};
