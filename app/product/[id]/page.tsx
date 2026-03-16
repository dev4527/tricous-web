"use client";
import Navbar from '../../components/Navbar';
import { motion } from 'framer-motion';

export default function ProductDetail({ params }: { params: { id: string } }) {
  return (
    <main className="bg-cream min-h-screen selection:bg-gold selection:text-white">
      <Navbar />
      <div className="max-w-7xl mx-auto pt-40 px-6 grid md:grid-cols-2 gap-20 pb-20">
        
        {/* Left Side: Product Image with Floating Effect */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="bg-white p-12 shadow-[0_50px_100px_rgba(0,0,0,0.05)] rounded-sm flex items-center justify-center"
        >
          <img src="https://images.unsplash.com/photo-1548907040-4baa42d10919" alt="Premium Bar" className="w-full max-w-md h-auto hover:rotate-3 transition-transform duration-700" />
        </motion.div>

        {/* Right Side: Deep Storytelling */}
        <div className="flex flex-col justify-center">
          <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-gold uppercase tracking-[0.5em] text-[10px] font-bold mb-6">
            The Single Origin Edit
          </motion.span>
          <h1 className="text-6xl md:text-8xl font-serif text-cocoa-dark mb-8 tracking-tight capitalize">
            {params.id.replace('-', ' ')}
          </h1>
          
          {/* Manam's Tasting Grid */}
          <div className="grid grid-cols-2 gap-12 py-12 border-y border-cocoa-dark/10 my-10">
            <div>
              <p className="text-[10px] uppercase tracking-[0.3em] text-cocoa-dark/40 mb-3 font-bold">Flavor Notes</p>
              <p className="font-serif italic text-2xl text-cocoa-dark">Berry, Zesty, Earthy</p>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.3em] text-cocoa-dark/40 mb-3 font-bold">Cocoa Percentage</p>
              <p className="font-serif italic text-2xl text-cocoa-dark">72% Dark</p>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.3em] text-cocoa-dark/40 mb-3 font-bold">Origin</p>
              <p className="font-serif italic text-2xl text-cocoa-dark">Idukki, Kerala</p>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.3em] text-cocoa-dark/40 mb-3 font-bold">Roast Profile</p>
              <p className="font-serif italic text-2xl text-cocoa-dark">Medium-Light</p>
            </div>
          </div>

          <p className="text-cocoa-dark/70 font-serif text-xl leading-relaxed mb-12 italic">
            "Sourced during the peak monsoon, this bar captures the essence of the wet earth and wild berries of the Western Ghats."
          </p>

          <button className="w-full bg-cocoa-dark text-white py-6 uppercase tracking-[0.4em] text-xs font-bold hover:bg-gold transition-all duration-700 shadow-xl">
            Add to Selection — ₹450
          </button>
        </div>
      </div>
    </main>
  );
}