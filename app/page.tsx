"use client";
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { useRef, useState } from 'react';
import Link from 'next/link';
import Navbar from './components/Navbar';
import BuildBox from './components/BuildBox';
import CustomCursor from './components/CustomCursor';

// Tricous Aesthetic Categories
const CATEGORIES = ["All", "Signature Pink", "Luxury Blends", "Gifting", "New Arrivals"];

// POINT 2: Actual Inventory Data for the Demo
const PRODUCTS = [
  { 
    id: "tricous-premium-badam", 
    title: "Premium California Badam", 
    category: "Signature Pink", 
    desc: "Hand-picked, Vacuum Packed", 
    img: "https://images.unsplash.com/photo-1508029050422-daafd7c6933f?q=80&w=2000",
    price: 499 
  },
  { 
    id: "tricous-chocolate-bar", 
    title: "Dark Chocolate Silk Bar", 
    category: "New Arrivals", 
    desc: "Single Origin, 70% Cacao", 
    img: "https://images.unsplash.com/photo-1614088685112-0a760b71a3c8?q=80&w=2000",
    price: 199 
  },
  { 
    id: "tricous-hamper", 
    title: "The Tricous Hamper", 
    category: "Gifting", 
    desc: "A curated selection of nuts and chocolates", 
    img: "https://images.unsplash.com/photo-1549007994-cb92caebd54b?q=80&w=1000",
    price: 1250 
  }
];

