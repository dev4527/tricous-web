"use client";
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Search, Menu, X } from 'lucide-react';
import Link from 'next/link';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-[100] px-6 py-6 md:py-8 flex justify-between items-center bg-cream/80 backdrop-blur-md border-b border-tricous-pink/10">
      
      {/* Left: Mobile Menu Toggle & Search */}
      <div className="flex gap-4 md:gap-8 items-center text-tricous-dark">
        <button 
          onClick={() => setIsOpen(!isOpen)} 
          className="md:hidden p-1 hover:text-accent-pink transition-colors"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
        
        {/* Desktop Menu Icon */}
        <div className="hidden md:block">
          <Menu size={22} className="cursor-pointer hover:text-accent-pink transition-colors" />
        </div>
        
        <Search size={22} className="cursor-pointer hover:text-accent-pink transition-colors" />
      </div>

      {/* Center: Branding (Responsive Logo) */}
      <div className="absolute left-1/2 -translate-x-1/2">
        <Link href="/">
          <h1 className="text-xl md:text-2xl font-serif font-bold tracking-[0.3em] md:tracking-[0.4em] uppercase text-tricous-dark cursor-pointer">
            TRICOUS
          </h1>
        </Link>
      </div>

      {/* Right: Account & Cart */}
      <div className="flex gap-4 md:gap-8 items-center text-tricous-dark">
        <span className="hidden md:block text-[10px] uppercase tracking-widest font-bold cursor-pointer hover:text-accent-pink transition-all">
          Account
        </span>
        <div className="relative cursor-pointer group">
          <ShoppingBag size={22} className="group-hover:text-accent-pink transition-colors" />
          <span className="absolute -top-2 -right-2 bg-accent-pink text-white text-[9px] rounded-full h-4 w-4 flex items-center justify-center font-bold shadow-sm">
            0
          </span>
        </div>
      </div>

      {/* Mobile Sidebar Overlay (Smooth Slide) */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Background Blur Overlay */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-tricous-dark/20 backdrop-blur-sm z-[90] md:hidden"
            />
            
            {/* Menu Content */}
            <motion.div 
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed inset-y-0 left-0 w-[80%] bg-cream z-[100] p-10 flex flex-col gap-10 md:hidden shadow-2xl"
            >
              <div className="mb-10 text-tricous-dark font-serif text-2xl border-b border-tricous-pink/20 pb-4 uppercase tracking-widest">
                Menu
              </div>
              <div className="flex flex-col gap-8">
                {['Shop', 'Our Story', 'Process', 'Contact'].map((item) => (
                  <Link 
                    key={item} 
                    href={`/${item.toLowerCase().replace(' ', '-')}`}
                    onClick={() => setIsOpen(false)}
                    className="text-3xl font-serif text-tricous-dark hover:text-accent-pink transition-colors tracking-tight"
                  >
                    {item}
                  </Link>
                ))}
              </div>
              
              <div className="mt-auto border-t border-tricous-pink/20 pt-8">
                <p className="text-[10px] uppercase tracking-[0.3em] text-tricous-dark/40 font-bold mb-4">Follow Us</p>
                <div className="flex gap-6 text-xs font-bold text-accent-pink">
                  <span>Instagram</span>
                  <span>Facebook</span>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </nav>
  );
}