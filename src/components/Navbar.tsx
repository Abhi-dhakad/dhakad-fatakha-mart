import React, { useState, useEffect } from 'react';
import { Sparkles, Phone, Menu, X, Flame, MessageSquare, Instagram } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NavbarProps {
  ownerPhone: string;
}

export default function Navbar({ ownerPhone }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Services', href: '#services' },
    { name: 'Products', href: '#products' },
    { name: 'Why Dhakad', href: '#why-dhakad' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'FAQ', href: '#faq' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      const offset = 80; // height of sticky navbar
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          isScrolled
            ? 'py-3 bg-luxury-black/90 backdrop-blur-md border-b border-gold-500/20 shadow-xl shadow-gold-500/5'
            : 'py-5 bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <a
              href="#home"
              onClick={(e) => handleLinkClick(e, '#home')}
              className="flex items-center gap-2 group cursor-pointer"
            >
              <div className="relative">
                <div className="p-1.5 bg-gradient-to-tr from-gold-700 via-gold-500 to-gold-300 rounded-lg text-luxury-black shadow-lg shadow-gold-500/20 group-hover:scale-110 transition-transform duration-300">
                  <Sparkles className="w-5 h-5 animate-pulse" />
                </div>
                <div className="absolute -top-1 -right-1">
                  <Flame className="w-3 h-3 text-amber-500 animate-bounce" />
                </div>
              </div>
              <div className="flex flex-col">
                <span className="font-display text-lg sm:text-xl font-bold tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-gold-200 via-gold-500 to-gold-200 uppercase leading-none">
                  DHAKAD
                </span>
                <span className="text-[9px] sm:text-[10px] uppercase tracking-widest text-gold-300/80 font-mono">
                  PATAKHA MART & EVENTS
                </span>
              </div>
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className="font-sans text-xs uppercase tracking-widest text-gray-400 hover:text-gold-300 transition-colors duration-300 relative py-1 group"
                >
                  {link.name}
                  <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-gold-500 transition-all duration-300 group-hover:w-full" />
                </a>
              ))}
            </nav>

            {/* Premium CTA Buttons */}
            <div className="hidden sm:flex items-center gap-3">
              <a
                href="https://instagram.com/dhakad_fataka_mart"
                target="_blank"
                rel="noopener noreferrer"
                referrerPolicy="no-referrer"
                className="flex items-center justify-center p-2 rounded-full border border-gold-500/10 text-gold-400 hover:text-white hover:bg-gradient-to-tr hover:from-amber-500 hover:via-pink-500 hover:to-purple-600 transition-all duration-300 relative group"
                aria-label="Follow us on Instagram"
              >
                <Instagram className="w-4 h-4" />
                <span className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 bg-luxury-black text-gold-300 text-[9px] px-2 py-1 rounded border border-gold-500/20 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                  Instagram
                </span>
              </a>
              <a
                href={`https://wa.me/${ownerPhone}?text=Hi%20Dhakad%20Patakha%20Mart,%20I'm%20interested%20in%20booking%20your%20services%20for%20our%20celebration.`}
                target="_blank"
                referrerPolicy="no-referrer"
                className="flex items-center gap-1.5 px-3 py-1.5 rounded bg-emerald-600/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold uppercase tracking-wider hover:bg-emerald-600/20 transition-all duration-300"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                WhatsApp
              </a>
              <a
                href="#booking"
                onClick={(e) => handleLinkClick(e, '#booking')}
                className="gold-btn px-4 py-2 rounded text-xs uppercase tracking-widest flex items-center gap-1.5"
              >
                Book Now
              </a>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 text-gold-400 hover:text-gold-200 focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 top-[60px] z-40 bg-luxury-black/98 backdrop-blur-lg lg:hidden border-t border-gold-500/10 flex flex-col justify-between"
          >
            <div className="px-6 py-8 space-y-6">
              <nav className="flex flex-col gap-5">
                {navLinks.map((link, idx) => (
                  <motion.a
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    key={link.name}
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className="font-display text-base font-medium tracking-widest text-gray-300 hover:text-gold-400 transition-colors py-2 border-b border-gold-500/5 block"
                  >
                    {link.name}
                  </motion.a>
                ))}
              </nav>

              <div className="grid grid-cols-2 gap-3 pt-6">
                <a
                  href={`tel:${ownerPhone}`}
                  className="flex items-center justify-center gap-2 px-4 py-3 rounded border border-gold-500/30 text-gold-400 text-xs font-semibold uppercase tracking-widest"
                >
                  <Phone className="w-4 h-4" />
                  Call Now
                </a>
                <a
                  href={`https://wa.me/${ownerPhone}?text=Hi%20Dhakad%20Patakha%20Mart,%20I'm%20interested%20in%20your%20services!`}
                  target="_blank"
                  referrerPolicy="no-referrer"
                  className="flex items-center justify-center gap-2 px-4 py-3 rounded bg-emerald-600/20 border border-emerald-500/30 text-emerald-400 text-xs font-semibold uppercase tracking-widest"
                >
                  <MessageSquare className="w-4 h-4" />
                  WhatsApp
                </a>
              </div>

              <div className="pt-3">
                <a
                  href="https://instagram.com/dhakad_fataka_mart"
                  target="_blank"
                  rel="noopener noreferrer"
                  referrerPolicy="no-referrer"
                  className="flex items-center justify-center gap-2 px-4 py-3 rounded bg-gradient-to-r from-amber-500/20 via-pink-500/20 to-purple-600/20 border border-pink-500/30 text-pink-300 text-xs font-semibold uppercase tracking-widest hover:text-white hover:from-amber-500 hover:via-pink-500 hover:to-purple-600 transition-all duration-300"
                >
                  <Instagram className="w-4 h-4" />
                  Follow Us on Instagram
                </a>
              </div>
            </div>

            <div className="p-6 bg-luxury-dark border-t border-gold-500/10 text-center">
              <p className="text-[10px] uppercase tracking-widest text-gold-500/50">
                Dhakad Patakha Mart © 2026
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