export default function Home() {
  const containerRef = useRef(null);
  const [activeFilter, setActiveFilter] = useState("All");

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });
  const textY = useTransform(scrollYProgress, [0, 0.2], ["0%", "100%"]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.2], [1, 0.9]);

  const filteredProducts = activeFilter === "All" 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === activeFilter);

  return (
    <main ref={containerRef} className="relative min-h-screen bg-cream selection:bg-accent-pink selection:text-white overflow-x-hidden">
      <CustomCursor />
      
      {/* Mobile-Friendly Progress Bar */}
      <motion.div className="fixed top-0 left-0 right-0 h-[2px] bg-accent-pink z-[101] origin-left" style={{ scaleX }} />
      
      <Navbar />
      
      {/* 1. HERO SECTION (Responsive Font Sizes) */}
      <section className="relative h-screen flex flex-col items-center justify-center overflow-hidden bg-cream">
        <motion.div 
          style={{ y: textY, opacity: heroOpacity }}
          className="absolute inset-0 flex items-center justify-center opacity-[0.04] pointer-events-none"
        >
          <h2 className="text-[28vw] font-serif font-bold text-tricous-dark tracking-tighter uppercase select-none">TRICOUS</h2>
        </motion.div>

        <motion.div style={{ scale: heroScale, opacity: heroOpacity }} className="relative z-10 text-center flex flex-col items-center pt-20 px-6">
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-accent-pink uppercase text-[10px] md:text-xs font-bold mb-8 tracking-[0.5em]"
          >
            Handcrafted Pink Luxury
          </motion.p>
          
          <motion.h1 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 1 }}
            className="text-5xl md:text-[11rem] font-serif text-tricous-dark mb-12 leading-[1.1] md:leading-[0.8] tracking-tighter"
          >
            Blush <br className="hidden md:block" /> <span className="italic font-normal">Alchemy</span>
          </motion.h1>

          <Link href="/shop">
            <motion.div 
              whileHover={{ scale: 1.02 }}
              className="group relative h-[380px] md:h-[480px] w-64 md:w-80 bg-tricous-pink rounded-t-full shadow-2xl overflow-hidden cursor-pointer"
            >
              <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1559181567-c3190ca9959b?q=80&w=2000')] bg-cover bg-center opacity-30 grayscale group-hover:grayscale-0 group-hover:opacity-60 transition-all duration-1000"></div>
              <div className="absolute inset-0 flex flex-col items-center justify-end pb-12">
                <span className="text-tricous-dark font-serif italic text-lg md:text-xl border-b border-accent-pink/40 pb-1">Enter Tricous</span>
              </div>
            </motion.div>
          </Link>
        </motion.div>
      </section>

      {/* 2. STORYTELLING SECTION (Luluva's Quality) */}
      <section className="py-24 md:py-40 px-6 bg-white relative z-20 border-y border-tricous-pink/20">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 md:gap-24 items-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="relative aspect-[4/5] overflow-hidden rounded-sm shadow-xl"
          >
            <img src="https://images.unsplash.com/photo-1508029050422-daafd7c6933f?q=80&w=1000" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000" alt="Quality Selection" />
          </motion.div>
          
          <div className="flex flex-col gap-8 md:gap-10">
            <span className="text-accent-pink uppercase tracking-widest text-[10px] font-bold">The Artistry</span>
            <h2 className="text-4xl md:text-8xl font-serif text-tricous-dark leading-tight tracking-tighter">Premium Grade. <br /> Pink Soul.</h2>
            <p className="text-tricous-dark/60 font-serif text-xl md:text-2xl leading-relaxed italic max-w-lg">
              "At Tricous, we believe luxury starts with the source. From premium nuts to artisanal chocolates, every piece is curated by Luluva for the refined palate."
            </p>
          </div>
        </div>
      </section>

      {/* 3. SHOP SECTION (Responsive Grid) */}
      <section className="py-24 px-6 bg-cream">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col items-center mb-16 md:mb-24 text-center">
            <h3 className="text-4xl md:text-7xl font-serif text-tricous-dark mb-10 md:mb-16 tracking-tight">The Edit</h3>
            <div className="flex flex-wrap gap-4 md:gap-8 justify-center border-b border-tricous-pink/30 pb-8 w-full max-w-3xl">
              {CATEGORIES.map((cat) => (
                <button 
                  key={cat}
                  onClick={() => setActiveFilter(cat)}
                  className={`text-[9px] md:text-[10px] uppercase tracking-[0.3em] font-bold transition-all duration-500 ${
                    activeFilter === cat ? 'text-accent-pink' : 'text-tricous-dark/30 hover:text-tricous-dark'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-20">
            {filteredProducts.map((product) => (
              <Link key={product.id} href={`/product/${product.id}`}>
                <motion.div layout className="group cursor-none">
                  <div className="relative aspect-[3/4] overflow-hidden bg-white mb-8 shadow-md group-hover:shadow-2xl transition-all duration-700">
                    <img src={product.img} alt={product.title} className="object-cover w-full h-full grayscale group-hover:grayscale-0 transition-all duration-[1.5s] group-hover:scale-110" />
                    <div className="absolute top-4 right-4 bg-white/95 px-3 py-1 rounded-full text-[10px] font-bold text-accent-pink shadow-sm">
                      ₹{product.price}
                    </div>
                  </div>
                  <h4 className="font-serif text-2xl md:text-3xl text-tricous-dark mb-3 tracking-tight">{product.title}</h4>
                  <p className="text-tricous-dark/40 text-[10px] uppercase tracking-[0.3em] font-bold">{product.desc}</p>
                </motion.div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <BuildBox />

      <footer className="py-24 md:py-32 bg-tricous-dark text-cream text-center px-6">
        <h2 className="text-3xl md:text-4xl font-serif mb-6 tracking-wider uppercase">TRICOUS</h2>
        <p className="text-cream/40 text-[10px] tracking-[0.5em] uppercase mb-10">Handcrafted in Pink • Est. 2026</p>
        <div className="flex flex-wrap justify-center gap-8 md:gap-12 text-[9px] uppercase tracking-widest font-bold text-accent-pink/80">
          <a href="#" className="hover:text-white transition-colors">Instagram</a>
          <a href="#" className="hover:text-white transition-colors">Process</a>
          <a href="#" className="hover:text-white transition-colors">Contact</a>
        </div>
      </footer>
    </main>
  );
}