"use client";

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ShoppingBag, User, Sparkles, Sun, Moon } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useTheme } from '../context/ThemeContext';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { cart, isMounted } = useCart();
  const { theme, toggleTheme } = useTheme();

  const cartItemsCount = cart.reduce((total, item) => total + item.quantity, 0);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/services", label: "Services" },
    { href: "/shop", label: "Shop" },
    { href: "/contact", label: "Contact" },
    { href: "/admin", label: "Admin" },
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${scrolled ? 'bg-background/80 backdrop-blur-xl border-b border-muted/10 py-3 shadow-lg' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex justify-between items-center">
          
          <Link href="/" className="group flex items-center gap-2">
            <div className="w-10 h-10 bg-gold rounded-full flex items-center justify-center text-white shadow-lg group-hover:rotate-12 transition-transform">
              <Sparkles size={20} />
            </div>
            <span className="text-xl md:text-2xl font-serif font-black tracking-tight text-foreground">
              Sri Beauty <span className="text-gold">Parlor</span>
            </span>
          </Link>
          
          <div className="hidden lg:flex items-center space-x-10 text-foreground">
            {navLinks.map((link) => (
              <Link 
                key={link.href} 
                href={link.href} 
                className="text-sm font-bold uppercase tracking-widest hover:text-gold transition-all relative group"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-6 text-foreground">
            <button 
              onClick={toggleTheme}
              className="p-2 rounded-full hover:bg-gold/10 transition-colors text-foreground"
            >
              {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
            </button>

            <Link href="/dashboard" className="hidden sm:block p-2 rounded-full hover:bg-gold/10 transition-colors">
              <User size={22} />
            </Link>

            <Link href="/cart" className="relative p-2 rounded-full hover:bg-gold/10 transition-colors">
              <ShoppingBag size={22} />
              {isMounted && cartItemsCount > 0 && (
                <span className="absolute top-0 right-0 w-5 h-5 bg-gold text-white text-[10px] font-black rounded-full flex items-center justify-center shadow-lg">
                  {cartItemsCount}
                </span>
              )}
            </Link>

            <button onClick={() => setIsOpen(!isOpen)} className="lg:hidden p-2">
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="lg:hidden absolute top-full left-0 w-full bg-background border-b border-muted/10 py-10 px-8 flex flex-col items-center space-y-8"
          >
            {navLinks.map(link => (
              <Link key={link.href} href={link.href} onClick={() => setIsOpen(false)} className="text-2xl font-serif font-bold text-foreground">{link.label}</Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
