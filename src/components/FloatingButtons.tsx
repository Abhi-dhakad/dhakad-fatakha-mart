import React from 'react';
import { Phone, MessageSquare, Instagram } from 'lucide-react';

interface FloatingButtonsProps {
  ownerPhone: string;
}

export default function FloatingButtons({ ownerPhone }: FloatingButtonsProps) {
  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3 pointer-events-none select-none">
      
      {/* 0. Floating Instagram Button */}
      <a
        href="https://instagram.com/dhakad_fataka_mart"
        target="_blank"
        rel="noopener noreferrer"
        referrerPolicy="no-referrer"
        className="pointer-events-auto w-12 h-12 rounded-full bg-gradient-to-tr from-amber-500 via-pink-500 to-purple-600 text-white flex items-center justify-center shadow-lg shadow-pink-500/25 hover:scale-110 active:scale-95 transition-all duration-300 relative group"
        aria-label="Follow us on Instagram"
      >
        {/* Pulsing glow outline */}
        <div className="absolute inset-0 rounded-full bg-pink-500/30 animate-ping group-hover:animate-none opacity-75" />
        <Instagram className="w-5 h-5 relative z-10 text-white" />
        
        {/* Tooltip on Hover */}
        <span className="absolute right-14 bg-luxury-black/90 border border-gold-500/20 text-gold-300 text-[10px] font-mono uppercase tracking-widest px-2.5 py-1.5 rounded shadow-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap">
          Follow Instagram
        </span>
      </a>

      {/* 1. Floating WhatsApp Button */}
      <a
        href={`https://wa.me/${ownerPhone}?text=Hi%20Dhakad%20Patakha%20Mart,%20I'm%20visiting%20your%20website%20and%20want%20to%20discuss%20an%20event%20booking.`}
        target="_blank"
        referrerPolicy="no-referrer"
        className="pointer-events-auto w-12 h-12 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-lg shadow-emerald-500/20 hover:scale-110 active:scale-95 hover:bg-emerald-400 transition-all duration-300 relative group"
        aria-label="Chat on WhatsApp"
      >
        {/* Pulsing glow outline */}
        <div className="absolute inset-0 rounded-full bg-emerald-500/30 animate-ping group-hover:animate-none opacity-75" />
        <MessageSquare className="w-5 h-5 relative z-10 fill-white text-emerald-500" />
        
        {/* Tooltip on Hover */}
        <span className="absolute right-14 bg-luxury-black/90 border border-gold-500/20 text-gold-300 text-[10px] font-mono uppercase tracking-widest px-2.5 py-1.5 rounded shadow-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap">
          WhatsApp Online
        </span>
      </a>

      {/* 2. Floating Call Button */}
      <a
        href={`tel:${ownerPhone}`}
        className="pointer-events-auto w-12 h-12 rounded-full bg-gold-500 text-luxury-black flex items-center justify-center shadow-lg shadow-gold-500/20 hover:scale-110 active:scale-95 hover:bg-gold-400 transition-all duration-300 relative group"
        aria-label="Call Owner"
      >
        {/* Pulsing glow outline */}
        <div className="absolute inset-0 rounded-full bg-gold-500/30 animate-ping group-hover:animate-none opacity-75" style={{ animationDelay: '0.5s' }} />
        <Phone className="w-5 h-5 relative z-10 text-luxury-black" />

        {/* Tooltip on Hover */}
        <span className="absolute right-14 bg-luxury-black/90 border border-gold-500/20 text-gold-300 text-[10px] font-mono uppercase tracking-widest px-2.5 py-1.5 rounded shadow-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap">
          Call Aakash Dhakad
        </span>
      </a>

    </div>
  );
}
