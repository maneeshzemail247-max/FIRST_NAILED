"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import api from "../../utils/api";
import { useRouter } from "next/navigation";
import { Sparkles, ArrowRight, Mail, Lock, User, RefreshCcw } from "lucide-react";
import Link from "next/link";

export default function Register() {
  const [formData, setFormData] = useState({ name: "", email: "", password: "" });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  const handleRegister = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");
    try {
      const res = await api.post('/auth/register', formData);
      localStorage.setItem('aura_token', res.data.token);
      localStorage.setItem('aura_user', JSON.stringify(res.data.user));
      router.push("/dashboard");
    } catch (err) {
      setError(err.response?.data?.msg || "Registration failed. Try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4 py-20 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[50vw] h-[50vw] bg-gold/5 blur-[120px] rounded-full" />
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-lg bg-card rounded-[3.5rem] shadow-2xl border border-gold/10 p-10 md:p-14 relative z-10"
      >
        <div className="text-center mb-12">
           <div className="w-16 h-16 bg-gold/5 rounded-2xl flex items-center justify-center text-gold mx-auto mb-6 shadow-inner border border-gold/10">
              <Sparkles size={32} />
           </div>
           <h1 className="text-4xl font-serif font-black mb-3">Join <span className="text-gold">Sri Beauty.</span></h1>
           <p className="text-xs font-black uppercase tracking-[0.3em] text-foreground/30">Start your exclusive journey</p>
        </div>

        {error && (
          <motion.div className="mb-8 p-4 bg-red-50 text-red-600 rounded-2xl text-[10px] font-black uppercase tracking-widest text-center border border-red-100">
            {error}
          </motion.div>
        )}

        <form onSubmit={handleRegister} className="space-y-6">
           <div className="relative group">
              <User className="absolute left-6 top-1/2 -translate-y-1/2 text-gold" size={20} />
              <input 
                required type="text" placeholder="Full Name"
                value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="w-full pl-16 pr-6 py-5 rounded-3xl bg-background border border-gold/5 outline-none focus:border-gold/50 transition-all font-bold text-sm"
              />
           </div>

           <div className="relative group">
              <Mail className="absolute left-6 top-1/2 -translate-y-1/2 text-gold" size={20} />
              <input 
                required type="email" placeholder="Email Address"
                value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})}
                className="w-full pl-16 pr-6 py-5 rounded-3xl bg-background border border-gold/5 outline-none focus:border-gold/50 transition-all font-bold text-sm"
              />
           </div>

           <div className="relative group">
              <Lock className="absolute left-6 top-1/2 -translate-y-1/2 text-gold" size={20} />
              <input 
                required type="password" placeholder="Choose Password"
                value={formData.password} onChange={(e) => setFormData({...formData, password: e.target.value})}
                className="w-full pl-16 pr-6 py-5 rounded-3xl bg-background border border-gold/5 outline-none focus:border-gold/50 transition-all font-bold text-sm"
              />
           </div>

           <button 
             disabled={isLoading}
             className="w-full py-6 rounded-[2rem] bg-foreground text-background font-black text-xs uppercase tracking-[0.4em] shadow-2xl hover:bg-gold hover:shadow-gold/20 transition-all flex items-center justify-center gap-4 mt-4"
           >
             {isLoading ? <RefreshCcw className="animate-spin" /> : <>Create Account <ArrowRight size={18} /></>}
           </button>
        </form>

        <p className="text-center mt-10 text-[10px] font-black uppercase tracking-widest text-foreground/30">
          Already a member? <Link href="/login" className="text-gold hover:underline underline-offset-4">Authenticate</Link>
        </p>
      </motion.div>
    </div>
  );
}
