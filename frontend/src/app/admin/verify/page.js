"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShieldAlert, Key, Smartphone, Mail, ArrowRight, Loader2 } from "lucide-react";
import api from "../../../utils/api";
import { useRouter } from "next/navigation";

export default function AdminVerify() {
  const [step, setStep] = useState(1); // 1: Info, 2: OTP
  const [formData, setFormData] = useState({ email: "", phone: "" });
  const [otp, setOtp] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  const handleRequestOTP = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");
    try {
      const res = await api.post('/admin/request-otp', formData);
      setStep(2);
    } catch (err) {
      setError(err.response?.data?.msg || "Unauthorized access attempt.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleVerifyOTP = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");
    try {
      const res = await api.post('/admin/verify-otp', { email: formData.email, otp });
      localStorage.setItem('aura_token', res.data.token); // Overwrite with high-privilege token
      router.push("/admin");
    } catch (err) {
      setError(err.response?.data?.msg || "Invalid verification code.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full bg-white rounded-[2.5rem] shadow-2xl border border-gold/20 p-8 md:p-12 overflow-hidden relative"
      >
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-red-500 via-gold to-red-500" />
        
        <div className="flex justify-center mb-8">
          <div className="w-20 h-20 bg-red-50 rounded-full flex items-center justify-center text-red-500 shadow-inner">
            <ShieldAlert size={40} />
          </div>
        </div>

        <div className="text-center mb-8">
          <h1 className="text-3xl font-serif font-bold text-foreground mb-2">Restricted Access</h1>
          <p className="text-sm text-foreground/50 font-medium lowercase tracking-wider">
            {step === 1 ? "privileged aura admin authentication" : "secondary factor sms verification"}
          </p>
        </div>

        {error && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-red-50 text-red-600 p-4 rounded-2xl text-xs font-bold mb-6 text-center border border-red-100">
            {error}
          </motion.div>
        )}

        <AnimatePresence mode="wait">
          {step === 1 ? (
            <motion.form 
              key="step1"
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 20, opacity: 0 }}
              onSubmit={handleRequestOTP} 
              className="space-y-6"
            >
              <div className="space-y-4">
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gold" size={18} />
                  <input 
                    required type="email" placeholder="Admin Email"
                    value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full pl-12 pr-4 py-4 rounded-2xl border border-gray-100 focus:ring-2 focus:ring-gold bg-gray-50 text-sm font-bold outline-none"
                  />
                </div>
                <div className="relative">
                  <Smartphone className="absolute left-4 top-1/2 -translate-y-1/2 text-gold" size={18} />
                  <input 
                    required type="tel" placeholder="Mobile Number (Last 10 Digits)"
                    value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    className="w-full pl-12 pr-4 py-4 rounded-2xl border border-gray-100 focus:ring-2 focus:ring-gold bg-gray-50 text-sm font-bold outline-none"
                  />
                </div>
              </div>

              <button 
                type="submit" disabled={isLoading}
                className="w-full bg-black text-white py-4 rounded-2xl font-black text-xs uppercase tracking-widest flex items-center justify-center gap-3 shadow-xl hover:bg-gold transition-all"
              >
                {isLoading ? <Loader2 className="animate-spin" /> : <>Request Secure Code <ArrowRight size={16}/></>}
              </button>
            </motion.form>
          ) : (
            <motion.form 
              key="step2"
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -20, opacity: 0 }}
              onSubmit={handleVerifyOTP} 
              className="space-y-6"
            >
              <p className="text-center text-xs text-foreground/40 font-bold mb-4">
                Code sent to +91 ******{formData.phone.slice(-4)}
                <br />
                <span className="text-[10px] text-gold">(Note: Check server terminal for code)</span>
              </p>
              
              <div className="relative">
                <Key className="absolute left-4 top-1/2 -translate-y-1/2 text-gold" size={20} />
                <input 
                  required type="text" maxLength={6} placeholder="6-Digit OTP"
                  value={otp} onChange={(e) => setOtp(e.target.value)}
                  className="w-full pl-12 pr-4 py-5 rounded-2xl border border-gray-100 focus:ring-2 focus:ring-gold bg-gray-50 text-2xl font-black tracking-[0.5em] text-center outline-none"
                />
              </div>

              <button 
                type="submit" disabled={isLoading}
                className="w-full bg-emerald-600 text-white py-4 rounded-2xl font-black text-xs uppercase tracking-widest flex items-center justify-center gap-3 shadow-xl hover:bg-emerald-700 transition-all"
              >
                {isLoading ? <Loader2 className="animate-spin" /> : "Verify Identity"}
              </button>

              <button type="button" onClick={() => setStep(1)} className="w-full text-[10px] font-black uppercase text-foreground/30 hover:text-gold transition-colors">
                Back to credentials
              </button>
            </motion.form>
          )}
        </AnimatePresence>

        <p className="mt-8 text-center text-[10px] text-gray-400 font-bold uppercase tracking-tighter">
          Encryption Level: 256-Bit SSL Secured
        </p>
      </motion.div>
    </div>
  );
}
