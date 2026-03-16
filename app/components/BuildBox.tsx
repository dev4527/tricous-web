"use client";
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Trash2, ShoppingBag } from 'lucide-react';

// POINT 2: Tricous ke asli products for the custom box
const TRICOUS_ITEMS = [
  { id: 1, name: "Premium Badam (250g)", color: "bg-[#FFD1DC]", price: 499 },
  { id: 2, name: "Special Mirchi (500g)", color: "bg-[#F48FB1]", price: 199 },
  { id: 3, name: "Roasted Cashews", color: "bg-[#FFC0CB]", price: 350 },
  { id: 4, name: "Luxury Nut Mix", color: "bg-[#A52A2A]", price: 599 },
];

export default function BuildBox() {
  const [selected, setSelected] = useState<any[]>([]);
  const boxLimit = 6;
  
  // Owner details for direct ordering
  const ownerNumber = "919096234342"; 
  const ownerName = "Luluva";

  const addToBox = (item: any) => {
    if (selected.length < boxLimit) {
      setSelected([...selected, { ...item, instanceId: Math.random() }]);
    }
  };

  const removeFromBox = (instanceId: number) => {
    setSelected(selected.filter(item => item.instanceId !== instanceId));
  };

  const handleWhatsAppCheckout = () => {
    if (selected.length === 0) return;

    // Items list formatting for WhatsApp
    const itemsList = selected.map((item, index) => `${index + 1}. ${item.name}`).join('%0A');
    const totalPrice = selected.reduce((acc, curr) => acc + curr.price, 0);

    // Formatted message to impress Luluva
    const message = `Hi ${ownerName}! 🌸%0AI just visited the *Tricous* digital store and built a custom selection.%0A%0A*Selected Items:*%0A${itemsList}%0A%0A*Total Amount:* ₹${totalPrice}%0A%0AIs this available for delivery?`;

    const whatsappUrl = `https://wa.me/${ownerNumber}?text=${message}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <section className="py-24 bg-[#FFF5F7] min-h-screen px-6 border-t border-tricous-pink/20">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16">
        
        {/* Selection Area */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <h3 className="text-accent-pink uppercase tracking-widest text-[10px] font-bold mb-4">The Custom Experience</h3>
          <h2 className="text-5xl font-serif text-tricous-dark mb-8 font-bold leading-tight">Curate Your <br /> Signature Box</h2>
          <p className="text-tricous-dark/60 mb-10 italic font-serif text-lg">Select up to {boxLimit} handcrafted treasures for your personalized Tricous edit.</p>
          
          <div className="grid grid-cols-2 gap-4">
            {TRICOUS_ITEMS.map((item) => (
              <div 
                key={item.id}
                onClick={() => addToBox(item)}
                className="group p-6 border border-tricous-pink/20 rounded-2xl hover:border-accent-pink cursor-pointer transition-all bg-white shadow-sm hover:shadow-xl"
              >
                <div className={`w-12 h-12 ${item.color} rounded-lg mb-4 shadow-inner group-hover:rotate-12 transition-transform`}></div>
                <h4 className="font-serif text-xl text-tricous-dark">{item.name}</h4>
                <div className="flex justify-between items-center mt-3">
                  <span className="text-sm text-accent-pink font-bold">₹{item.price}</span>
                  <div className="bg-accent-pink/10 p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                    <Plus size={14} className="text-accent-pink" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Box Preview & Checkout */}
        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="bg-white p-10 rounded-[2.5rem] shadow-2xl border border-tricous-pink/10 flex flex-col items-center sticky top-32 h-fit"
        >
          <div className="w-full flex justify-between mb-10 border-b border-tricous-pink/10 pb-6">
            <span className="font-serif text-2xl text-tricous-dark">Your Edit ({selected.length}/{boxLimit})</span>
            <span className="text-accent-pink font-bold text-xl">₹{selected.reduce((acc, curr) => acc + curr.price, 0)}</span>
          </div>

          {/* Grid inside the luxury box */}
          <div className="grid grid-cols-3 gap-5 w-full aspect-square max-w-[380px] bg-[#FFF5F7] p-8 rounded-3xl border-4 border-double border-tricous-pink/30 relative overflow-hidden">
             {/* Subtle watermark background */}
             <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] pointer-events-none">
                <span className="text-8xl font-serif font-bold text-tricous-dark -rotate-45">T</span>
             </div>

            <AnimatePresence>
              {selected.map((item) => (
                <motion.div
                  key={item.instanceId}
                  initial={{ scale: 0, rotate: -15 }}
                  animate={{ scale: 1, rotate: 0 }}
                  exit={{ scale: 0, opacity: 0 }}
                  className={`relative group aspect-square ${item.color} rounded-xl shadow-lg flex items-center justify-center cursor-pointer`}
                  onClick={() => removeFromBox(item.instanceId)}
                >
                  <Trash2 size={16} className="text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                </motion.div>
              ))}
            </AnimatePresence>
            
            {Array.from({ length: boxLimit - selected.length }).map((_, i) => (
              <div key={i} className="aspect-square border-2 border-dashed border-tricous-pink/20 rounded-xl flex items-center justify-center bg-white/50">
                <span className="text-[8px] text-tricous-dark/20 uppercase tracking-tighter">Empty Slot</span>
              </div>
            ))}
          </div>

          <button 
            onClick={handleWhatsAppCheckout}
            disabled={selected.length === 0}
            className={`mt-12 w-full py-5 rounded-full uppercase tracking-[0.2em] text-xs font-bold transition-all flex items-center justify-center gap-3 shadow-xl
              ${selected.length > 0 
                ? 'bg-tricous-dark text-white hover:bg-accent-pink scale-100 hover:scale-[1.02] active:scale-95' 
                : 'bg-gray-100 text-gray-400 cursor-not-allowed'}`}
          >
            <ShoppingBag size={16} />
            {selected.length === 0 ? 'Start Building Your Box' : `Send Edit to ${ownerName}`}
          </button>
          
          <p className="mt-6 text-[9px] text-tricous-dark/40 uppercase tracking-widest">Secure order via WhatsApp</p>
        </motion.div>
      </div>
    </section>
  );
}