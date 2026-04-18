"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import api from "../../utils/api";
import { formatINR, formatDateIN } from "../../utils/format";
import { useRouter } from "next/navigation";
import { Calendar, Package, User, LogOut, Clock, Sparkles } from "lucide-react";

export default function Dashboard() {
  const [bookings, setBookings] = useState([]);
  const [orders, setOrders] = useState([]);
  const [user, setUser] = useState(null);
  const router = useRouter();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const storedUser = JSON.parse(localStorage.getItem('aura_user'));
        if (!storedUser) return router.push("/login");
        setUser(storedUser);

        const [bRes, oRes] = await Promise.all([
          api.get('/bookings/user'),
          api.get('/orders/user')
        ]);
        setBookings(bRes.data);
        setOrders(oRes.data);
      } catch (err) {
        if (err.response?.status === 401) router.push("/login");
      }
    };
    fetchData();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('aura_token');
    localStorage.removeItem('aura_user');
    router.push("/login");
  };

  if (!user) return null;

  return (
    <div className="max-w-7xl mx-auto px-6 py-16">
      <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
          <p className="text-gold font-black uppercase tracking-[0.5em] text-[10px] mb-4">Identity Verified</p>
          <h1 className="text-5xl md:text-7xl font-serif font-black tracking-tighter">Hello, <span className="text-gold">{user.name.split(' ')[0]}.</span></h1>
        </motion.div>
        
        <button 
          onClick={handleLogout}
          className="flex items-center gap-2 px-8 py-3 rounded-full border-2 border-red-500/10 text-red-500 font-black text-[10px] uppercase tracking-widest hover:bg-red-50 transition-all"
        >
          <LogOut size={16} /> Secure Logout
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Appointments Section */}
        <div className="lg:col-span-2 space-y-8">
           <div className="flex items-center gap-4 mb-4">
              <div className="w-10 h-10 bg-gold/5 rounded-2xl flex items-center justify-center text-gold"><Calendar size={20}/></div>
              <h2 className="text-2xl font-bold">Upcoming Appointments</h2>
           </div>

           <div className="grid grid-cols-1 gap-6">
              {bookings.length === 0 ? (
                <div className="bg-card p-12 rounded-[3rem] border border-gold/5 text-center text-foreground/40 italic font-medium">No active bookings found.</div>
              ) : (
                bookings.map((booking, idx) => (
                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    key={booking._id} 
                    className="bg-card rounded-[2.5rem] p-8 border border-gold/10 shadow-sm flex flex-col md:flex-row justify-between items-center gap-6"
                  >
                    <div className="flex items-center gap-6">
                       <div className="w-16 h-16 bg-brand-pink-soft rounded-2xl flex items-center justify-center text-gold font-bold text-xl">{idx + 1}</div>
                       <div>
                          <h3 className="text-xl font-bold">{booking.service?.name || "Service"}</h3>
                          <div className="flex items-center gap-4 mt-2">
                             <span className="text-[10px] font-black uppercase flex items-center gap-1 text-foreground/40"><Clock size={12}/> {booking.slot}</span>
                             <span className="text-[10px] font-black uppercase text-gold tracking-widest bg-gold/5 px-2 py-0.5 rounded">{booking.serviceType}</span>
                          </div>
                       </div>
                    </div>
                    <div className="text-center md:text-right">
                       <p className="text-2xl font-serif font-black mb-1">{formatDateIN(booking.date)}</p>
                       <span className={`px-4 py-1 rounded-full text-[10px] font-black uppercase ${booking.status === 'confirmed' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
                          {booking.status}
                       </span>
                    </div>
                  </motion.div>
                ))
              )}
           </div>
        </div>

        {/* Orders Section */}
        <div className="space-y-8">
           <div className="flex items-center gap-4 mb-4">
              <div className="w-10 h-10 bg-gold/5 rounded-2xl flex items-center justify-center text-gold"><Package size={20}/></div>
              <h2 className="text-2xl font-bold">Boutique Orders</h2>
           </div>

           <div className="space-y-4">
              {orders.length === 0 ? (
                <div className="bg-card p-12 rounded-[3rem] border border-gold/5 text-center text-foreground/40 italic font-medium text-xs">No orders yet.</div>
              ) : (
                orders.map((order, idx) => (
                  <motion.div 
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    key={order._id} 
                    className="bg-background border border-gold/10 p-6 rounded-[2rem] hover:shadow-xl transition-all"
                  >
                     <div className="flex justify-between items-start mb-4">
                        <div>
                           <p className="text-[10px] font-black uppercase text-foreground/30 tracking-widest">Order ID</p>
                           <p className="font-bold text-xs">#{order._id.slice(-6)}</p>
                        </div>
                        <span className="text-[10px] font-black uppercase bg-emerald-50 text-emerald-600 px-3 py-1 rounded-full">Success</span>
                     </div>
                     <div className="space-y-2 mb-4">
                        {order.items.map((item, i) => (
                          <div key={i} className="flex justify-between text-xs font-bold text-foreground/60">
                             <span>{item.product?.name} x{item.quantity}</span>
                          </div>
                        ))}
                     </div>
                     <div className="pt-4 border-t border-gray-100 flex justify-between items-end">
                        <span className="text-[10px] font-black uppercase text-foreground/30">Total Value</span>
                        <span className="text-xl font-serif font-black">{formatINR(order.totalAmount)}</span>
                     </div>
                  </motion.div>
                ))
              )}
           </div>
        </div>
      </div>
    </div>
  );
}
