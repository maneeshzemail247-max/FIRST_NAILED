"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, Clock, X, ShieldCheck, MapPin, Building2, Wallet, Sparkles, Star } from "lucide-react";
import { formatINR, formatDateIN } from "../../utils/format";
import api from "../../utils/api";

const allServices = [
  // Threading & Waxing
  { id: '60c72b2f9b1d8b00155b9001', name: "Eyebrow Threading", price: 50, duration: "10 min", category: "Wax & Thread" },
  { id: '60c72b2f9b1d8b00155b9002', name: "Upper Lip Threading", price: 20, duration: "5 min", category: "Wax & Thread" },
  { id: '60c72b2f9b1d8b00155b9003', name: "Chin Threading", price: 20, duration: "5 min", category: "Wax & Thread" },
  { id: '60c72b2f9b1d8b00155b9004', name: "Upper Lip Wax", price: 50, duration: "10 min", category: "Wax & Thread" },
  { id: '60c72b2f9b1d8b00155b9005', name: "Chin Waxing", price: 50, duration: "10 min", category: "Wax & Thread" },
  { id: '60c72b2f9b1d8b00155b9006', name: "Hand Waxing", price: 300, duration: "30 min", category: "Wax & Thread" },
  { id: '60c72b2f9b1d8b00155b9007', name: "Leg Waxing", price: 350, duration: "40 min", category: "Wax & Thread" },
  { id: '60c72b2f9b1d8b00155b9008', name: "Rica Waxing", price: 500, duration: "45 min", category: "Wax & Thread" },
  { id: '60c72b2f9b1d8b00155b9009', name: "Underarm Waxing", price: 100, duration: "15 min", category: "Wax & Thread" },

  // Facials & D-Tan
  { id: '60c72b2f9b1d8b00155b9010', name: "D-Tan Treatment", price: 250, duration: "20 min", category: "Facial & Tan" },
  { id: '60c72b2f9b1d8b00155b9011', name: "Hand D-Tan", price: 400, duration: "30 min", category: "Facial & Tan" },
  { id: '60c72b2f9b1d8b00155b9012', name: "Fruit Facial", price: 500, duration: "45 min", category: "Facial & Tan" },
  { id: '60c72b2f9b1d8b00155b9013', name: "Whitening Facial", price: 800, duration: "60 min", category: "Facial & Tan" },
  { id: '60c72b2f9b1d8b00155b9014', name: "Wine Facial", price: 800, duration: "60 min", category: "Facial & Tan" },
  { id: '60c72b2f9b1d8b00155b9015', name: "D-Tan Facial", price: 800, duration: "60 min", category: "Facial & Tan" },
  { id: '60c72b2f9b1d8b00155b9016', name: "Gold Facial", price: 1200, duration: "75 min", category: "Facial & Tan" },
  { id: '60c72b2f9b1d8b00155b9017', name: "Diamond Facial", price: 1000, duration: "75 min", category: "Facial & Tan" },
  { id: '60c72b2f9b1d8b00155b9018', name: "Charcoal Facial", price: 600, duration: "60 min", category: "Facial & Tan" },
  { id: '60c72b2f9b1d8b00155b9019', name: "O3+ Premium Facial", price: 3000, duration: "90 min", category: "Facial & Tan" },

  // Mani/Pedi & Massage
  { id: '60c72b2f9b1d8b00155b9020', name: "Head Massage", price: 300, duration: "20 min", category: "Spa & Massage" },
  { id: '60c72b2f9b1d8b00155b9021', name: "Pedicure", price: 700, duration: "45 min", category: "Spa & Massage" },
  { id: '60c72b2f9b1d8b00155b9022', name: "Manicure", price: 600, duration: "45 min", category: "Spa & Massage" },

  // Hair Services
  { id: '60c72b2f9b1d8b00155b9023', name: "Red Henna", price: 200, duration: "30 min", category: "Hair" },
  { id: '60c72b2f9b1d8b00155b9024', name: "Black Henna", price: 200, duration: "30 min", category: "Hair" },
  { id: '60c72b2f9b1d8b00155b9025', name: "Hair Coloring", price: 200, duration: "45 min", category: "Hair" },
  { id: '60c72b2f9b1d8b00155b9026', name: "Hair Cut", price: 100, duration: "30 min", category: "Hair" },
  { id: '60c72b2f9b1d8b00155b9027', name: "Hair Spa", price: 500, duration: "60 min", category: "Hair" },

  // Makeup & Styling
  { id: '60c72b2f9b1d8b00155b9028', name: "Party Makeup", price: 3500, duration: "90 min", category: "Makeups" },
  { id: '60c72b2f9b1d8b00155b9029', name: "Engagement & Reception Makeup", price: 7000, duration: "120 min", category: "Makeups" },
  { id: '60c72b2f9b1d8b00155b9030', name: "Bridal Makeup", price: 10000, duration: "180 min", category: "Makeups" },
  { id: '60c72b2f9b1d8b00155b9031', name: "Hairstyle Styling", price: 500, duration: "45 min", category: "Makeups" },
  { id: '60c72b2f9b1d8b00155b9032', name: "Saree Draping", price: 500, duration: "20 min", category: "Makeups" },
];

