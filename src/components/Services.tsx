import React, { useState } from 'react';
import { 
  Crown, 
  Heart, 
  Award, 
  Smile, 
  Cake, 
  Gift, 
  Sun, 
  Sparkles, 
  Baby, 
  Zap, 
  Flame, 
  Star, 
  Cloud, 
  Tv, 
  Music, 
  MessageSquare, 
  ChevronRight 
} from 'lucide-react';

interface ServicesProps {
  ownerPhone: string;
}

export default function Services({ ownerPhone }: ServicesProps) {
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'entry' | 'effects' | 'media'>('all');

  const servicesData = [
    {
      id: 'wedding-entry',
      title: 'Wedding Entry',
      description: 'Royal entries styled with automated cold pyro fountains and heavy dry-ice fog clouds.',
      category: 'entry',
      icon: Crown,
      iconColor: 'text-amber-400',
      glowColor: 'bg-amber-500/10',
    },
    {
      id: 'bride-entry',
      title: 'Bride Entry',
      description: 'Dreamy princess entry featuring revolving sparkler frames and romantic rose-smoke trails.',
      category: 'entry',
      icon: Heart,
      iconColor: 'text-pink-400',
      glowColor: 'bg-pink-500/10',
    },
    {
      id: 'groom-entry',
      title: 'Groom Entry',
      description: 'High-energy premium entrance with golden pyro walls and heavy-bass sound synchronization.',
      category: 'entry',
      icon: Award,
      iconColor: 'text-indigo-400',
      glowColor: 'bg-indigo-500/10',
    },
    {
      id: 'welcome-entry',
      title: 'Welcome Entry',
      description: 'Grand guest reception trails framed with double-sided automated sparkler gates.',
      category: 'entry',
      icon: Smile,
      iconColor: 'text-emerald-400',
      glowColor: 'bg-emerald-500/10',
    },
    {
      id: 'birthday-entry',
      title: 'Birthday Entry',
      description: 'Vibrant celebratory entries equipped with customized confetti blasts and cold sparkles.',
      category: 'entry',
      icon: Cake,
      iconColor: 'text-blue-400',
      glowColor: 'bg-blue-500/10',
    },
    {
      id: 'anniversary-entry',
      title: 'Anniversary Entry',
      description: 'Recapture original wedding day magic with candle-lit pathways and soft-drift low clouds.',
      category: 'entry',
      icon: Gift,
      iconColor: 'text-rose-400',
      glowColor: 'bg-rose-500/10',
    },
    {
      id: 'haldi-ceremony',
      title: 'Haldi Ceremony',
      description: 'Traditional saffron & yellow smoke flare bursts paired with heavy flower petal showers.',
      category: 'entry',
      icon: Sun,
      iconColor: 'text-yellow-400',
      glowColor: 'bg-yellow-500/10',
    },
    {
      id: 'mehendi-ceremony',
      title: 'Mehendi Ceremony',
      description: 'Charming pastel colored smoke flares combined with guest handheld sparkle sticks.',
      category: 'entry',
      icon: Sparkles,
      iconColor: 'text-teal-400',
      glowColor: 'bg-teal-500/10',
    },
    {
      id: 'baby-shower',
      title: 'Baby Shower',
      description: 'Whimsical entry designs featuring gentle bubble machines, slow fog, and pastel backdrops.',
      category: 'entry',
      icon: Baby,
      iconColor: 'text-purple-400',
      glowColor: 'bg-purple-500/10',
    },
    {
      id: 'sparkular-effects',
      title: 'Sparkular Effects',
      description: 'Completely cold-to-touch indoor digital sparkler machines, 100% safe for carpets.',
      category: 'effects',
      icon: Zap,
      iconColor: 'text-gold-400',
      glowColor: 'bg-gold-500/10',
    },
    {
      id: 'cold-pyro',
      title: 'Cold Pyro',
      description: 'Premium eco-friendly stage fountains perfect for grand reveals and cake cutting moments.',
      category: 'effects',
      icon: Flame,
      iconColor: 'text-orange-400',
      glowColor: 'bg-orange-500/10',
    },
    {
      id: 'fireworks-show',
      title: 'Fireworks Show',
      description: 'Spectacular choreographed aerial firework sequences designed with absolute distance safety.',
      category: 'effects',
      icon: Star,
      iconColor: 'text-cyan-400',
      glowColor: 'bg-cyan-500/10',
    },
    {
      id: 'stage-effects',
      title: 'Stage Effects',
      description: 'Dancing in the clouds dry ice fog blankets and high-blast vertical carbon-dioxide jets.',
      category: 'effects',
      icon: Cloud,
      iconColor: 'text-sky-400',
      glowColor: 'bg-sky-500/10',
    },
    {
      id: 'led-wall',
      title: 'LED Wall',
      description: 'Ultra-HD P2.5 digital backdrop screens for pre-wedding reels and ambient visual loops.',
      category: 'media',
      icon: Tv,
      iconColor: 'text-violet-400',
      glowColor: 'bg-violet-500/10',
    },
    {
      id: 'dj-effects',
      title: 'DJ Effects',
      description: 'Concert-grade 3D RGB spatial laser grids, stage trusses, and sound-synchronized lighting.',
      category: 'media',
      icon: Music,
      iconColor: 'text-fuchsia-400',
      glowColor: 'bg-fuchsia-500/10',
    },
    {
      id: 'sky-shot-fireworks',
      title: 'Sky Shot Fireworks',
      description: 'Premium high-altitude heavy sky shot shells with multi-colored patterns and starbursts.',
      category: 'effects',
      icon: Sparkles,
      iconColor: 'text-yellow-500',
      glowColor: 'bg-yellow-500/10',
    },
  ];

  const filteredServices = selectedCategory === 'all'
    ? servicesData
    : servicesData.filter(service => service.category === selectedCategory);

  return (
    <section id="services" className="relative py-24 bg-luxury-black overflow-hidden border-t border-gold-500/10">
      {/* Decorative radial gradients for luxury feel */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gold-950/10 rounded-full filter blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-amber-950/10 rounded-full filter blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-mono uppercase tracking-widest text-gold-400 block mb-2">Our Premium Services</span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-white uppercase tracking-tight">
            Complete Wedding & Event <br />
            <span className="gold-text-gradient gold-text-glow">Special Effects Solutions</span>
          </h2>
          <p className="font-sans text-xs sm:text-sm text-gray-400 mt-4 max-w-xl mx-auto">
            Experience premium, certified, and completely safe event enhancements crafted with meticulous artistic direction.
          </p>
          <div className="w-24 h-[1.5px] bg-gradient-to-r from-transparent via-gold-400 to-transparent mx-auto mt-5" />
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-16 max-w-2xl mx-auto">
          {[
            { id: 'all', label: 'All Services' },
            { id: 'entry', label: 'Grand Entries' },
            { id: 'effects', label: 'Pyrotechnics & Effects' },
            { id: 'media', label: 'Stage & DJ Media' }
          ].map(cat => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id as any)}
              className={`px-5 py-2.5 rounded text-xs uppercase tracking-wider font-semibold transition-all duration-300 ${
                selectedCategory === cat.id
                  ? 'bg-gradient-to-r from-gold-600 to-gold-400 text-luxury-black font-bold shadow-lg shadow-gold-500/15 scale-105'
                  : 'bg-luxury-card/60 text-gray-400 border border-gold-500/10 hover:text-gold-300 hover:border-gold-500/20'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Services Grid (Images removed, styled with glassmorphic cards and dynamic icons) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredServices.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.id}
                className="group relative flex flex-col justify-between h-full rounded-xl bg-luxury-dark/45 backdrop-blur-md border border-gold-500/10 hover:border-gold-500/35 overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-gold-500/5 p-6 sm:p-7"
              >
                {/* Highlight Hover Background Gradient */}
                <div className="absolute inset-0 bg-gradient-to-b from-gold-500/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                <div>
                  {/* Category Pill Tag */}
                  <div className="flex justify-between items-center mb-5">
                    <span className="px-2 py-0.5 rounded bg-luxury-black border border-gold-500/15 text-[8px] uppercase tracking-widest text-gold-400 font-mono">
                      {service.category === 'entry' ? 'Grand Entry' : service.category === 'effects' ? 'Special Effect' : 'Stage & Sound'}
                    </span>
                    <div className={`w-1.5 h-1.5 rounded-full ${service.iconColor} shadow-glow`} />
                  </div>

                  {/* Icon Frame */}
                  <div className={`w-12 h-12 rounded-lg ${service.glowColor} border border-gold-500/10 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className={`w-6 h-6 ${service.iconColor} group-hover:animate-pulse`} />
                  </div>

                  {/* Title & One-line Description */}
                  <h3 className="font-display text-base font-bold text-white mb-2 group-hover:text-gold-300 transition-colors uppercase tracking-wide">
                    {service.title}
                  </h3>
                  <p className="font-sans text-xs text-gray-400 leading-relaxed min-h-[36px] line-clamp-2">
                    {service.description}
                  </p>
                </div>

                {/* Card CTA Footer with Spacing */}
                <div className="mt-6 pt-4 border-t border-gold-500/5 flex items-center justify-between gap-3">
                  <a
                    href="#booking"
                    className="text-[10px] uppercase tracking-widest text-gold-400 hover:text-gold-200 font-bold flex items-center gap-1 group/btn transition-colors"
                  >
                    Quick Book
                    <ChevronRight className="w-3 h-3 transition-transform group-hover/btn:translate-x-1" />
                  </a>

                  <a
                    href={`https://wa.me/${ownerPhone}?text=Hi%20Dhakad%20Patakha%20Mart,%20I%20am%20interested%20in%20inquiring%20about%20the%20"${encodeURIComponent(service.title)}"%20special%20effects%20setup.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    referrerPolicy="no-referrer"
                    className="flex items-center gap-1 px-3 py-1.5 rounded bg-emerald-600/10 hover:bg-emerald-600/20 text-emerald-400 text-[9px] font-bold uppercase tracking-wider transition-all duration-300 border border-emerald-500/15"
                  >
                    <MessageSquare className="w-2.5 h-2.5 text-emerald-400 fill-current" />
                    Inquire
                  </a>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
