"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export default function Contact() {
  return (
    <div className="w-full bg-white relative">
      <div className="max-w-7xl mx-auto px-4 py-20 pb-28">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h1 className="text-5xl font-serif font-bold text-gold mb-6">Contact Us</h1>
          <p className="text-lg text-foreground/70">
            Have a question or want to book a special arrangement? Get in touch with our team of luxury wellness experts.
          </p>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Contact Info Card */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="w-full lg:w-1/3 space-y-6"
          >
            <div className="bg-brand-pink-soft border border-brand-pink p-8 rounded-3xl shadow-lg">
               <h3 className="text-2xl font-bold font-serif mb-8 text-gold">Our Parlour</h3>
               
               <div className="space-y-6">
                 <div className="flex items-start gap-4">
                   <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-sm text-gold shrink-0">
                     <MapPin size={24} />
                   </div>
                   <div>
                     <h4 className="font-bold text-lg">Address</h4>
                     <p className="text-foreground/70 mt-1">Sri Beauty Parlor</p>
                     <p className="text-foreground/70">Beside Bible Faith Lutheran Church</p>
                     <p className="text-foreground/70">Guntur, Andhra Pradesh 522001</p>
                     <a 
                       href="https://www.google.com/maps?q=16.3114449,80.4146877&z=17&hl=en"
                       target="_blank" rel="noopener noreferrer"
                       className="inline-block mt-2 font-bold text-[#3395FF] hover:underline"
                     >
                       Open in Google Maps
                     </a>
                   </div>
                 </div>

                 <div className="flex items-start gap-4">
                   <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-sm text-gold shrink-0">
                     <Clock size={24} />
                   </div>
                   <div>
                     <h4 className="font-bold text-lg">Hours</h4>
                     <p className="text-foreground/70 mt-1">Mon - Sat: 9:00 AM - 8:00 PM</p>
                     <p className="text-foreground/70">Sun: 10:00 AM - 6:00 PM</p>
                   </div>
                 </div>

                 <div className="flex items-start gap-4">
                   <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-sm text-gold shrink-0">
                     <Phone size={24} />
                   </div>
                   <div>
                     <h4 className="font-bold text-lg">Contact</h4>
                     <p className="text-foreground/70 mt-1">+91 80086 53072</p>
                     <p className="text-foreground/70">+91 83413 05007</p>
                     <p className="text-foreground/70">info@sribeauty.in</p>
                   </div>
                 </div>
               </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="w-full lg:w-2/3"
          >
            <div className="bg-white border border-gray-100 p-8 md:p-12 rounded-3xl shadow-xl">
               <h3 className="text-3xl font-bold mb-8">Send a Message</h3>
               <form className="space-y-6">
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                   <div>
                     <label className="block text-sm font-semibold mb-2">Full Name</label>
                     <input type="text" placeholder="John Doe" className="w-full p-4 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-gold bg-gray-50" />
                   </div>
                   <div>
                     <label className="block text-sm font-semibold mb-2">Email Address</label>
                     <input type="email" placeholder="john@example.com" className="w-full p-4 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-gold bg-gray-50" />
                   </div>
                 </div>
                 <div>
                   <label className="block text-sm font-semibold mb-2">Subject</label>
                   <input type="text" placeholder="How can we help?" className="w-full p-4 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-gold bg-gray-50" />
                 </div>
                 <div>
                   <label className="block text-sm font-semibold mb-2">Your Message</label>
                   <textarea rows="5" placeholder="Write your message here..." className="w-full p-4 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-gold bg-gray-50 resize-none"></textarea>
                 </div>
                 <button type="submit" className="bg-foreground text-white px-8 py-4 rounded-xl font-bold hover:bg-gold transition-colors">
                   Send Message
                 </button>
               </form>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
