"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "../../context/CartContext";
import { formatINR } from "../../utils/format";
import { Trash2, Plus, Minus, ShieldCheck, ShoppingBag, Wallet } from "lucide-react";
import api from "../../utils/api";
import { useRouter } from "next/navigation";

export default function Cart() {
  const { cart, removeFromCart, updateQuantity, clearCart } = useCart();
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState("Online");
  const router = useRouter();

  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const gst = Math.round(subtotal * 0.18);
  const total = subtotal + gst;

  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    document.body.appendChild(script);
    return () => { document.body.removeChild(script); };
  }, []);

  const processOrderAPI = async (method = "Online", paymentId = null) => {
    try {
      const orderItems = cart.map(item => ({
        product: item.id,
        quantity: item.quantity,
        price: item.price
      }));

      await api.post('/orders', {
        items: orderItems,
        totalAmount: total,
        paymentMethod: method,
        paymentId
      });

      clearCart();
      alert(method === "Online" ? "Order placed successfully!" : "Order placed! Please pay on delivery.");
      router.push("/dashboard");
    } catch (err) {
      alert("Failed to place order. Please try again.");
    } finally {
      setIsProcessing(false);
    }
  };

  const handleCheckout = async (e) => {
    e.preventDefault();
    if (cart.length === 0) return;

    if (!localStorage.getItem('aura_token')) {
       alert("Please login to complete your purchase!");
       router.push("/login");
       return;
    }

    if (paymentMethod === "COD") {
      setIsProcessing(true);
      return await processOrderAPI("COD");
    }

    setIsProcessing(true);

    // Fetch key from backend
    let rzpKey = "rzp_test_YOUR_TEST_KEY_HERE";
    try {
      const configRes = await api.get('/config/razorpay-key');
      rzpKey = configRes.data.key;
    } catch(e) {}

    if (!window.Razorpay) {
      alert("Razorpay SDK is loading. Try again later.");
      setIsProcessing(false);
      return;
    }

    const options = {
      key: rzpKey,
      amount: total * 100,
      currency: "INR",
      name: "Aura Beauty Boutique",
      description: "Organic Skin & Hair Products",
      handler: async function (response) {
        await processOrderAPI("Online", response.razorpay_payment_id);
      },
      prefill: {
        name: "Test User",
        email: "test@example.com",
        contact: "9999999999"
      },
      theme: { color: "#d4af37" },
      modal: {
        ondismiss: function() {
          setIsProcessing(false);
        }
      }
    };

    const rzp = new window.Razorpay(options);
    rzp.open();
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center space-y-6">
        <div className="w-24 h-24 bg-brand-pink-soft rounded-full flex items-center justify-center text-gold">
          <ShoppingBag size={48} />
        </div>
        <h2 className="text-3xl font-serif font-bold">Your cart is empty</h2>
        <button onClick={() => router.push("/shop")} className="bg-gold text-white px-8 py-3 rounded-xl font-bold hover:bg-foreground transition-all">
          Browse Products
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      <h1 className="text-4xl font-serif font-bold text-gold mb-12">Shopping Bag</h1>
      
      <div className="flex flex-col lg:flex-row gap-12">
        {/* Cart Items */}
        <div className="w-full lg:w-2/3 space-y-6">
          {cart.map((item) => (
            <motion.div 
              layout
              key={item.id}
              className="bg-white rounded-3xl p-6 shadow-sm border border-brand-pink flex items-center gap-6"
            >
              <div className="w-24 h-24 bg-brand-pink-soft rounded-2xl flex items-center justify-center font-bold text-gold/30 text-xs text-center p-2">
                {item.name}
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold">{item.name}</h3>
                <p className="text-gold font-serif font-bold text-lg">{formatINR(item.price)}</p>
              </div>
              
              <div className="flex items-center gap-4 bg-gray-50 p-2 rounded-2xl border border-gray-100">
                <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="p-1 hover:text-gold"><Minus size={18} /></button>
                <span className="font-bold w-6 text-center">{item.quantity}</span>
                <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="p-1 hover:text-gold"><Plus size={18} /></button>
              </div>
              
              <button 
                onClick={() => removeFromCart(item.id)}
                className="text-gray-300 hover:text-red-500 transition-colors"
              >
                <Trash2 size={24} />
              </button>
            </motion.div>
          ))}
        </div>

        {/* Summary Card */}
        <div className="w-full lg:w-1/3">
          <div className="bg-white rounded-3xl p-8 shadow-xl border border-brand-pink sticky top-28">
            <h2 className="text-2xl font-bold mb-8">Order Summary</h2>
            
            <div className="space-y-4 mb-8">
              <div className="flex justify-between text-foreground/70">
                <span>Subtotal</span>
                <span>{formatINR(subtotal)}</span>
              </div>
              <div className="flex justify-between text-foreground/70">
                <span>GST (18%)</span>
                <span>{formatINR(gst)}</span>
              </div>
              <div className="pt-4 border-t border-gray-100 flex justify-between text-xl font-bold mt-4">
                <span>Total</span>
                <span className="text-gold font-serif">{formatINR(total)}</span>
              </div>
            </div>

            {/* Payment Method Selection */}
            <div className="mb-8">
               <label className="block text-sm font-bold text-gray-400 mb-3 uppercase tracking-widest">Payment Method</label>
               <div className="grid grid-cols-2 gap-3">
                  <button 
                    onClick={() => setPaymentMethod("Online")}
                    className={`flex flex-col items-center gap-2 p-4 rounded-2xl border-2 transition-all ${paymentMethod === "Online" ? "border-gold bg-gold/5 text-gold" : "border-gray-100 text-gray-400 opacity-60 hover:opacity-100"}`}
                  >
                    <ShieldCheck size={24} />
                    <span className="text-xs font-bold uppercase">Online</span>
                  </button>
                  <button 
                    onClick={() => setPaymentMethod("COD")}
                    className={`flex flex-col items-center gap-2 p-4 rounded-2xl border-2 transition-all ${paymentMethod === "COD" ? "border-green-600 bg-green-50 text-green-700" : "border-gray-100 text-gray-400 opacity-60 hover:opacity-100"}`}
                  >
                    <Wallet size={24} />
                    <span className="text-xs font-bold uppercase">Cash</span>
                  </button>
               </div>
            </div>

            <button 
              onClick={handleCheckout}
              disabled={isProcessing}
              className={`w-full py-4 rounded-xl text-white font-bold text-lg shadow-lg hover:shadow-xl transition-all active:scale-[0.98] disabled:opacity-50 ${paymentMethod === "COD" ? "bg-green-600 hover:bg-green-700" : "bg-foreground hover:bg-gold"}`}
            >
              {isProcessing ? "Processing..." : paymentMethod === "COD" ? "Confirm Order (COD)" : "Proceed with Razorpay"}
            </button>
            
            <div className="mt-6 flex items-center justify-center gap-3 text-xs text-foreground/50 font-medium">
               <ShieldCheck size={16} className="text-green-500" />
               Complete Secure Checkout
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
