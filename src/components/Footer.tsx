import React from 'react';
import { Sparkles, Phone, MessageSquare, ArrowUp, Mail, Landmark, ShieldCheck, Instagram } from 'lucide-react';

interface FooterProps {
  ownerPhone: string;
}

export default function Footer({ ownerPhone }: FooterProps) {
  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="relative bg-luxury-black border-t-2 border-gold-500/20 pt-16 pb-8 overflow-hidden">
      {/* Decorative vertical golden mesh accents */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-gold-500/2 to-gold-500/5 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 border-b border-gold-500/10 pb-12">
          
          {/* Main Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2">
              <div className="p-1.5 bg-gold-500 rounded text-luxury-black">
                <Sparkles className="w-5 h-5 animate-pulse" />
              </div>
              <div className="flex flex-col">
                <span className="font-display text-lg font-extrabold tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-gold-100 via-gold-400 to-gold-200 uppercase">
                  DHAKAD PATAKHA MART
                </span>
                <span className="text-[9px] uppercase tracking-widest text-gold-500 font-mono">
                  Royal Wedding Entries & Fireworks Shows
                </span>
              </div>
            </div>

            <p className="font-sans text-xs text-gray-500 leading-relaxed max-w-sm">
              We engineer magnificent visual memories and royal-standard choreography across Madhya Pradesh. Sourced from certified green pyrotechnic labs with zero compromises on guest safety.
            </p>

            <div className="flex gap-2">
              <a
                href={`tel:${ownerPhone}`}
                className="p-2.5 rounded-full bg-luxury-card border border-gold-500/10 text-gold-400 hover:text-white hover:border-gold-400 transition-colors"
                aria-label="Call direct"
              >
                <Phone className="w-4 h-4" />
              </a>
              <a
                href={`https://wa.me/${ownerPhone}`}
                target="_blank"
                referrerPolicy="no-referrer"
                className="p-2.5 rounded-full bg-luxury-card border border-gold-500/10 text-gold-400 hover:text-white hover:border-gold-400 transition-colors"
                aria-label="WhatsApp chat link"
              >
                <MessageSquare className="w-4 h-4" />
              </a>
              <a
                href="https://instagram.com/dhakad_fataka_mart"
                target="_blank"
                rel="noopener noreferrer"
                referrerPolicy="no-referrer"
                className="p-2.5 rounded-full bg-luxury-card border border-gold-500/10 text-gold-400 hover:text-white hover:bg-gradient-to-tr hover:from-amber-500 hover:via-pink-500 hover:to-purple-600 transition-all duration-300"
                aria-label="Instagram profile link"
              >
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Navigate Links Column */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="font-display text-xs font-bold text-white uppercase tracking-widest border-l-2 border-gold-500 pl-3">
              Elite Navigation
            </h4>
            <ul className="space-y-2 text-xs font-sans">
              <li>
                <a href="#home" className="text-gray-400 hover:text-gold-300 transition-colors">Home</a>
              </li>
              <li>
                <a href="#services" className="text-gray-400 hover:text-gold-300 transition-colors">Premium Services</a>
              </li>
              <li>
                <a href="#products" className="text-gray-400 hover:text-gold-300 transition-colors">Sky Shot Catalog</a>
              </li>
              <li>
                <a href="#gallery" className="text-gray-400 hover:text-gold-300 transition-colors">Moment Gallery</a>
              </li>
              <li>
                <a href="#booking" className="text-gray-400 hover:text-gold-300 transition-colors">Event Reservation</a>
              </li>
            </ul>
          </div>

          {/* Location & Trust Column */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="font-display text-xs font-bold text-white uppercase tracking-widest border-l-2 border-gold-500 pl-3">
              Head Office MP
            </h4>
            
            <p className="font-sans text-xs text-gray-400 leading-relaxed">
              <strong>Jamner, Shujalpur</strong><br />
              District Shajapur, Madhya Pradesh, India<br />
              Pin Code — 465113
            </p>

            <div className="p-3.5 rounded bg-luxury-card border border-gold-500/10 space-y-1 text-[10px] font-mono text-gold-400">
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-gold-500" />
                <span>GOVT CERTIFIED & INSURED PYRO</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Landmark className="w-3.5 h-3.5 text-gold-500" />
                <span>CENTRAL INDIA DEPLOYMENT PERMITS</span>
              </div>
            </div>
          </div>

        </div>

        {/* Sitemap, Robots, Analytics Metadata descriptors block (Invisible or styled elegantly) */}
        <div className="py-6 border-b border-gold-500/5 grid grid-cols-1 sm:grid-cols-3 gap-4 text-[10px] font-mono text-gray-600">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-gold-500" />
            <span>Sitemap: `/sitemap.xml` Indexed</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-gold-500" />
            <span>Robots.txt: `Allow: /` Configured</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-gold-500" />
            <span>Google Analytics: Tag Ready (`G-XXXXXX`)</span>
          </div>
        </div>

        {/* Bottom copyright & Back to top block */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pt-8 text-xs text-gray-500 font-sans">
          <div>
            <p>Dhakad Patakha Mart © 2026. All Rights Reserved.</p>
            <p className="text-[10px] text-gray-600 mt-1">Under command of Director Aakash Dhakad.</p>
          </div>

          <button
            onClick={handleScrollToTop}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded border border-gold-500/10 text-gold-400 hover:text-white hover:border-gold-400 transition-colors cursor-pointer text-[10px] uppercase font-mono tracking-widest"
          >
            <span>Back To Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
}
