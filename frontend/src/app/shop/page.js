"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "../../context/CartContext";
import { formatINR } from "../../utils/format";
import api from "../../utils/api";
import { ShoppingBag, Sparkles, Filter, ChevronRight, Check } from "lucide-react";

const officialProducts = [
  { _id: '60c72b2f9b1d8b00155b9101', name: "Lyon Beauty USA Matte Lipstick", price: 250, category: "Makeup" },
  { _id: '60c72b2f9b1d8b00155b9102', name: "Streax Hair Serum", price: 140, category: "Hair Care" },
  { _id: '60c72b2f9b1d8b00155b9103', name: "Aromacare Pigmentation Cream", price: 140, category: "Skin Care" },
  { _id: '60c72b2f9b1d8b00155b9104', name: "Aromacare Bio White Cream", price: 80, category: "Skin Care" },
  { _id: '60c72b2f9b1d8b00155b9105', name: "Joovees Moisturizer", price: 370, category: "Skin Care" },
  { _id: '60c72b2f9b1d8b00155b9106', name: "Shills Face Sheet Mask", price: 100, category: "Facial" },
  { _id: '60c72b2f9b1d8b00155b9107', name: "Hydrocolloid Face Mask", price: 200, category: "Facial" },
  { _id: '60c72b2f9b1d8b00155b9108', name: "Joovees Oil Control Face Wash", price: 130, category: "Skin Care" },
  { _id: '60c72b2f9b1d8b00155b9109', name: "Joovees Dry Skin Face Wash", price: 110, category: "Skin Care" },
  { _id: '60c72b2f9b1d8b00155b9110', name: "Ghar Organic Soaps", price: 220, category: "Bath & Body" },
  { _id: '60c72b2f9b1d8b00155b9111', name: "Lillumium Face Serum", price: 400, category: "Skin Care" },
];

export default function Shop() {
  const { addToCart } = useCart();
  const [toastMessage, setToastMessage] = useState("");
  const [products, setProducts] = useState(officialProducts);
  const [activeCategory, setActiveCategory] = useState("All");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data } = await api.get('/products');
        if (data && data.length > 0) setProducts(data);
      } catch (err) {}
    };
    fetchProducts();
  }, []);

  const categories = ["All", ...new Set(products.map(p => p.category))];
  const filteredProducts = activeCategory === "All" ? products : products.filter(p => p.category === activeCategory);

  const handleAddToCart = async (product) => {
    addToCart({ id: product._id, name: product.name, price: product.price, category: product.category });
    setToastMessage(`Added ${product.name} to bag.`);
    setTimeout(() => setToastMessage(""), 3000);
    try { await api.post('/cart', { productId: product._id, quantity: 1 }); } catch(err) {}
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-16 relative">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
           <p className="text-gold font-black uppercase tracking-[0.5em] text-[10px] mb-4">Curated Selection</p>
           <h1 className="text-5xl md:text-7xl font-serif font-black tracking-tighter">Boutique <span className="text-gold italic">Shop.</span></h1>
        </motion.div>
        
        <div className="flex flex-wrap gap-2">
           {categories.map(cat => (
             <button 
               key={cat} onClick={() => setActiveCategory(cat)}
               className={`px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-widest transition-all ${activeCategory === cat ? 'bg-gold text-white shadow-xl' : 'bg-gold/5 text-foreground/40 hover:bg-gold/10'}`}
             >
               {cat}
             </button>
           ))}
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        <AnimatePresence mode="popLayout">
          {filteredProducts.map((product, idx) => (
            <motion.div
              layout key={product._id}
              initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9 }}
              transition={{ delay: idx * 0.05 }}
              whileHover={{ y: -10 }}
              className="bg-card rounded-[3rem] p-8 border border-gold/10 shadow-sm hover:shadow-2xl transition-all flex flex-col group relative"
            >
              <div className="text-[10px] items-center mb-6 text-gold flex gap-2 font-black uppercase tracking-[0.2em]">
                 <Sparkles size={12} /> {product.category}
              </div>
              
              <div className="h-56 bg-brand-pink-soft rounded-[2rem] mb-8 flex items-center justify-center font-serif text-gold/30 text-2xl group-hover:scale-[1.02] transition-transform text-center px-4 italic leading-tight">
                 {product.name}
              </div>

              <div className="mt-auto">
                 <h3 className="text-xl font-bold mb-6 min-h-[3rem] leading-tight text-foreground/80">{product.name}</h3>
                 
                 <div className="flex justify-between items-center bg-background/50 p-4 rounded-[2rem] border border-gold/5">
                    <p className="text-xl font-serif font-black">{formatINR(product.price)}</p>
                    <button 
                      onClick={() => handleAddToCart(product)}
                      className="w-12 h-12 bg-foreground text-white rounded-2xl flex items-center justify-center hover:bg-gold transition-colors active:scale-90 shadow-lg"
                    >
                      <ShoppingBag size={20} />
                    </button>
                 </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 50, x: "-50%" }}
            animate={{ opacity: 1, y: 0, x: "-50%" }}
            exit={{ opacity: 0, y: 50, x: "-50%" }}
            className="fixed bottom-10 left-1/2 bg-foreground text-background px-8 py-4 rounded-full shadow-2xl flex items-center gap-4 z-[200] border border-gold/20"
          >
            <div className="w-8 h-8 bg-gold rounded-full flex items-center justify-center text-white"><Check size={18}/></div>
            <span className="text-sm font-black uppercase tracking-widest">{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
