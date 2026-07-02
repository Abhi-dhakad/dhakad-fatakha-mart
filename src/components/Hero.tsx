import React from 'react';
import { motion } from 'motion/react';
import { MessageSquare, Phone, Calendar, ArrowDown, Sparkles, Award, Users, ShieldCheck } from 'lucide-react';
import FireworksBg from './FireworksBg';

interface HeroProps {
  ownerPhone: string;
}

export default function Hero({ ownerPhone }: HeroProps) {
  const handleScrollToBooking = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const element = document.querySelector('#booking');
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center bg-luxury-black overflow-hidden pt-20"
    >
      {/* 1. Canvas Interactive Fireworks (Background) */}
      <FireworksBg />

      {/* 2. Premium Grid Overlay for Depth */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(197,160,71,0.05)_0%,rgba(5,5,5,0.95)_80%)] pointer-events-none" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(5,5,5,0.3)_1px,transparent_1px),linear-gradient(90deg,rgba(5,5,5,0.3)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none opacity-20" />

      {/* 3. Luxury Floating Sparkles (SVG decorative particles) */}
      <div className="absolute top-1/4 left-10 w-2 h-2 rounded-full bg-gold-400 animate-pulse" />
      <div className="absolute top-1/3 right-20 w-3 h-3 rounded-full bg-gold-200 animate-bounce" />
      <div className="absolute bottom-1/4 left-1/4 w-1.5 h-1.5 rounded-full bg-gold-300 animate-ping" />
      <div className="absolute bottom-1/3 right-1/4 w-2 h-2 rounded-full bg-amber-500 animate-pulse" />

      {/* Hero Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10 py-16">
        {/* Sparkle Badge */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel border-gold-500/30 text-gold-300 text-xs uppercase tracking-widest mb-6 font-mono font-medium shadow-lg shadow-gold-500/5"
        >
          <Sparkles className="w-3.5 h-3.5 text-gold-400 animate-spin" style={{ animationDuration: '6s' }} />
          <span>CELEBRATIONS REDEFINED • LUXURY SPECIAL EFFECTS</span>
        </motion.div>

        {/* Brand Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-display font-extrabold tracking-tight text-white mb-6 leading-tight uppercase"
        >
          <span className="block text-gray-400 font-normal text-xl sm:text-2xl md:text-3xl tracking-widest font-sans mb-1 uppercase">
            Welcome to Dhakad Patakha Mart
          </span>
          Make Every Celebration <br />
          <span className="gold-text-gradient gold-text-glow">Grand</span>
        </motion.h1>

        {/* Brand Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25 }}
          className="max-w-3xl mx-auto text-sm sm:text-base md:text-lg text-gray-400 font-sans tracking-wide leading-relaxed mb-10"
        >
          Transform your special occasions with our breathtaking <strong className="text-gold-300">Wedding Entries</strong>, <strong className="text-gold-300">Sparkular Cold Pyro Effects</strong>, mesmerizing <strong className="text-gold-300">Stage Pyrotechnics</strong>, and <strong className="text-gold-300">Professional Sky Show Fireworks</strong>. Servicing premium weddings & corporate events throughout Central India.
        </motion.p>

        {/* Call to Actions */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-lg mx-auto"
        >
          {/* Main Book Button */}
          <a
            href="#booking"
            onClick={handleScrollToBooking}
            className="gold-btn w-full sm:w-auto px-8 py-4 rounded text-sm uppercase tracking-widest font-semibold flex items-center justify-center gap-2"
          >
            <Calendar className="w-4 h-4" />
            Book Your Date
          </a>

          {/* WhatsApp Button */}
          <a
            href={`https://wa.me/${ownerPhone}?text=Hi%20Dhakad%20Patakha%20Mart,%20I'm%20planning%20an%20event%20and%20want%20to%20discuss%20special%20effects%20options.`}
            target="_blank"
            referrerPolicy="no-referrer"
            className="w-full sm:w-auto px-6 py-4 rounded border border-emerald-500/40 text-emerald-400 font-semibold text-sm uppercase tracking-widest flex items-center justify-center gap-2 bg-emerald-950/20 hover:bg-emerald-900/30 transition-all duration-300"
          >
            <MessageSquare className="w-4 h-4 text-emerald-400" />
            WhatsApp Chat
          </a>

          {/* Call Button */}
          <a
            href={`tel:${ownerPhone}`}
            className="w-full sm:w-auto px-6 py-4 rounded border border-gold-500/30 text-gold-400 hover:text-gold-200 hover:border-gold-300 font-semibold text-sm uppercase tracking-widest flex items-center justify-center gap-2 bg-gold-950/10 transition-all duration-300"
          >
            <Phone className="w-4 h-4" />
            Call Owner
          </a>
        </motion.div>

        {/* Small hint */}
        <p className="text-[10px] sm:text-xs text-gold-400/40 uppercase tracking-widest mt-4 font-mono">
          *Tap anywhere to launch interactive sparkler firework bursts!
        </p>

        {/* Customer Trust Badges */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="flex flex-wrap justify-center items-center gap-y-2 gap-x-6 sm:gap-x-10 mt-12 mb-6"
        >
          <span className="text-[10px] sm:text-xs text-gray-400 font-medium tracking-wide flex items-center gap-1.5 bg-luxury-dark/40 px-3.5 py-1.5 rounded-full border border-gold-500/10 hover:border-gold-500/30 transition-colors">
            <span className="w-1.5 h-1.5 rounded-full bg-gold-400 animate-ping" />
            👑 Shujalpur's Most Trusted Event Pyro
          </span>
          <span className="text-[10px] sm:text-xs text-gray-400 font-medium tracking-wide flex items-center gap-1.5 bg-luxury-dark/40 px-3.5 py-1.5 rounded-full border border-gold-500/10 hover:border-gold-500/30 transition-colors">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
            🌿 Low-Smoke Eco-Friendly Technology
          </span>
          <span className="text-[10px] sm:text-xs text-gray-400 font-medium tracking-wide flex items-center gap-1.5 bg-luxury-dark/40 px-3.5 py-1.5 rounded-full border border-gold-500/10 hover:border-gold-500/30 transition-colors">
            <span className="w-1.5 h-1.5 rounded-full bg-gold-400 animate-ping" />
            🔒 Government Certified Safety Audited
          </span>
        </motion.div>

        {/* Live Counter/Stats Quick Badges - Redesigned to Premium Bento Glassmorphism Cards */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.6 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl mx-auto mt-12 pt-8 border-t border-gold-500/10"
        >
          {/* Stat 1 */}
          <div className="group relative rounded-xl bg-gradient-to-b from-luxury-card to-luxury-dark p-6 border border-gold-500/10 hover:border-gold-400/40 transition-all duration-300 shadow-xl overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-gold-500 to-transparent opacity-50 group-hover:opacity-100 transition-opacity" />
            <div className="absolute inset-0 bg-gradient-to-br from-gold-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="relative z-10 flex flex-col items-center">
              <div className="w-10 h-10 rounded-full bg-gold-950/55 border border-gold-500/20 flex items-center justify-center mb-3">
                <Award className="w-5 h-5 text-gold-400 group-hover:rotate-12 transition-transform" />
              </div>
              <span className="block font-display text-3xl sm:text-4xl font-black text-gold-400 gold-text-glow">2+ Years</span>
              <span className="block text-[10px] sm:text-xs uppercase tracking-widest text-gray-400 font-mono mt-1.5">Professional Heritage</span>
            </div>
          </div>

          {/* Stat 2 */}
          <div className="group relative rounded-xl bg-gradient-to-b from-luxury-card to-luxury-dark p-6 border border-gold-500/10 hover:border-gold-400/40 transition-all duration-300 shadow-xl overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-gold-500 to-transparent opacity-50 group-hover:opacity-100 transition-opacity" />
            <div className="absolute inset-0 bg-gradient-to-br from-gold-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="relative z-10 flex flex-col items-center">
              <div className="w-10 h-10 rounded-full bg-gold-950/55 border border-gold-500/20 flex items-center justify-center mb-3">
                <Users className="w-5 h-5 text-gold-400 group-hover:scale-110 transition-transform" />
              </div>
              <span className="block font-display text-3xl sm:text-4xl font-black text-gold-400 gold-text-glow">1,500+</span>
              <span className="block text-[10px] sm:text-xs uppercase tracking-widest text-gray-400 font-mono mt-1.5">Grand Events Managed</span>
            </div>
          </div>

          {/* Stat 3 */}
          <div className="group relative rounded-xl bg-gradient-to-b from-luxury-card to-luxury-dark p-6 border border-gold-500/10 hover:border-gold-400/40 transition-all duration-300 shadow-xl overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-gold-500 to-transparent opacity-50 group-hover:opacity-100 transition-opacity" />
            <div className="absolute inset-0 bg-gradient-to-br from-gold-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="relative z-10 flex flex-col items-center">
              <div className="w-10 h-10 rounded-full bg-gold-950/55 border border-gold-500/20 flex items-center justify-center mb-3">
                <ShieldCheck className="w-5 h-5 text-gold-400 group-hover:animate-pulse transition-all" />
              </div>
              <span className="block font-display text-3xl sm:text-4xl font-black text-gold-400 gold-text-glow">100% Safety</span>
              <span className="block text-[10px] sm:text-xs uppercase tracking-widest text-gray-400 font-mono mt-1.5">Zero Incident Record</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Decorative Gradient Fade on Bottom */}
      <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-luxury-black to-transparent pointer-events-none" />

      {/* Scroll indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 pointer-events-none flex flex-col items-center gap-2">
        <span className="text-[10px] uppercase tracking-widest text-gold-500/40 font-mono">Discover More</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="p-1 rounded-full border border-gold-500/30"
        >
          <ArrowDown className="w-3 h-3 text-gold-400" />
        </motion.div>
      </div>
    </section>
  );
}
