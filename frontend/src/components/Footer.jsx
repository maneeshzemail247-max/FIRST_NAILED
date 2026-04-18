"use client";

import Link from "next/link";
import { MapPin, Phone, Mail } from "lucide-react";
import { FaInstagram, FaTwitter, FaFacebook, FaShareAlt } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-brand-pink mt-20">
      <div className="max-w-7xl mx-auto px-4 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-8">
          
          <div className="col-span-1 md:col-span-1">
            <h2 className="text-2xl font-serif font-bold text-gold mb-4">Sri Beauty</h2>
            <p className="text-sm text-foreground/70 leading-relaxed">
              Experience luxury beauty and spa treatments designed to rejuvenate your body, mind, and soul.
            </p>
            <div className="flex gap-4 mt-6">
              <a href="#" className="w-8 h-8 rounded-full bg-brand-pink-soft flex items-center justify-center text-gold hover:bg-gold hover:text-white transition-colors"><FaInstagram size={18} /></a>
              <a href="#" className="w-8 h-8 rounded-full bg-brand-pink-soft flex items-center justify-center text-gold hover:bg-gold hover:text-white transition-colors"><FaTwitter size={18} /></a>
              <a href="#" className="w-8 h-8 rounded-full bg-brand-pink-soft flex items-center justify-center text-gold hover:bg-gold hover:text-white transition-colors"><FaFacebook size={18} /></a>
              <a href="#" className="w-8 h-8 rounded-full bg-brand-pink-soft flex items-center justify-center text-gold hover:bg-gold hover:text-white transition-colors"><FaShareAlt size={18} /></a>
            </div>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-3 text-sm text-foreground/70">
              <li><Link href="/" className="hover:text-gold transition-colors">Home</Link></li>
              <li><Link href="/services" className="hover:text-gold transition-colors">Services</Link></li>
              <li><Link href="/shop" className="hover:text-gold transition-colors">Shop Boutique</Link></li>
              <li><Link href="/contact" className="hover:text-gold transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4">Legal</h3>
            <ul className="space-y-3 text-sm text-foreground/70">
              <li><Link href="#" className="hover:text-gold transition-colors">Privacy Policy</Link></li>
              <li><Link href="#" className="hover:text-gold transition-colors">Terms of Service</Link></li>
              <li><Link href="#" className="hover:text-gold transition-colors">Cancellation Policy</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4">Visit Us</h3>
            <ul className="space-y-4 text-sm text-foreground/70">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-gold shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-foreground">Sri Beauty Parlor</p>
                  <p>Beside Bible Faith Lutheran Church</p>
                  <p>Guntur, Andhra Pradesh 522001</p>
                   <a 
                     href="https://www.google.com/maps?q=16.3114449,80.4146877&z=17&hl=en"
                     target="_blank" rel="noopener noreferrer"
                     className="inline-block mt-1 font-semibold text-[#3395FF] hover:underline"
                   >
                     View on Google Maps
                   </a>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-gold shrink-0" />
                <div>
                  <p>+91 80086 53072</p>
                  <p>+91 83413 05007</p>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-gold shrink-0" />
                <p>info@aurabeauty.in</p>
              </li>
            </ul>
          </div>

        </div>
        
        <div className="border-t border-brand-pink-soft mt-12 pt-8 text-center text-sm text-foreground/50">
          <p>&copy; {new Date().getFullYear()} Sri Beauty Parlor. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
