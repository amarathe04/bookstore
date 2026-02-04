import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Search, SlidersHorizontal, ArrowUpRight, ChevronRight } from 'lucide-react';

const CATEGORIES = ["Fiction", "Mystery", "Sci-Fi", "Bio", "History", "Design"];

const BOOKS = [
  { id: 1, title: "The Great Gatsby", author: "F. Scott Fitzgerald", rating: 4.8, cover: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" },
  { id: 2, title: "To Kill a Mockingbird", author: "Harper Lee", rating: 4.9, cover: "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" },
  { id: 3, title: "Dune", author: "Frank Herbert", rating: 4.7, cover: "https://images.unsplash.com/photo-1541963463532-d68292c34b19?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" },
  { id: 4, title: "1984", author: "George Orwell", rating: 4.8, cover: "https://images.unsplash.com/photo-1532012197267-da84d127e765?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" },
  { id: 5, title: "The Hobbit", author: "J.R.R. Tolkien", rating: 4.9, cover: "https://images.unsplash.com/photo-1621351183012-e2f997203805?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" },
  { id: 6, title: "Fahrenheit 451", author: "Ray Bradbury", rating: 4.6, cover: "https://images.unsplash.com/photo-1512045482940-2342e9437d28?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" },
];

export const SearchScreen = () => {
  const [activeFilter, setActiveFilter] = useState("Fiction");

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen bg-[#F9F7F2] pb-32"
    >
      {/* Header & Search */}
      <div className="sticky top-0 z-30 bg-[#F9F7F2]/90 backdrop-blur-md pt-12 pb-4 px-6 border-b border-[#F0EAE0]">
        <h2 className="text-3xl font-serif text-[#2D2424] mb-4">Discover</h2>
        
        <div className="flex gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9C9288]" size={20} />
            <input 
              type="text" 
              placeholder="Title, author, or ISBN" 
              className="w-full bg-white text-[#2D2424] rounded-xl py-3 pl-12 pr-4 outline-none border border-[#F0EAE0] focus:border-[#D97706]/50 shadow-sm"
            />
          </div>
          <button className="bg-white border border-[#F0EAE0] w-12 rounded-xl flex items-center justify-center text-[#2D2424] shadow-sm active:bg-stone-50">
            <SlidersHorizontal size={20} />
          </button>
        </div>

        {/* Filters */}
        <div className="flex gap-2 mt-4 overflow-x-auto no-scrollbar pb-1">
          {CATEGORIES.map((cat) => (
            <button 
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-5 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors border ${
                activeFilter === cat 
                  ? 'bg-[#2D2424] text-white border-[#2D2424]' 
                  : 'bg-white text-[#6B5D55] border-[#F0EAE0]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="px-6 py-6">
        {/* Trending Section */}
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-[#2D2424]">Trending Now</h3>
          <ArrowUpRight size={20} className="text-[#D97706]" />
        </div>

        <div className="grid grid-cols-2 gap-x-4 gap-y-8">
          {BOOKS.map((book) => (
            <motion.div 
              key={book.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="group"
            >
              <div className="aspect-[2/3] rounded-2xl bg-stone-200 overflow-hidden shadow-md mb-3 relative">
                <img src={book.cover} alt={book.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-lg text-xs font-bold text-[#2D2424] shadow-sm">
                  {book.rating}
                </div>
              </div>
              <h4 className="font-serif text-[#2D2424] leading-snug line-clamp-1">{book.title}</h4>
              <p className="text-sm text-[#9C9288] line-clamp-1">{book.author}</p>
            </motion.div>
          ))}
        </div>

        {/* Community Picks */}
        <div className="mt-10">
          <h3 className="text-lg font-bold text-[#2D2424] mb-4">Community Picks</h3>
          <div className="bg-white p-5 rounded-3xl border border-[#F0EAE0] shadow-sm space-y-4">
             {[1, 2, 3].map((i) => (
               <div key={i} className="flex gap-4 items-center border-b border-[#F0EAE0] last:border-0 pb-4 last:pb-0">
                 <div className="w-12 h-12 rounded-full bg-stone-100 flex items-center justify-center font-serif text-xl font-bold text-[#D97706]">
                   {i}
                 </div>
                 <div className="flex-1">
                   <h4 className="font-medium text-[#2D2424]">Best of Sci-Fi 2024</h4>
                   <p className="text-xs text-[#9C9288]">Curated by The Readers Club</p>
                 </div>
                 <ChevronRight size={20} className="text-[#C4BCB5]" />
               </div>
             ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};
