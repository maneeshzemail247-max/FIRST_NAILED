"use client";

import Link from "next/link";
import { Sparkles, Calendar, Star, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="flex flex-col items-center bg-background min-h-screen">
      
      {/* Hero Section */}
      <section className="relative w-full h-[90vh] flex items-center justify-center px-6 overflow-hidden">
        <div className="absolute inset-0 hero-gradient opacity-60" />
        
        <div className="max-w-7xl mx-auto flex flex-col items-center text-center relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
            className="mb-8 p-1 px-4 bg-brand-pink-soft border border-gold/20 rounded-full inline-flex items-center gap-2 text-gold font-bold text-xs uppercase tracking-[0.3em]"
          >
            <Sparkles size={14} /> The Art of Beauty
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="text-6xl md:text-8xl lg:text-9xl font-serif font-black mb-10 leading-[0.9] tracking-tighter text-foreground"
          >
            Reinvent Your <br />
            <span className="text-gold italic">Aura.</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="max-w-xl text-lg md:text-xl text-muted mb-12 font-medium"
          >
            Experience a symphony of traditional care and modern luxury at Guntur's finest boutique beauty parlor.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-6"
          >
            <Link 
              href="/services" 
              className="bg-gold text-white px-10 py-5 rounded-[2rem] font-bold text-lg shadow-2xl transition-all flex items-center gap-3 hover:bg-foreground"
            >
              Book Service <Calendar size={20} />
            </Link>
            <Link 
              href="/shop" 
              className="px-10 py-5 rounded-[2rem] border-2 border-gold/20 font-bold text-lg hover:border-gold transition-all text-foreground"
            >
              Explore Products
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Boutique Overview */}
      <section className="w-full py-20 px-6 text-center">
         <motion.div 
           initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
           className="max-w-5xl mx-auto border border-gold/10 p-16 rounded-[4rem] bg-brand-pink-soft/30"
         >
           <h2 className="text-4xl md:text-6xl font-serif font-bold mb-8 text-foreground">Premium <span className="text-gold">Organic products.</span></h2>
           <p className="text-lg text-muted mb-12 max-w-2xl mx-auto font-medium">Shop our exclusive range of beauty essentials, from Joovees to Aromacare.</p>
           <Link href="/shop" className="inline-block bg-foreground text-background px-10 py-4 rounded-full font-bold hover:bg-gold transition-colors">
              Visit Boutique
           </Link>
         </motion.div>
      </section>
    </div>
  );
}
