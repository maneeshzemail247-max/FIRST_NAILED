"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { formatINR, formatDateIN } from "../../utils/format";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Package, Calendar, TrendingUp, Users, RefreshCcw, LogOut } from "lucide-react";
import api from "../../utils/api";
import { useRouter } from "next/navigation";

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("overview");
  const [stats, setStats] = useState({ revenue: 0, bookings: 0, users: 0 });
  const [bookings, setBookings] = useState([]);
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  const fetchData = async () => {
    setIsLoading(true);
    try {
      const token = localStorage.getItem('aura_token');
      if (!token) {
        router.push("/login");
        return;
      }

      const [statsRes, bookingsRes, productsRes] = await Promise.all([
        api.get('/admin/stats'),
        api.get('/admin/bookings'),
        api.get('/products')
      ]);

      setStats(statsRes.data);
      setBookings(bookingsRes.data);
      setProducts(productsRes.data);
    } catch (err) {
      if (err.response?.status === 403) {
        router.push("/admin/login");
      }
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [router]);

  if (isLoading) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center space-y-4">
        <RefreshCcw className="animate-spin text-gold" size={48} />
        <p className="font-bold text-gold">Loading Admin Console...</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      <div className="flex flex-col md:flex-row gap-8">
        
        {/* Sidebar */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          className="w-full md:w-1/4 bg-white rounded-3xl p-6 shadow-xl border border-brand-pink h-max sticky top-28"
        >
          <div className="text-center mb-8 pb-8 border-b border-gray-100">
            <h2 className="font-bold text-2xl text-gold font-serif">Admin Portal</h2>
            <p className="text-sm text-gray-500">Official Management</p>
          </div>
          
          <nav className="space-y-2">
            {[
              { id: 'overview', label: 'Analytics', icon: <TrendingUp size={18} /> },
              { id: 'bookings', label: 'Bookings', icon: <Calendar size={18} /> },
              { id: 'products', label: 'Boutique', icon: <Package size={18} /> },
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center justify-start gap-3 px-4 py-3 rounded-xl font-medium transition-colors ${
                  activeTab === tab.id ? 'bg-gold text-white shadow-md' : 'hover:bg-brand-pink-soft text-foreground'
                }`}
              >
                {tab.icon} {tab.label}
              </button>
            ))}
            
            <button
               onClick={() => router.push("/dashboard")}
               className="w-full flex items-center justify-start gap-3 px-4 py-3 rounded-xl font-medium text-red-400 hover:bg-red-50 mt-10 transition-colors"
            >
               <LogOut size={18} /> Exit Admin
            </button>
          </nav>
        </motion.div>

        {/* Content Area */}
        <div className="w-full md:w-3/4">
          
          {activeTab === 'overview' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                 {[
                   { label: "Revenue", value: formatINR(stats.revenue), icon: <TrendingUp className="text-green-500"/> },
                   { label: "Bookings", value: stats.bookings, icon: <Calendar className="text-blue-500"/> },
                   { label: "Users", value: stats.users, icon: <Users className="text-purple-500"/> },
                 ].map((stat, idx) => (
                   <div key={idx} className="bg-white p-6 rounded-3xl shadow-lg border border-brand-pink">
                      <div className="flex justify-between items-start">
                         <div>
                            <p className="text-sm text-foreground/60 font-medium">{stat.label}</p>
                            <h3 className="text-3xl font-bold">{stat.value}</h3>
                         </div>
                         <div className="p-3 bg-gray-50 rounded-full">{stat.icon}</div>
                      </div>
                   </div>
                 ))}
              </div>

              <div className="bg-white rounded-3xl p-8 shadow-xl border border-brand-pink">
                 <h3 className="text-xl font-bold mb-6 italic">Business Performance (Current Session)</h3>
                 <div className="h-[300px] w-full">
                   <ResponsiveContainer width="100%" height="100%">
                     <LineChart data={[{name: 'Actual', revenue: stats.revenue}]}>
                       <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eee" />
                       <XAxis dataKey="name" axisLine={false} tickLine={false} />
                       <YAxis axisLine={false} tickLine={false} />
                       <Tooltip formatter={(value) => formatINR(value)} />
                       <Line type="monotone" dataKey="revenue" stroke="#d4af37" strokeWidth={4} dot={{ r: 6, fill: '#d4af37' }} />
                     </LineChart>
                   </ResponsiveContainer>
                 </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'bookings' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-white rounded-3xl shadow-xl border border-brand-pink overflow-hidden">
               <div className="p-8 border-b border-gray-100 bg-brand-pink-soft/30">
                  <h2 className="text-2xl font-serif font-bold text-gold">Live Appointment Logs</h2>
               </div>
               <div className="overflow-x-auto">
                 <table className="w-full text-left">
                   <thead>
                     <tr className="bg-gray-50 border-b border-gray-100 text-xs font-black uppercase text-foreground/40">
                       <th className="p-4">Customer</th>
                       <th className="p-4">Service</th>
                       <th className="p-4">Type</th>
                       <th className="p-4">Schedule</th>
                       <th className="p-4">Status</th>
                     </tr>
                   </thead>
                   <tbody className="divide-y divide-gray-100">
                     {bookings.map((b, i) => (
                       <tr key={i} className="hover:bg-gray-50 transition-colors text-sm">
                         <td className="p-4">
                            <div className="font-bold">{b.user?.name || "Client"}</div>
                            <div className="text-[10px] text-gray-400">{b.user?.email}</div>
                         </td>
                         <td className="p-4 font-bold text-gold">{b.service?.name}</td>
                         <td className="p-4 text-[10px] font-black uppercase">{b.serviceType}</td>
                         <td className="p-4 font-medium">{formatDateIN(b.date)} • {b.slot}</td>
                         <td className="p-4">
                            <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase ${b.status === 'confirmed' ? 'bg-green-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
                              {b.status}
                            </span>
                         </td>
                       </tr>
                     ))}
                   </tbody>
                 </table>
               </div>
            </motion.div>
          )}

          {activeTab === 'products' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-white rounded-3xl shadow-xl border border-brand-pink overflow-hidden">
               <div className="p-8 border-b border-gray-100 bg-brand-pink-soft/30">
                  <h2 className="text-2xl font-serif font-bold text-gold">Boutique Inventory</h2>
               </div>
               <div className="overflow-x-auto">
                 <table className="w-full text-left">
                    <thead>
                      <tr className="bg-gray-50 border-b border-gray-100 text-xs font-black uppercase text-foreground/40">
                        <th className="p-4">Item Name</th>
                        <th className="p-4">Category</th>
                        <th className="p-4">Unit Price</th>
                        <th className="p-4">Controls</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {products.map((p, i) => (
                        <tr key={i} className="hover:bg-gray-50 transition-colors text-sm">
                          <td className="p-4 font-bold">{p.name}</td>
                          <td className="p-4 text-xs text-gray-400 uppercase font-black">{p.category}</td>
                          <td className="p-4 font-serif font-black text-gold">{formatINR(p.price)}</td>
                          <td className="p-4">
                            <button className="text-[10px] font-black uppercase text-blue-500 hover:underline mr-4">Edit</button>
                            <button className="text-[10px] font-black uppercase text-red-500 hover:underline">Delete</button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                 </table>
               </div>
            </motion.div>
          )}

        </div>
      </div>
    </div>
  );
}
