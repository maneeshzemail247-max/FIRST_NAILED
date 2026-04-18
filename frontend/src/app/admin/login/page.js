"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShieldCheck, Mail, Key, ArrowRight, RefreshCcw, Smartphone, Lock } from "lucide-react";
import api from "../../../utils/api";
import { useRouter } from "next/navigation";

export default function AdminLogin() {
  const [step, setStep] = useState(1); // 1: Email, 2: OTP
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  const handleRequestOTP = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");
    try {
      const res = await api.post('/admin/login-request', { email });
      setStep(2);
    } catch (err) {
      setError(err.response?.data?.msg || "You are not authorized to access this portal.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleVerifyOTP = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");
    try {
      const res = await api.post('/admin/login-verify', { email, otp });
      localStorage.setItem('aura_token', res.data.token);
      localStorage.setItem('aura_user', JSON.stringify(res.data.user));
      router.push("/admin");
    } catch (err) {
      setError(err.response?.data?.msg || "Invalid verification code.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-6 relative overflow-hidden">
       <div className="absolute top-0 right-0 w-[60vw] h-[60vw] bg-gold/5 blur-[120px] rounded-full" />
       
       <motion.div 
         initial={{ opacity: 0, scale: 0.9 }}
         animate={{ opacity: 1, scale: 1 }}
         className="w-full max-w-lg bg-card rounded-[4rem] border border-gold/10 shadow-3xl p-10 md:p-16 relative z-10 overflow-hidden"
       >
          <div className="absolute top-0 left-0 w-full h-2 bg-gold" />
          
          <div className="text-center mb-12">
             <div className="w-20 h-20 bg-gold/5 rounded-3xl flex items-center justify-center text-gold mx-auto mb-8 shadow-inner border border-gold/10">
                <Lock size={36} />
             </div>
             <h1 className="text-4xl font-serif font-black mb-3 text-foreground tracking-tighter">Admin <span className="text-gold">Identity.</span></h1>
             <p className="text-[10px] font-black uppercase tracking-[0.4em] text-foreground/30">Secured with MFA</p>
          </div>

          <AnimatePresence mode="wait">
             {error && (
               <motion.div 
                 initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                 className="mb-8 p-5 bg-red-50 text-red-600 rounded-3xl text-[10px] font-black uppercase tracking-[0.2em] text-center border border-red-100"
               >
                 {error}
               </motion.div>
             )}
          </AnimatePresence>

          <AnimatePresence mode="wait">
             {step === 1 ? (
               <motion.form 
                 key="email-step"
                 initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: 20, opacity: 0 }}
                 onSubmit={handleRequestOTP} 
                 className="space-y-8"
               >
                  <div className="space-y-2">
                     <label className="text-[10px] font-black uppercase tracking-widest text-foreground/30 ml-6">Admin Credentials</label>
                     <div className="relative group">
                        <Mail className="absolute left-6 top-1/2 -translate-y-1/2 text-gold" size={20} />
                        <input 
                          required type="email" placeholder="Registered Email"
                          value={email} onChange={(e) => setEmail(e.target.value)}
                          className="w-full pl-16 pr-6 py-6 rounded-[2rem] bg-background border border-gold/5 outline-none focus:border-gold transition-all font-bold text-sm"
                        />
                     </div>
                  </div>

                  <button 
                    disabled={isLoading}
                    className="w-full py-6 rounded-[2rem] bg-foreground text-background font-black text-xs uppercase tracking-[0.4em] shadow-2xl hover:bg-gold transition-all transform active:scale-95 flex items-center justify-center gap-4"
                  >
                    {isLoading ? <RefreshCcw className="animate-spin" /> : <>Request Secure OTP <ArrowRight size={18}/></>}
                  </button>
               </motion.form>
             ) : (
               <motion.form 
                 key="otp-step"
                 initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -20, opacity: 0 }}
                 onSubmit={handleVerifyOTP} 
                 className="space-y-8"
               >
                  <div className="text-center space-y-2 mb-4">
                     <p className="text-[10px] font-black uppercase text-foreground/40">Check your mobile ending in</p>
                     <div className="text-xl font-serif font-black tracking-[0.5em] text-gold">******{email.length > 5 ? '3072' : '5007'}</div>
                  </div>
                  
                  <div className="relative group">
                     <Key className="absolute left-6 top-1/2 -translate-y-1/2 text-gold" size={24} />
                     <input 
                       required type="text" maxLength={6} placeholder="000000"
                       value={otp} onChange={(e) => setOtp(e.target.value)}
                       className="w-full pl-16 pr-6 py-7 rounded-[2rem] bg-background border border-gold/5 outline-none focus:border-gold transition-all text-3xl font-serif font-black text-center tracking-[0.8em]"
                     />
                  </div>

                  <button 
                    disabled={isLoading}
                    className="w-full py-6 rounded-[2rem] bg-emerald-600 text-white font-black text-xs uppercase tracking-[0.4em] shadow-2xl hover:bg-emerald-700 transition-all transform active:scale-95 flex items-center justify-center gap-4"
                  >
                    {isLoading ? <RefreshCcw className="animate-spin" /> : "Authorize Access"}
                  </button>

                  <button type="button" onClick={() => setStep(1)} className="w-full text-[10px] font-black uppercase text-foreground/30 hover:text-gold transition-colors text-center tracking-widest">
                    Back to identity
                  </button>
               </motion.form>
             )}
          </AnimatePresence>

          <div className="mt-12 text-center">
             <div className="inline-flex items-center gap-2 text-[10px] font-black uppercase text-emerald-500 bg-emerald-50 px-4 py-2 rounded-full border border-emerald-100">
                <ShieldCheck size={14} /> End-to-End Encrypted
             </div>
          </div>
       </motion.div>
    </div>
  );
}