const availableSlots = ["10:00 AM", "11:30 AM", "01:00 PM", "03:00 PM", "05:00 PM", "06:30 PM"];
const categories = ["All", "Wax & Thread", "Facial & Tan", "Spa & Massage", "Hair", "Makeups"];

const PARLOUR_ADDRESS = {
  name: "Sri Beauty Parlor",
  address: "Beside Bible Faith Lutheran Church",
  city: "Guntur",
  state: "Andhra Pradesh",
  pincode: "522001"
};

export default function Services() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedService, setSelectedService] = useState(null);
  const [date, setDate] = useState("");
  const [slot, setSlot] = useState("");
  const [serviceType, setServiceType] = useState("Parlour Visit");
  const [paymentMethod, setPaymentMethod] = useState("Online");
  const [address, setAddress] = useState({ fullAddress: "", city: "", state: "", pincode: "" });
  const [isLocating, setIsLocating] = useState(false);
  const [isBooking, setIsBooking] = useState(false);

  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    document.body.appendChild(script);
    return () => { document.body.removeChild(script); };
  }, []);

  const filteredServices = activeCategory === "All" 
    ? allServices 
    : allServices.filter(s => s.category === activeCategory);

  const fetchUserLocation = () => {
    if (!navigator.geolocation) return alert("Geolocation not supported.");
    setIsLocating(true);
    navigator.geolocation.getCurrentPosition(async (pos) => {
      try {
        const { latitude, longitude } = pos.coords;
        const res = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`);
        const data = await res.json();
        if (data && data.address) {
          setAddress({
            fullAddress: data.display_name || "",
            city: data.address.city || data.address.town || "",
            state: data.address.state || "",
            pincode: data.address.postcode || ""
          });
        }
      } catch (err) {} finally { setIsLocating(false); }
    }, () => setIsLocating(false));
  };

  const processBookingAPI = async (paymentId = null) => {
    try {
      await api.post('/bookings', {
        service: selectedService.id,
        date, slot, serviceType, paymentMethod, paymentId,
        ...(serviceType === 'Home Service' ? address : {})
      });
      alert(paymentMethod === "Online" ? "Payment Successful! Booking Confirmed." : "Booking Confirmed! Pay at spot.");
      setSelectedService(null);
    } catch (err) {
      alert(err.response?.data?.msg || "Booking failed.");
    } finally { setIsBooking(false); }
  };

  const handleBooking = async (e) => {
    e.preventDefault();
    if (!date || !slot) return alert("Select date and time.");
    if (!localStorage.getItem('aura_token')) return window.location.href = "/login";
    
    if (paymentMethod === "Cash on Spot") {
      setIsBooking(true);
      return await processBookingAPI();
    }

    setIsBooking(true);
    const amountInPaise = Math.round(selectedService.price * 100);
    
    let rzpKey = "rzp_test_YOUR_TEST_KEY_HERE";
    try {
      const configRes = await api.get('/config/razorpay-key');
      rzpKey = configRes.data.key;
    } catch(e) {}

    const options = {
      key: rzpKey,
      amount: amountInPaise,
      currency: "INR",
      name: "Sri Beauty Parlor",
      description: `Service: ${selectedService.name}`,
      handler: async function (res) { await processBookingAPI(res.razorpay_payment_id); },
      prefill: { email: "customer@example.com", contact: "9999999999" },
      theme: { color: "#d4af37" },
      modal: { ondismiss: () => setIsBooking(false) }
    };
    new window.Razorpay(options).open();
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-16">
      
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16 space-y-4">
         <span className="text-gold font-black uppercase tracking-[0.5em] text-[10px] bg-gold/5 px-4 py-1 rounded-full">Menu Excellence</span>
         <h1 className="text-5xl md:text-7xl font-serif font-black text-foreground tracking-tighter">Our Luxury <span className="text-gold italic">Services.</span></h1>
         
         <div className="flex flex-wrap justify-center gap-3 mt-10">
            {categories.map(cat => (
              <button
                key={cat} onClick={() => setActiveCategory(cat)}
                className={`px-8 py-3 rounded-full text-xs font-black uppercase tracking-widest transition-all ${
                  activeCategory === cat ? 'bg-gold text-white shadow-xl shadow-gold/30' : 'bg-card text-foreground hover:bg-gold/10 border border-gold/10'
                }`}
              >
                {cat}
              </button>
            ))}
         </div>
      </motion.div>

      {/* Grid */}
      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <AnimatePresence>
          {filteredServices.map((service, idx) => (
            <motion.div 
              layout key={service.id}
              initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
              whileHover={{ y: -10 }}
              className="bg-card rounded-[3rem] p-8 border border-gold/10 shadow-sm hover:shadow-2xl transition-all relative overflow-hidden group"
            >
              <div className="flex justify-between items-start mb-6">
                 <div className="w-14 h-14 bg-gold/5 rounded-2xl flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-white transition-colors duration-500">
                    <Sparkles size={24} />
                 </div>
                 <div className="text-right">
                    <p className="text-[10px] font-black uppercase text-gold/40 tracking-widest">Pricing</p>
                    <p className="text-2xl font-serif font-black">{formatINR(service.price)}</p>
                 </div>
              </div>
              
              <h3 className="text-2xl font-bold mb-2 group-hover:text-gold transition-colors">{service.name}</h3>
              <div className="flex items-center gap-4 text-[10px] font-black uppercase tracking-widest text-foreground/40 mb-8">
                 <span className="flex items-center gap-1"><Clock size={12} /> {service.duration}</span>
                 <span>•</span>
                 <span className="text-brand-gold">{service.category}</span>
              </div>

              <button 
                onClick={() => setSelectedService(service)}
                className="w-full py-4 rounded-2xl bg-foreground text-background font-black text-xs uppercase tracking-[0.2em] hover:bg-gold hover:shadow-xl transition-all active:scale-95"
              >
                Reserve Now
              </button>

              <div className="absolute -right-8 -bottom-8 opacity-5 text-gold group-hover:opacity-10 transition-opacity">
                 <Star size={120} />
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Booking Modal */}
      <AnimatePresence>
        {selectedService && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center bg-background/80 backdrop-blur-xl p-4">
             <motion.div 
               initial={{ opacity: 0, y: 100 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }}
               className="bg-card w-full max-w-2xl rounded-[4rem] border border-gold/20 shadow-2xl p-8 md:p-12 relative max-h-[90vh] overflow-y-auto"
             >
                <button onClick={() => setSelectedService(null)} className="absolute top-8 right-8 text-foreground/20 hover:text-red-500 transition-colors"><X size={32}/></button>
                
                <h2 className="text-4xl font-serif font-bold mb-2 tracking-tighter">Confirm <span className="text-gold italic">Booking.</span></h2>
                <p className="text-foreground/40 font-bold uppercase tracking-[0.3em] text-[10px] mb-10">Premium Concierge</p>

                <div className="bg-brand-pink-soft p-8 rounded-[2.5rem] mb-10 flex justify-between items-center border border-gold/10">
                   <div>
                      <h3 className="text-2xl font-bold text-gold">{selectedService.name}</h3>
                      <p className="text-xs font-black uppercase text-foreground/30 tracking-widest mt-1">{selectedService.category}</p>
                   </div>
                   <p className="text-4xl font-serif font-black">{formatINR(selectedService.price)}</p>
                </div>

                <form onSubmit={handleBooking} className="space-y-8">
                   <div className="grid grid-cols-2 gap-4">
                      {['Parlour Visit', 'Home Service'].map(type => (
                        <button key={type} type="button" onClick={() => setServiceType(type)} className={`py-6 rounded-3xl font-black text-xs uppercase tracking-widest border-2 transition-all ${serviceType === type ? 'border-gold bg-gold/5 text-gold shadow-lg shadow-gold/10' : 'border-gold/5 text-foreground/30 hover:border-gold/30'}`}>{type}</button>
                      ))}
                   </div>

                   <AnimatePresence mode="wait">
                      {serviceType === 'Home Service' ? (
                        <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} className="space-y-4">
                           <div className="flex justify-between items-end"><label className="text-[10px] font-black uppercase text-foreground/30 tracking-widest">Visit Coordinates</label><button type="button" onClick={fetchUserLocation} className="text-[10px] font-black uppercase text-gold hover:underline">{isLocating ? 'Detecting...' : 'Use GPS'}</button></div>
                           <textarea value={address.fullAddress} onChange={(e) => setAddress({...address, fullAddress: e.target.value})} placeholder="Street Address" className="w-full bg-background border border-gold/10 rounded-3xl p-5 text-sm font-medium outline-none focus:border-gold" />
                        </motion.div>
                      ) : (
                        <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} className="bg-background/50 border border-gold/10 p-6 rounded-[2.5rem] flex gap-5 items-center">
                           <div className="w-12 h-12 bg-gold/5 rounded-2xl flex items-center justify-center text-gold"><MapPin size={24}/></div>
                           <p className="text-xs font-black text-foreground/60 leading-relaxed uppercase tracking-widest">{PARLOUR_ADDRESS.address}, {PARLOUR_ADDRESS.city}</p>
                        </motion.div>
                      )}
                   </AnimatePresence>

                   <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase text-foreground/30 ml-4">Preferred Date</label>
                        <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="w-full bg-background border border-gold/10 rounded-3xl p-5 font-bold outline-none focus:border-gold" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase text-foreground/30 ml-4">Arrival Time</label>
                        <select value={slot} onChange={(e) => setSlot(e.target.value)} className="w-full bg-background border border-gold/10 rounded-3xl p-5 font-bold outline-none focus:border-gold">
                           <option value="">Choose Slot</option>
                           {availableSlots.map(s => <option key={s} value={s}>{s}</option>)}
                        </select>
                      </div>
                   </div>

                   <div className="grid grid-cols-2 gap-4">
                      <button type="button" onClick={() => setPaymentMethod('Online')} className={`py-5 rounded-3xl font-black text-xs uppercase tracking-widest border-2 flex items-center justify-center gap-2 transition-all ${paymentMethod === 'Online' ? 'border-indigo-500 bg-indigo-500/5 text-indigo-500' : 'border-gold/5 text-foreground/30'}`}><ShieldCheck size={18}/> Razorpay</button>
                      <button type="button" onClick={() => setPaymentMethod('Cash on Spot')} className={`py-5 rounded-3xl font-black text-xs uppercase tracking-widest border-2 flex items-center justify-center gap-2 transition-all ${paymentMethod === 'Cash on Spot' ? 'border-emerald-500 bg-emerald-500/5 text-emerald-500' : 'border-gold/5 text-foreground/30'}`}><Wallet size={18}/> Pay on Spot</button>
                   </div>

                   <button disabled={isBooking} type="submit" className="w-full py-6 rounded-[2rem] bg-gold text-white font-black text-sm uppercase tracking-[0.3em] shadow-2xl shadow-gold/40 hover:scale-[1.02] active:scale-100 transition-all uppercase">
                      {isBooking ? 'Processing...' : paymentMethod === 'Online' ? 'Secure Checkout' : 'Confirm Appointment'}
                   </button>
                </form>
             </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
